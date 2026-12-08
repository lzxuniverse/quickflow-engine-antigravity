import React from 'react';
import { Composition, Series } from 'remotion';

// Video #42 — What Does MCP Actually Do? (Engine 2.0 Master)
import { VIDEO42_MANIFEST } from './data/video42Manifest';
import { getChapterByName } from './timing/resolveCues';
import { Prologue_Question } from './scenes/video42/Prologue_Question';
import { Chapter01_SharedStandard } from './scenes/video42/Chapter01_SharedStandard';
import { Chapter02_Architecture } from './scenes/video42/Chapter02_Architecture';
import { Chapter03_RequestTrace } from './scenes/video42/Chapter03_RequestTrace';
import { Chapter04_Primitives } from './scenes/video42/Chapter04_Primitives';
import { Chapter05_Permissions } from './scenes/video42/Chapter05_Permissions';
import { Chapter06_Takeaway } from './scenes/video42/Chapter06_Takeaway';
import { EndScreenLayout } from './scenes/video42/EndScreenLayout';

// Video #001 — How Booking Systems Prevent Double Bookings (Billion-Dollar Systems Under the Hood)
import { VIDEO1_MANIFEST } from './data/video1Manifest';
import { getChapterByNameV1 } from './timing/resolveCuesV1';
import { Prologue_Question as V1_Prologue_Question } from './scenes/video1/Prologue_Question';
import { Chapter01_RaceCondition as V1_Chapter01_RaceCondition } from './scenes/video1/Chapter01_RaceCondition';
import { Chapter02_PessimisticLock as V1_Chapter02_PessimisticLock } from './scenes/video1/Chapter02_PessimisticLock';
import { Chapter03_OptimisticConcurrency as V1_Chapter03_OptimisticConcurrency } from './scenes/video1/Chapter03_OptimisticConcurrency';
import { Chapter04_DatabaseConstraints as V1_Chapter04_DatabaseConstraints } from './scenes/video1/Chapter04_DatabaseConstraints';
import { Chapter05_HoldsAndRetries as V1_Chapter05_HoldsAndRetries } from './scenes/video1/Chapter05_HoldsAndRetries';
import { Chapter06_Takeaway as V1_Chapter06_Takeaway } from './scenes/video1/Chapter06_Takeaway';
import { EndScreenLayoutV1 as V1_EndScreenLayout } from './scenes/video1/EndScreenLayoutV1';

// Art Direction Benchmark — Isolated Style-Frame Concepts (Video #001 05:47 Redesign)
import { ConceptA_Isometric3D } from './scenes/benchmark/ConceptA_Isometric3D';
import { ConceptB_CinematicExplainer } from './scenes/benchmark/ConceptB_CinematicExplainer';
import { ConceptC_ArchitectureViz } from './scenes/benchmark/ConceptC_ArchitectureViz';
import { UnifiedMotionV2 } from './scenes/benchmark/UnifiedMotionV2';
import { UnifiedMotionV3 } from './scenes/benchmark/UnifiedMotionV3';
import { UnifiedMotionV4 } from './scenes/benchmark/UnifiedMotionV4';
import { BENCHMARK_V2_MANIFEST } from './data/benchmarkManifest';

export const Video42_FullMaster: React.FC = () => {
  const chPrologue = getChapterByName('PROLOGUE');
  const ch1 = getChapterByName('CHAPTER 01');
  const ch2 = getChapterByName('CHAPTER 02');
  const ch3 = getChapterByName('CHAPTER 03');
  const ch4 = getChapterByName('CHAPTER 04');
  const ch5 = getChapterByName('CHAPTER 05');
  const ch6 = getChapterByName('CHAPTER 06');

  return (
    <Series>
      <Series.Sequence durationInFrames={chPrologue.durationFrames}>
        <Prologue_Question />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch1.durationFrames}>
        <Chapter01_SharedStandard />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch2.durationFrames}>
        <Chapter02_Architecture />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch3.durationFrames}>
        <Chapter03_RequestTrace />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch4.durationFrames}>
        <Chapter04_Primitives />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch5.durationFrames}>
        <Chapter05_Permissions />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch6.durationFrames}>
        <Chapter06_Takeaway />
      </Series.Sequence>
      <Series.Sequence durationInFrames={VIDEO42_MANIFEST.endScreenFrames}>
        <EndScreenLayout />
      </Series.Sequence>
    </Series>
  );
};

export const Video1_FullMaster: React.FC = () => {
  const chPrologue = getChapterByNameV1('PROLOGUE');
  const ch1 = getChapterByNameV1('CHAPTER 01');
  const ch2 = getChapterByNameV1('CHAPTER 02');
  const ch3 = getChapterByNameV1('CHAPTER 03');
  const ch4 = getChapterByNameV1('CHAPTER 04');
  const ch5 = getChapterByNameV1('CHAPTER 05');
  const ch6 = getChapterByNameV1('CHAPTER 06');

  return (
    <Series>
      <Series.Sequence durationInFrames={chPrologue.durationFrames}>
        <V1_Prologue_Question />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch1.durationFrames}>
        <V1_Chapter01_RaceCondition />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch2.durationFrames}>
        <V1_Chapter02_PessimisticLock />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch3.durationFrames}>
        <V1_Chapter03_OptimisticConcurrency />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch4.durationFrames}>
        <V1_Chapter04_DatabaseConstraints />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch5.durationFrames}>
        <V1_Chapter05_HoldsAndRetries />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ch6.durationFrames}>
        <V1_Chapter06_Takeaway />
      </Series.Sequence>
      <Series.Sequence durationInFrames={VIDEO1_MANIFEST.endScreenFrames}>
        <V1_EndScreenLayout />
      </Series.Sequence>
    </Series>
  );
};

