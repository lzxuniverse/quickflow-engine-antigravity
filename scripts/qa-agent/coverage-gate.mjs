import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT } from './fingerprint.mjs';

export const MANDATORY_CRITERIA = [
  {
    id: 'duration',
    label: 'Episode duration (> 480s / 8 min)',
    kind: 'automated',
    requiresSceneEvidence: false,
  },
  {
    id: 'technical_audio_validation',
    label: 'Technical & audio validation (TS, manifest, SRT, ebur128)',
    kind: 'automated',
    requiresSceneEvidence: false,
  },
  {
    id: 'live_browser_inspection',
    label: 'Dual-browser inspection (Phase A Chromium Headless + Phase B Google Chrome Headed)',
    kind: 'automated',
    requiresSceneEvidence: false,
  },
  {
    id: 'connectors_badges',
    label: 'Connector attachment, routing, visibility & badge clearance',
    kind: 'hybrid',
    requiresSceneEvidence: true,
  },
  {
    id: 'composition_readability',
    label: 'Balanced 1920x1080 composition & 360-390px readability',
    kind: 'hybrid',
    requiresSceneEvidence: true,
  },
  {
    id: 'content_clarity',
    label: 'Content accuracy & Global Mass Tech clarity',
    kind: 'ai_judgment',
    requiresSceneEvidence: true,
  },
  {
    id: 'objects_25d',
    label: '2.5D object quality & entity recognizability',
    kind: 'ai_judgment',
    requiresSceneEvidence: true,
  },
  {
    id: 'colors_typography',
    label: 'Rich coordinated object colors & signature chamfered typography',
    kind: 'ai_judgment',
    requiresSceneEvidence: true,
  },
  {
    id: 'explanatory_motion',
    label: 'Explanatory motion & narration-driven sequencing (ordered transitions + Chrome Headed)',
    kind: 'ai_judgment',
    requiresSceneEvidence: true,
    requiresVisualMotionEvidence: true,
  },
  {
    id: 'visual_state_consistency',
    label: 'Visual state consistency (no contradictory locks/states/labels)',
    kind: 'ai_judgment',
    requiresSceneEvidence: true,
  },
];

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

