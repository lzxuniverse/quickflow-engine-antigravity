import React from 'react';
import { Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { useQuickFlowFonts } from '../../brand/fonts';
import { ChapterEyebrow, DisplayHeadline } from '../../components/engine2/DisplayTypography';
import { OpticalStageGroup, computeAdaptiveScale } from '../../components/engine2/OpticalLayout';
import { BENCHMARK_V2_MANIFEST } from '../../data/benchmarkManifest';

const CUE = Object.fromEntries(BENCHMARK_V2_MANIFEST.cues.map((c) => [c.id, c.atFrame])) as Record<
  (typeof BENCHMARK_V2_MANIFEST.cues)[number]['id'],
  number
>;

const clamp01 = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const smoothEase = Easing.bezier(0.4, 0, 0.2, 1);

function cueProgress(frame: number, startFrame: number, durationFrames = 16): number {
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    ...clamp01,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
}

export const UnifiedMotionV4: React.FC = () => {
  useQuickFlowFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const audioStartFrame = Math.round(BENCHMARK_V2_MANIFEST.leadInSec * fps);

  // Entrances
  const enterApp = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  const enterActors = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 120 } });

  // Beat 2: Long DB transaction problem (f=169..388)
  const longTxnLine = cueProgress(frame, CUE.long_db_txn, 22);
  const stallActive = cueProgress(frame, CUE.stall_guests, 16);
  const problemFadeOut = interpolate(frame, [CUE.hold_token - 12, CUE.hold_token + 10], [1, 0], clamp01);
  const problemOpacity = longTxnLine * problemFadeOut;

  // Beat 3-5: Hold token creation -> App->Redis connector -> Token transfer -> Redis 10:00 TTL
  const tokenCreated = cueProgress(frame, CUE.hold_token, 14);
  const redisLinkReveal = cueProgress(frame, CUE.hold_token + 8, 16);
  const tokenTravel = cueProgress(frame, CUE.sends_redis, 28);
  const tokenArrived = frame >= CUE.sends_redis + 26;
  const ttlActive = cueProgress(frame, CUE.ten_minute, 18);

  // Beat 6: Payment succeeds -> Short DB transaction commit -> Hold retirement
  const paidProgress = cueProgress(frame, CUE.payment_succeeds, 14);
  const commitLinkReveal = cueProgress(frame, CUE.short_db_txn - 8, 14);
  const commitTravel = cueProgress(frame, CUE.short_db_txn, 24);
  const commitFrame = CUE.short_db_txn + 22; // f=620 (20.67s)
  const dbCommitted = frame >= commitFrame;

  const holdRetired = dbCommitted ? cueProgress(frame, commitFrame + 4, 20) : 0;
  const redisHoldActive = tokenArrived && holdRetired < 0.5;
  const commitFlash = dbCommitted
    ? interpolate(frame, [commitFrame, commitFrame + 24], [1, 0], clamp01)
    : 0;

  // Beat 7: Final mental model (f=686..862)
  const mentalModelIn = cueProgress(frame, CUE.mental_model - 12, 18);

  // Mutual-exclusion DB state
  const isDbLockedProblem = frame >= CUE.long_db_txn + 14 && frame < CUE.hold_token;
  const dbMode: 'locked' | 'committed' | 'free' = isDbLockedProblem
    ? 'locked'
    : dbCommitted
    ? 'committed'
    : 'free';

  // Shot Boundaries for Cinematic Multi-Shot Composition:
  // Shot 1 (0..168): Close-up on App (1.68x, tx=+540, ty=+15)
  // Shot 2 (169..388): Wide Problem Shot (1.0x, tx=0, ty=0)
  // Shot 3 (389..557): Focal Pair App + Redis (1.38x, tx=+295, ty=+15)
  // Shot 4 (558..685): Focal Pair Redis + DB (1.38x, tx=-295, ty=+15)
  // Shot 5 (686..862): Wide Resolution Shot (1.0x, tx=0, ty=0)
  const tShot1Out = interpolate(frame, [CUE.long_db_txn - 18, CUE.long_db_txn + 4], [0, 1], { ...clamp01, easing: smoothEase });
  const tShot3In = interpolate(frame, [CUE.hold_token - 14, CUE.hold_token + 8], [0, 1], { ...clamp01, easing: smoothEase });
  const tShot4In = interpolate(frame, [CUE.payment_succeeds - 10, CUE.payment_succeeds + 14], [0, 1], { ...clamp01, easing: smoothEase });
  const tShot5In = interpolate(frame, [CUE.mental_model - 22, CUE.mental_model], [0, 1], { ...clamp01, easing: smoothEase });

  const camScale =
    frame < CUE.long_db_txn + 4
      ? interpolate(tShot1Out, [0, 1], [1.62, 1.0])
      : frame < CUE.hold_token - 14
      ? 1.0
      : frame < CUE.payment_succeeds - 10
      ? interpolate(tShot3In, [0, 1], [1.0, 1.38])
      : frame < CUE.mental_model - 22
      ? 1.38
      : interpolate(tShot5In, [0, 1], [1.38, 1.0]);

  const camX =
    frame < CUE.long_db_txn + 4
      ? interpolate(tShot1Out, [0, 1], [540, 0])
      : frame < CUE.hold_token - 14
      ? 0
      : frame < CUE.payment_succeeds - 10
      ? interpolate(tShot3In, [0, 1], [0, 292])
      : frame < CUE.mental_model - 22
      ? interpolate(tShot4In, [0, 1], [292, -292])
      : interpolate(tShot5In, [0, 1], [-292, 0]);

  const camY =
    frame < CUE.long_db_txn + 4
      ? interpolate(tShot1Out, [0, 1], [32, 0])
      : frame < CUE.hold_token - 14
      ? 0
      : frame < CUE.payment_succeeds - 10
      ? interpolate(tShot3In, [0, 1], [0, 42])
      : frame < CUE.mental_model - 22
      ? 42
      : interpolate(tShot5In, [0, 1], [42, 0]);

  // Progressive disclosure opacities (hide off-frame actors cleanly during focal shots)
  const isShot1 = frame < CUE.long_db_txn - 10;
  const appOpacity =
    frame >= CUE.payment_succeeds - 10 && frame < CUE.mental_model - 22
      ? interpolate(frame, [CUE.payment_succeeds - 10, CUE.payment_succeeds + 6], [1, 0], clamp01)
      : frame >= CUE.mental_model - 22
      ? interpolate(frame, [CUE.mental_model - 22, CUE.mental_model - 4], [0, 1], clamp01)
      : enterApp;
  const redisOpacity = isShot1
    ? 0
    : isDbLockedProblem
    ? 0.25
    : dbCommitted
    ? interpolate(holdRetired, [0, 1], [1, 0.55], clamp01)
    : enterActors;
  const dbOpacity = isShot1
    ? 0
    : frame >= CUE.hold_token - 14 && frame < CUE.payment_succeeds - 10
    ? 0
    : enterActors;

  // Shot 1 primary context label opacity
  const shot1LabelOpacity = interpolate(frame, [10, 26, CUE.long_db_txn - 20, CUE.long_db_txn - 6], [0, 1, 1, 0], clamp01);

  // Chronometer sweep
  const ttlSweep = tokenArrived
    ? interpolate(frame, [CUE.ten_minute, commitFrame], [0.92, 0.76], clamp01)
    : 0;
  const ttlCrownOpacity = ttlActive * (1 - holdRetired);
  const ringR = 104;
  const ringCirc = 2 * Math.PI * ringR;

  // Boundary-attached connector coordinates
  const appRight = { x: 390, y: 315 };
  const redisLeft = { x: 704, y: 315 };
  const redisRight = { x: 1024, y: 315 };
  const dbLeft = { x: 1338, y: 315 };

  const tokenX = interpolate(tokenTravel, [0, 1], [appRight.x + 14, redisLeft.x - 14]);
  const commitX = interpolate(commitTravel, [0, 1], [redisRight.x + 14, dbLeft.x - 14]);
  const stallPulse = 0.55 + 0.45 * Math.sin(((frame % 24) / 24) * Math.PI * 2);

  // 2-slot App state (PRIMARY slots)
  const appStatusText = dbCommitted
    ? 'CONFIRMED ✓'
    : paidProgress > 0.5
    ? 'PAID ✓'
    : tokenCreated > 0.5
    ? 'TOKEN #8F2A'
    : '2–5 MIN';
  const appStatusIsSuccess = dbCommitted || paidProgress > 0.5;
  const appStatusIsToken = !appStatusIsSuccess && tokenCreated > 0.5;

  const redisLinkOpacity = dbCommitted ? interpolate(holdRetired, [0, 1], [1, 0.28], clamp01) : 1;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: TOKENS.canvas,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
        color: TOKENS.textPrimary,
      }}
    >
      <Sequence from={audioStartFrame}>
        <Audio src={staticFile(BENCHMARK_V2_MANIFEST.audioSrc)} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 78% 68% at 50% 48%, rgba(34, 211, 238, 0.05) 0%, rgba(117, 99, 255, 0.04) 45%, rgba(11, 17, 32, 0.45) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Screen-Space Header (5-17% canvas height: y=54..184) */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.opticalZones.header.x,
          top: TOKENS.opticalZones.header.y,
          width: TOKENS.opticalZones.header.width,
          height: TOKENS.opticalZones.header.height,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <ChapterEyebrow label="CHAPTER 05" />
        <DisplayHeadline primary="SHORT-LIVED CHECKOUT HOLDS" size={62} style={{ marginTop: 4 }} />
      </div>

      {/* Primary Visual Stage (21-79% canvas height: y=227..853) */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.opticalZones.primaryStage.x,
          top: TOKENS.opticalZones.primaryStage.y,
          width: TOKENS.opticalZones.primaryStage.width,
          height: TOKENS.opticalZones.primaryStage.height,
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: 'center center',
        }}
      >
        <OpticalStageGroup
          contentWidth={1728}
          contentHeight={626}
          stageWidth={TOKENS.opticalZones.primaryStage.width}
          stageHeight={TOKENS.opticalZones.primaryStage.height}
          opticalBiasPx={0}
          scale={computeAdaptiveScale(
            { width: 1728, height: 626 },
            { width: TOKENS.opticalZones.primaryStage.width, height: TOKENS.opticalZones.primaryStage.height },
            1.0,
            1.0
          )}
        >
        <svg
          width="1728"
          height="700"
          viewBox="0 0 1728 700"
          style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="v4-app-screen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#172A4A" />
              <stop offset="100%" stopColor="#0E192E" />
            </linearGradient>
            <linearGradient id="v4-amber-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="v4-amber-left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient id="v4-amber-right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="v4-db-emerald" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="48%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
            <linearGradient id="v4-db-red" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="48%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
            <filter id="v4-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. LEFT OBJECT: BOOKING APP */}
          <g transform={`translate(260, 335) scale(${enterApp}) translate(-260, -335)`} opacity={appOpacity}>
            <ellipse cx="265" cy="492" rx="125" ry="22" fill="#070C17" opacity={0.65} />
            <rect x="130" y="185" width="260" height="300" rx="28" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <rect x="140" y="185" width="250" height="292" rx="26" fill="#0F172A" stroke={TOKENS.request} strokeWidth="3" />
            <rect x="156" y="205" width="218" height="252" rx="18" fill="url(#v4-app-screen)" />
            <rect x="235" y="216" width="60" height="8" rx="4" fill="#334155" />

            <rect x="172" y="248" width="186" height="72" rx="12" fill="#132D46" stroke="#22D3EE" strokeWidth="2.5" />
            <text
              x="265"
              y="296"
              textAnchor="middle"
              fill="#C4F5FF"
              fontFamily={TOKENS.fontDisplay}
              fontSize="34"
              fontWeight="900"
            >
              ROOM 402
            </text>

            <rect
              x="172"
              y="344"
              width="186"
              height="74"
              rx="12"
              fill={appStatusIsSuccess ? '#064E3B' : appStatusIsToken ? '#1E1B4B' : '#2B1F11'}
              stroke={appStatusIsSuccess ? TOKENS.success : appStatusIsToken ? '#7563FF' : TOKENS.pending}
              strokeWidth="2.5"
            />
            <text
              x="265"
              y="392"
              textAnchor="middle"
              fill={appStatusIsSuccess ? '#6EE7B7' : appStatusIsToken ? '#DDD6FE' : '#FDE68A'}
              fontFamily={appStatusIsToken ? TOKENS.fontMono : TOKENS.fontDisplay}
              fontSize={appStatusIsToken ? '25' : '30'}
              fontWeight="900"
            >
              {appStatusText}
            </text>
          </g>

          {/* 2. CENTER HERO: REDIS MEMORY VAULT */}
          <g transform={`translate(864, 320) scale(${enterActors}) translate(-864, -320)`} opacity={redisOpacity}>
            <ellipse cx="864" cy="472" rx="155" ry="26" fill="#070C17" opacity={0.65} />

            {redisHoldActive && (
              <ellipse cx="864" cy="310" rx="190" ry="135" fill="#F59E0B" opacity={0.16} filter="url(#v4-glow)" />
            )}

            {[0, 1, 2].map((idx) => {
              const yOff = 390 - idx * 52;
              return (
                <g key={idx} transform={`translate(864, ${yOff})`}>
                  <polygon
                    points="-160,0 0,60 0,92 -160,32"
                    fill={redisHoldActive ? 'url(#v4-amber-left)' : '#1E293B'}
                    stroke={redisHoldActive ? '#FBBF24' : '#475569'}
                    strokeWidth="2"
                  />
                  <polygon
                    points="0,60 160,0 160,32 0,92"
                    fill={redisHoldActive ? 'url(#v4-amber-right)' : '#0F172A'}
                    stroke={redisHoldActive ? '#D97706' : '#334155'}
                    strokeWidth="2"
                  />
                  <polygon
                    points="0,-60 160,0 0,60 -160,0"
                    fill={redisHoldActive ? 'url(#v4-amber-top)' : '#334155'}
                    stroke={redisHoldActive ? '#FEF3C7' : '#64748B'}
                    strokeWidth="2.2"
                  />
                  <polygon points="-126,22 -84,38 -84,46 -126,30" fill={redisHoldActive ? '#22D3EE' : '#475569'} />
                  <polygon points="-70,44 -28,60 -28,68 -70,52" fill={redisHoldActive ? '#FEF3C7' : '#475569'} />
                </g>
              );
            })}

            {ttlCrownOpacity > 0.02 && (
              <g
                transform={`translate(864, 165) scale(${interpolate(holdRetired, [0, 1], [1, 0.85], clamp01)})`}
                opacity={ttlCrownOpacity}
              >
                <circle cx="0" cy="0" r={ringR} fill="#121A2B" fillOpacity={0.92} stroke="#334155" strokeWidth="14" />
                <circle
                  cx="0"
                  cy="0"
                  r={ringR}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={`${ringCirc * ttlSweep} ${ringCirc}`}
                  transform="rotate(-90)"
                />
                <text
                  x="0"
                  y="14"
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontFamily={TOKENS.fontDisplay}
                  fontSize="56"
                  fontWeight="900"
                >
                  10:00
                </text>
                <text
                  x="0"
                  y="46"
                  textAnchor="middle"
                  fill={TOKENS.textPrimary}
                  fontFamily={TOKENS.fontDisplay}
                  fontSize="24"
                  fontWeight="900"
                >
                  TTL
                </text>
              </g>
            )}
          </g>

          {/* 3. RIGHT OBJECT: PRIMARY DATABASE */}
          <g transform={`translate(1468, 330) scale(${enterActors}) translate(-1468, -330)`} opacity={dbOpacity}>
            <ellipse cx="1468" cy="488" rx="135" ry="24" fill="#070C17" opacity={0.65} />

            {commitFlash > 0.02 && (
              <ellipse cx="1468" cy="330" rx="185" ry="165" fill="#10B981" opacity={0.38 * commitFlash} filter="url(#v4-glow)" />
            )}

            <ellipse
              cx="1468"
              cy="438"
              rx="130"
              ry="42"
              fill={dbMode === 'locked' ? '#7F1D1D' : '#064E3B'}
              stroke={dbMode === 'locked' ? '#F87171' : '#34D399'}
              strokeWidth="2.5"
            />
            <rect
              x="1338"
              y="228"
              width="260"
              height="210"
              fill={dbMode === 'locked' ? 'url(#v4-db-red)' : 'url(#v4-db-emerald)'}
            />
            <path
              d="M 1338 298 A 130 42 0 0 0 1598 298"
              fill="none"
              stroke={dbMode === 'locked' ? '#FCA5A5' : '#6EE7B7'}
              strokeWidth="3"
            />
            <path
              d="M 1338 368 A 130 42 0 0 0 1598 368"
              fill="none"
              stroke={dbMode === 'locked' ? '#FCA5A5' : '#6EE7B7'}
              strokeWidth="3"
            />
            <ellipse
              cx="1468"
              cy="228"
              rx="130"
              ry="42"
              fill={dbMode === 'locked' ? '#EF4444' : '#34D399'}
              stroke={dbMode === 'locked' ? '#FEE2E2' : '#A7F3D0'}
              strokeWidth="2.5"
            />

            {dbMode === 'locked' && (
              <g transform="translate(1468, 330)">
                <rect x="-36" y="-12" width="72" height="54" rx="10" fill="#450A0A" stroke="#FEE2E2" strokeWidth="3.5" />
                <path d="M -20 -12 V -30 A 20 20 0 0 1 20 -30 V -12" fill="none" stroke="#FEE2E2" strokeWidth="6" />
              </g>
            )}

            {dbMode === 'committed' && (
              <g transform="translate(1468, 335)">
                <circle cx="0" cy="0" r="38" fill="#064E3B" stroke="#A7F3D0" strokeWidth="3.5" />
                <path
                  d="M -16 2 L -4 14 L 18 -12"
                  fill="none"
                  stroke="#A7F3D0"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {dbMode === 'locked' && stallActive > 0.1 && (
              <g opacity={stallActive * stallPulse}>
                <circle cx="1638" cy="315" r="14" fill="#EF4444" stroke="#FEE2E2" strokeWidth="2.5" />
                <circle cx="1678" cy="315" r="14" fill="#EF4444" stroke="#FEE2E2" strokeWidth="2.5" />
              </g>
            )}
          </g>

          {/* 4. BOUNDARY-ATTACHED CAUSAL CONNECTORS */}

          {problemOpacity > 0.02 && (
            <g opacity={problemOpacity}>
              <path
                d="M 390 445 L 430 445 Q 446 445 446 461 L 446 544 Q 446 560 462 560 L 1266 560 Q 1282 560 1282 544 L 1282 461 Q 1282 445 1298 445 L 1338 445"
                fill="none"
                stroke={TOKENS.danger}
                strokeWidth="6"
                strokeDasharray="12 10"
                pathLength={1}
                strokeDashoffset={1 - longTxnLine}
              />
              <polygon points="1338,445 1318,435 1318,455" fill={TOKENS.danger} opacity={longTxnLine > 0.9 ? 1 : 0} />
            </g>
          )}

          {redisLinkReveal > 0.02 && (
            <g opacity={redisLinkOpacity * appOpacity}>
              <line
                x1={appRight.x}
                y1={appRight.y}
                x2={interpolate(redisLinkReveal, [0, 1], [appRight.x, redisLeft.x])}
                y2={redisLeft.y}
                stroke={TOKENS.request}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              {redisLinkReveal > 0.92 && (
                <polygon
                  points={`${redisLeft.x},${redisLeft.y} ${redisLeft.x - 16},${redisLeft.y - 9} ${redisLeft.x - 16},${redisLeft.y + 9}`}
                  fill={TOKENS.request}
                />
              )}
              {tokenTravel > 0.01 && tokenTravel < 0.99 && (
                <g transform={`translate(${tokenX}, ${appRight.y})`}>
                  <rect x="-48" y="-23" width="96" height="46" rx="10" fill="#1E1B4B" stroke="#22D3EE" strokeWidth="3" />
                  <text
                    x="0"
                    y="8"
                    textAnchor="middle"
                    fill="#E0F2FE"
                    fontFamily={TOKENS.fontMono}
                    fontSize="22"
                    fontWeight="700"
                  >
                    #8F2A
                  </text>
                </g>
              )}
            </g>
          )}

          {commitLinkReveal > 0.02 && (
            <g>
              <line
                x1={redisRight.x}
                y1={redisRight.y}
                x2={interpolate(commitLinkReveal, [0, 1], [redisRight.x, dbLeft.x])}
                y2={dbLeft.y}
                stroke={TOKENS.success}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              {commitLinkReveal > 0.92 && (
                <polygon
                  points={`${dbLeft.x},${dbLeft.y} ${dbLeft.x - 16},${dbLeft.y - 9} ${dbLeft.x - 16},${dbLeft.y + 9}`}
                  fill={TOKENS.success}
                />
              )}
              {commitTravel > 0.01 && commitTravel < 0.99 && (
                <circle cx={commitX} cy={redisRight.y} r="13" fill="#A7F3D0" stroke={TOKENS.success} strokeWidth="4" />
              )}
            </g>
          )}
        </svg>

        {/* SHOT 1 PRIMARY CONTEXT CALLOUT (visible in close-up) */}
        {shot1LabelOpacity > 0.02 && (
          <div
            style={{
              position: 'absolute',
              left: 425,
              top: 280,
              width: 340,
              fontFamily: TOKENS.fontDisplay,
              fontSize: 38,
              fontWeight: 900,
              lineHeight: 1.12,
              color: '#FDE68A',
              opacity: shot1LabelOpacity,
            }}
          >
            CHECKOUT TAKES MINUTES
          </div>
        )}

        {/* SECONDARY OBJECT TITLES (42px in Wide Shots, ~58px effective in Focal Shots) */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 506,
            width: 360,
            textAlign: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 40,
            fontWeight: 900,
            color: TOKENS.textWhite,
            opacity: appOpacity,
          }}
        >
          ALICE CHECKOUT
        </div>

        <div
          style={{
            position: 'absolute',
            left: 674,
            top: 496,
            width: 380,
            textAlign: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 40,
            fontWeight: 900,
            color: redisHoldActive ? '#FDE68A' : TOKENS.textSecondary,
            opacity: redisOpacity,
          }}
        >
          {dbCommitted ? 'HOLD RELEASED' : 'REDIS HOLD'}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 1278,
            top: 506,
            width: 380,
            textAlign: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 40,
            fontWeight: 900,
            color: dbMode === 'locked' ? '#FCA5A5' : '#A7F3D0',
            opacity: dbOpacity,
          }}
        >
          {dbMode === 'locked' ? 'DB ROW LOCKED' : dbMode === 'committed' ? 'ROOM 402 BOOKED' : 'PRIMARY DB'}
        </div>

        {/* FOCAL CONNECTOR LABELS */}
        {redisLinkReveal > 0.25 && (
          <div
            style={{
              position: 'absolute',
              left: 398,
              top: 248,
              width: 298,
              textAlign: 'center',
              fontFamily: TOKENS.fontDisplay,
              fontSize: 34,
              fontWeight: 900,
              color: '#67E8F9',
              whiteSpace: 'nowrap',
              opacity: redisLinkReveal * redisLinkOpacity * appOpacity,
            }}
          >
            {dbCommitted ? 'TOKEN RETIRED' : 'HOLD TOKEN'}
          </div>
        )}

        {commitLinkReveal > 0.25 && (
          <div
            style={{
              position: 'absolute',
              left: 1032,
              top: 252,
              width: 298,
              textAlign: 'center',
              fontFamily: TOKENS.fontDisplay,
              fontSize: 30,
              fontWeight: 900,
              color: '#6EE7B7',
              whiteSpace: 'nowrap',
              opacity: commitLinkReveal,
            }}
          >
            SHORT DB COMMIT
          </div>
        )}
        </OpticalStageGroup>
      </div>

      {/* SUPPORTING TAKEAWAY ZONE (82-91% canvas height: y=886..983, screen-space) */}
      {(problemOpacity > 0.1 || mentalModelIn > 0.02) && (
        <div
          style={{
            position: 'absolute',
            left: TOKENS.opticalZones.takeaway.x,
            top: TOKENS.opticalZones.takeaway.y,
            width: TOKENS.opticalZones.takeaway.width,
            height: TOKENS.opticalZones.takeaway.height,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 25,
          }}
        >
          {problemOpacity > 0.1 && (
            <div
              style={{
                backgroundColor: '#2D0F18',
                border: `2.5px solid ${TOKENS.danger}`,
                borderRadius: 999,
                padding: '10px 34px',
                fontFamily: TOKENS.fontDisplay,
                fontSize: 42,
                fontWeight: 900,
                color: '#FCA5A5',
                whiteSpace: 'nowrap',
                opacity: problemOpacity,
              }}
            >
              5-MIN LOCK STALLS GUESTS
            </div>
          )}

          {mentalModelIn > 0.02 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 36,
                opacity: mentalModelIn,
                transform: `translateY(${interpolate(mentalModelIn, [0, 1], [14, 0])}px)`,
              }}
            >
              <div
                style={{
                  backgroundColor: '#2B1C0E',
                  border: `3px solid ${TOKENS.pending}`,
                  borderRadius: 999,
                  padding: '12px 34px',
                  fontFamily: TOKENS.fontDisplay,
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#FDE68A',
                }}
              >
                FAST MEMORY HOLD
              </div>
              <div
                style={{
                  backgroundColor: '#082820',
                  border: `3px solid ${TOKENS.success}`,
                  borderRadius: 999,
                  padding: '12px 34px',
                  fontFamily: TOKENS.fontDisplay,
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#6EE7B7',
                }}
              >
                SHORT DB COMMIT
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