export const Root: React.FC = () => {
  const chPrologue = getChapterByName('PROLOGUE');
  const ch1 = getChapterByName('CHAPTER 01');
  const ch2 = getChapterByName('CHAPTER 02');
  const ch3 = getChapterByName('CHAPTER 03');
  const ch4 = getChapterByName('CHAPTER 04');
  const ch5 = getChapterByName('CHAPTER 05');
  const ch6 = getChapterByName('CHAPTER 06');

  const v1Prologue = getChapterByNameV1('PROLOGUE');
  const v1Ch1 = getChapterByNameV1('CHAPTER 01');
  const v1Ch2 = getChapterByNameV1('CHAPTER 02');
  const v1Ch3 = getChapterByNameV1('CHAPTER 03');
  const v1Ch4 = getChapterByNameV1('CHAPTER 04');
  const v1Ch5 = getChapterByNameV1('CHAPTER 05');
  const v1Ch6 = getChapterByNameV1('CHAPTER 06');

  return (
    <>
      {/* VIDEO #001 FULL MASTER */}
      <Composition
        id="video-1"
        component={Video1_FullMaster}
        durationInFrames={VIDEO1_MANIFEST.totalFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Prologue-Question"
        component={V1_Prologue_Question}
        durationInFrames={v1Prologue.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Chapter01-RaceCondition"
        component={V1_Chapter01_RaceCondition}
        durationInFrames={v1Ch1.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Chapter02-PessimisticLock"
        component={V1_Chapter02_PessimisticLock}
        durationInFrames={v1Ch2.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Chapter03-OptimisticConcurrency"
        component={V1_Chapter03_OptimisticConcurrency}
        durationInFrames={v1Ch3.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Chapter04-DatabaseConstraints"
        component={V1_Chapter04_DatabaseConstraints}
        durationInFrames={v1Ch4.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Chapter05-HoldsAndRetries"
        component={V1_Chapter05_HoldsAndRetries}
        durationInFrames={v1Ch5.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-Chapter06-Takeaway"
        component={V1_Chapter06_Takeaway}
        durationInFrames={v1Ch6.durationFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />
      <Composition
        id="Video1-EndScreen"
        component={V1_EndScreenLayout}
        durationInFrames={VIDEO1_MANIFEST.endScreenFrames}
        fps={VIDEO1_MANIFEST.fps}
        width={VIDEO1_MANIFEST.width}
        height={VIDEO1_MANIFEST.height}
      />

      {/* VIDEO #42 FULL MASTER */}
      <Composition
        id="Video42-FullMaster"
        component={Video42_FullMaster}
        durationInFrames={VIDEO42_MANIFEST.totalFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />

      {/* VIDEO #42 STANDALONE CHAPTER PREVIEWS (Same Single-Source Timing Manifest) */}
      <Composition
        id="Prologue-Question"
        component={Prologue_Question}
        durationInFrames={chPrologue.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Chapter01-SharedStandard"
        component={Chapter01_SharedStandard}
        durationInFrames={ch1.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Chapter02-Architecture"
        component={Chapter02_Architecture}
        durationInFrames={ch2.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Chapter03-RequestTrace"
        component={Chapter03_RequestTrace}
        durationInFrames={ch3.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Chapter04-Primitives"
        component={Chapter04_Primitives}
        durationInFrames={ch4.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Chapter05-Permissions"
        component={Chapter05_Permissions}
        durationInFrames={ch5.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Chapter06-Takeaway"
        component={Chapter06_Takeaway}
        durationInFrames={ch6.durationFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />
      <Composition
        id="Video42-EndScreen"
        component={EndScreenLayout}
        durationInFrames={VIDEO42_MANIFEST.endScreenFrames}
        fps={VIDEO42_MANIFEST.fps}
        width={VIDEO42_MANIFEST.width}
        height={VIDEO42_MANIFEST.height}
      />

      {/* ART DIRECTION BENCHMARK — ISOLATED STYLE-FRAME CONCEPTS */}
      <Composition
        id="Benchmark-ConceptA-Isometric3D"
        component={ConceptA_Isometric3D}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Benchmark-ConceptB-CinematicExplainer"
        component={ConceptB_CinematicExplainer}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Benchmark-ConceptC-ArchitectureViz"
        component={ConceptC_ArchitectureViz}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Benchmark-UnifiedMotion-V2"
        component={UnifiedMotionV2}
        durationInFrames={BENCHMARK_V2_MANIFEST.durationFrames}
        fps={BENCHMARK_V2_MANIFEST.fps}
        width={BENCHMARK_V2_MANIFEST.width}
        height={BENCHMARK_V2_MANIFEST.height}
      />
      <Composition
        id="Benchmark-UnifiedMotion-V3"
        component={UnifiedMotionV3}
        durationInFrames={BENCHMARK_V2_MANIFEST.durationFrames}
        fps={BENCHMARK_V2_MANIFEST.fps}
        width={BENCHMARK_V2_MANIFEST.width}
        height={BENCHMARK_V2_MANIFEST.height}
      />
      <Composition
        id="Benchmark-UnifiedMotion-V4"
        component={UnifiedMotionV4}
        durationInFrames={BENCHMARK_V2_MANIFEST.durationFrames}
        fps={BENCHMARK_V2_MANIFEST.fps}
        width={BENCHMARK_V2_MANIFEST.width}
        height={BENCHMARK_V2_MANIFEST.height}
      />
    </>
  );
};