export function deriveAutomatedCriteria(qaSummary) {
  const tsPass = qaSummary?.checks?.typescript?.status === 'PASS';
  const val = qaSummary?.checks?.validator || {};
  const valPass = val.status === 'PASS';
  const durationErrors = (val.errors || []).filter(
    (e) => e.domain === 'timeline' && String(e.message || '').includes('duration gate')
  );
  const hasTotalSec = typeof val.totalDurationSec === 'number';
  const totalSec = hasTotalSec ? val.totalDurationSec : null;
  const durationPass =
    valPass && durationErrors.length === 0 && (!hasTotalSec || totalSec > 480);

  const browsers = qaSummary?.browsers || qaSummary?.checks?.browsers || [];
  const phaseA =
    browsers.find((b) => b.phase === 'A_CHROMIUM_HEADLESS') ||
    browsers.find((b) => b.browser === 'chromium' && b.mode === 'headless') ||
    null;
  const phaseB =
    browsers.find((b) => b.phase === 'B_CHROME_HEADED') ||
    browsers.find((b) => b.browser === 'chrome' && b.mode === 'headed') ||
    null;

  const aMotion = Array.isArray(phaseA?.motionChecks)
    ? phaseA.motionChecks
    : phaseA?.motionCheck
    ? [phaseA.motionCheck]
    : [];
  const phaseAPass =
    Boolean(phaseA) &&
    phaseA.status !== 'BLOCKED' &&
    phaseA.sourceMap?.status === 'PASS' &&
    (phaseA.runtimeErrors || []).length === 0 &&
    aMotion.length > 0 &&
    aMotion.every((m) => m.status === 'PASS');

  const phaseBBlocked = phaseB?.status === 'BLOCKED';
  const phaseBPass =
    Boolean(phaseB) &&
    phaseB.browser === 'chrome' &&
    phaseB.mode === 'headed' &&
    phaseB.status === 'PASS' &&
    phaseB.sourceMap?.status === 'PASS' &&
    (phaseB.runtimeErrors || []).length === 0 &&
    Array.isArray(phaseB.transitionWindows) &&
    phaseB.transitionWindows.length > 0;

  let dualBrowserStatus = 'NOT_CHECKED';
  if (phaseA?.status === 'BLOCKED' || phaseBBlocked) dualBrowserStatus = 'BLOCKED';
  else if (phaseAPass && phaseBPass) dualBrowserStatus = 'PASS';
  else if (phaseA && !phaseB) dualBrowserStatus = 'NOT_CHECKED'; // Headless-only cannot satisfy dual-browser!
  else if (phaseA || phaseB) dualBrowserStatus = 'FAIL';

  const geomFailures = phaseA?.geometryFailures || [];
  const connectorGeomOk =
    Boolean(phaseA) &&
    geomFailures.filter((g) => g.type === 'connector_geometry' || g.type === 'text_overlap').length === 0;
  const compGeomOk =
    Boolean(phaseA) &&
    geomFailures.length === 0 &&
    (phaseA.missingHttpAssets || []).length === 0;

  return {
    phaseA: {
      present: Boolean(phaseA),
      status: phaseA ? (phaseAPass ? 'PASS' : phaseA.status === 'BLOCKED' ? 'BLOCKED' : 'FAIL') : 'NOT_CHECKED',
      automatedPlaybackProbeCount: aMotion.length,
    },
    phaseB: {
      present: Boolean(phaseB),
      status: phaseB ? (phaseBPass ? 'PASS' : phaseBBlocked ? 'BLOCKED' : 'FAIL') : 'NOT_CHECKED',
      executablePath: phaseB?.executablePath || null,
      transitionWindowCount: phaseB?.transitionWindows?.length || 0,
      transitionSheets: phaseB?.transitionSheets || [],
    },
    duration: {
      status: durationPass ? 'PASS' : 'FAIL',
      evidence: `totalDurationSec=${totalSec ?? 'validated'}`,
    },
    technical_audio_validation: {
      status: tsPass && valPass ? 'PASS' : val.status === 'BLOCKED' ? 'BLOCKED' : 'FAIL',
      evidence: `tsc=${qaSummary?.checks?.typescript?.status || 'UNKNOWN'}, validator=${val.status || 'UNKNOWN'}`,
      perceptualAudioStatus: val.audio?.perceptualAudition || 'NOT_CHECKED',
    },
    live_browser_inspection: {
      status: dualBrowserStatus,
      evidence: `phaseA(chromium-headless)=${phaseAPass ? 'PASS' : phaseA ? 'FAIL' : 'MISSING'}, phaseB(chrome-headed)=${phaseBPass ? 'PASS' : phaseBBlocked ? 'BLOCKED' : phaseB ? 'FAIL' : 'MISSING'}`,
      scenesReviewed: phaseB?.inspectedScenes || [],
    },
    connectors_badges_auto: connectorGeomOk ? 'PASS' : phaseA ? 'FAIL' : 'NOT_CHECKED',
    composition_readability_auto: compGeomOk ? 'PASS' : phaseA ? 'FAIL' : 'NOT_CHECKED',
  };
}

export function buildCoverageMatrix(
  qaSummary,
  existingCoverage = null,
  invalidatedScenes = null,
  requiredScenes = []
) {
  const auto = deriveAutomatedCriteria(qaSummary);
  const revision = qaSummary?.revision || 'unknown';
  const prevCriteria = existingCoverage?.criteria || {};
  const prevRevMatch = existingCoverage?.revision === revision;

  const criteria = {};
  for (const def of MANDATORY_CRITERIA) {
    if (def.kind === 'automated') {
      criteria[def.id] = {
        id: def.id,
        label: def.label,
        kind: def.kind,
        status: auto[def.id].status,
        evidence: auto[def.id].evidence,
        scenesReviewed: auto[def.id].scenesReviewed || [],
        revision,
      };
      continue;
    }

    const autoGateFail =
      (def.id === 'connectors_badges' && auto.connectors_badges_auto === 'FAIL') ||
      (def.id === 'composition_readability' && auto.composition_readability_auto === 'FAIL');

    const prev = prevCriteria[def.id];
    const hasPrevScenes = Array.isArray(prev?.scenesReviewed) && prev.scenesReviewed.length > 0;
    const isInvalidated =
      Boolean(invalidatedScenes) &&
      hasPrevScenes &&
      prev.scenesReviewed.some((s) => invalidatedScenes.has(s));

    // Preserve valid revision-matched evidence (PASS, FAIL, or recorded partial notes) unless invalidated
    const canPreserve =
      !autoGateFail &&
      prev &&
      (prevRevMatch || (invalidatedScenes && !isInvalidated)) &&
      (prev.status === 'PASS' || prev.status === 'FAIL' || hasPrevScenes || (prev.evidence && !String(prev.evidence).startsWith('Pending Agent 02')));

    if (autoGateFail) {
      criteria[def.id] = {
        id: def.id,
        label: def.label,
        kind: def.kind,
        status: 'FAIL',
        evidence: 'Automated browser geometry check reported defects',
        scenesReviewed: prev?.scenesReviewed || [],
        revision,
      };
    } else if (canPreserve) {
      criteria[def.id] = {
        ...prev,
        id: def.id,
        label: def.label,
        kind: def.kind,
        revision,
      };
    } else {
      criteria[def.id] = {
        id: def.id,
        label: def.label,
        kind: def.kind,
        status: 'NOT_CHECKED',
        evidence: 'Pending Agent 02 Chrome Headed visual & scene-level review',
        scenesReviewed: [],
        revision,
      };
    }
  }

  return {
    schemaVersion: '2.0.0',
    episode: qaSummary.episode,
    composition: qaSummary.composition,
    revision,
    requiredScenes,
    browserEvidence: {
      phaseA_chromiumHeadless: auto.phaseA,
      phaseB_chromeHeaded: auto.phaseB,
    },
    updatedAt: new Date().toISOString(),
    perceptualAudioAudition: 'OWNER_REVIEW_REQUIRED (NOT_CHECKED by agent; technical metering only)',
    criteria,
  };
}

export function evaluateCoverageGate(qaSummary, coverageDoc, requiredScenes = []) {
  const auto = deriveAutomatedCriteria(qaSummary);
  const criteriaMap = coverageDoc?.criteria || {};
  const reqScenes = requiredScenes.length ? requiredScenes : coverageDoc?.requiredScenes || [];
  const counts = { PASS: 0, FAIL: 0, BLOCKED: 0, NOT_CHECKED: 0 };
  const missingCriteria = [];
  const failedCriteria = [];
  const blockedCriteria = [];
  const missingSceneCoverage = {};

  for (const def of MANDATORY_CRITERIA) {
    const entry = criteriaMap[def.id];
    let status = entry?.status || 'NOT_CHECKED';

    // Automated criteria always reflect live automated summary (never stale cached status)
    if (def.kind === 'automated') {
      status = auto[def.id]?.status || 'FAIL';
    }
    if (def.id === 'connectors_badges' && auto.connectors_badges_auto === 'FAIL') {
      status = 'FAIL';
    }
    if (def.id === 'composition_readability' && auto.composition_readability_auto === 'FAIL') {
      status = 'FAIL';
    }

    // Visual motion inspection cannot PASS based solely on automated playback probes
    if (
      status === 'PASS' &&
      def.requiresVisualMotionEvidence &&
      (auto.phaseB.status !== 'PASS' || entry?.visualTransitionInspected !== true)
    ) {
      status = auto.phaseB.status === 'BLOCKED' ? 'BLOCKED' : 'NOT_CHECKED';
    }

    // Scene-level coverage validated against exact required scene set & revision
    if (status === 'PASS' && def.kind !== 'automated' && def.requiresSceneEvidence) {
      const reviewed = new Set(Array.isArray(entry?.scenesReviewed) ? entry.scenesReviewed : []);
      const missingScenes = reqScenes.length
        ? reqScenes.filter((id) => !reviewed.has(id))
        : reviewed.size === 0
        ? ['<no scenesReviewed>']
        : [];
      if (missingScenes.length > 0 || entry?.revision !== qaSummary.revision) {
        status = 'NOT_CHECKED';
        if (missingScenes.length > 0) missingSceneCoverage[def.id] = missingScenes;
      }
    }

    counts[status] = (counts[status] || 0) + 1;
    if (status === 'FAIL') failedCriteria.push(def.id);
    else if (status === 'BLOCKED') blockedCriteria.push(def.id);
    else if (status === 'NOT_CHECKED') missingCriteria.push(def.id);
  }

  let verdict = 'QA_INCOMPLETE';
  if (failedCriteria.length > 0) verdict = 'FAIL';
  else if (blockedCriteria.length > 0) verdict = 'BLOCKED';
  else if (missingCriteria.length > 0) verdict = 'QA_INCOMPLETE';
  else verdict = 'OWNER_REVIEW_REQUIRED';

  if (
    verdict === 'OWNER_REVIEW_REQUIRED' &&
    coverageDoc?.perceptualAudioAudition === 'PASS'
  ) {
    verdict = 'QA_APPROVED';
  }

  const actionableRemainingChecks = [];
  if (auto.phaseB.status !== 'PASS' && auto.phaseB.status !== 'BLOCKED') {
    actionableRemainingChecks.push('Run Phase B actual Google Chrome Headed Studio inspection');
  }
  if (missingCriteria.length > 0) {
    actionableRemainingChecks.push(`Complete visual/semantic scene evidence for: ${missingCriteria.join(', ')}`);
  }

  return {
    automatedStatus:
      auto.duration.status === 'PASS' &&
      auto.technical_audio_validation.status === 'PASS' &&
      auto.phaseA.status === 'PASS' &&
      auto.connectors_badges_auto === 'PASS' &&
      auto.composition_readability_auto === 'PASS'
        ? 'PASS'
        : 'FAIL',
    dualBrowserStatus: auto.live_browser_inspection.status,
    phaseA: auto.phaseA,
    phaseB: auto.phaseB,
    verdict,
    canPassFullQa: verdict === 'QA_APPROVED' || verdict === 'OWNER_REVIEW_REQUIRED',
    continueExecutionIfBudgetAllows: verdict === 'QA_INCOMPLETE' && actionableRemainingChecks.length > 0,
    actionableRemainingChecks,
    counts,
    missingCriteria,
    missingSceneCoverage,
    failedCriteria,
    blockedCriteria,
    perceptualAudioAudition: coverageDoc?.perceptualAudioAudition || 'OWNER_REVIEW_REQUIRED',
  };
}

async function runCli() {
  const args = process.argv.slice(2);
  let video = null;
  let check = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--video' && args[i + 1]) video = Number(args[++i]);
    else if (args[i] === '--check') check = true;
  }
  if (!video) {
    console.error('Usage: node scripts/qa-agent/coverage-gate.mjs --video <N> [--check]');
    process.exit(2);
  }

  const summaryPath = path.join(ROOT, 'out', 'qa', `video${video}`, 'qa-summary.json');
  const manifestPath = path.join(ROOT, 'public', `video${video}`, 'manifest.json');
  const coveragePath = path.join(ROOT, 'qa', `Video${video}`, 'QA_COVERAGE.json');
  if (!(await exists(summaryPath))) {
    console.error(JSON.stringify({ status: 'BLOCKED', error: `Missing ${summaryPath}` }));
    process.exit(1);
  }
  const qaSummary = JSON.parse(await readFile(summaryPath, 'utf8'));
  const requiredScenes = (await exists(manifestPath))
    ? JSON.parse(await readFile(manifestPath, 'utf8')).clips.map((c) => c.id)
    : [];
  const existing = (await exists(coveragePath)) ? JSON.parse(await readFile(coveragePath, 'utf8')) : null;
  const coverageDoc = existing || buildCoverageMatrix(qaSummary, null, null, requiredScenes);

  if (!existing) {
    await mkdir(path.dirname(coveragePath), { recursive: true });
    await writeFile(coveragePath, JSON.stringify(coverageDoc, null, 2), 'utf8');
  }

  const gate = evaluateCoverageGate(qaSummary, coverageDoc, requiredScenes);
  console.log(JSON.stringify({ episode: video, coveragePath: path.relative(ROOT, coveragePath), ...gate }, null, 2));
  if (check && !gate.canPassFullQa) {
    process.exit(1);
  }
}

if (import.meta.url === `file:///${process.argv[1].replaceAll('\\', '/')}`) {
  runCli().catch((err) => {
    console.error(JSON.stringify({ status: 'BLOCKED', error: err.message }));
    process.exit(1);
  });
}
