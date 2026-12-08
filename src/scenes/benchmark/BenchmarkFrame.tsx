import React from 'react';
import { TOKENS } from '../../brand/tokens';
import { useQuickFlowFonts } from '../../brand/fonts';
import { ChapterEyebrow, DisplayHeadline } from '../../components/engine2/DisplayTypography';
import { OpticalStageGroup, computeAdaptiveScale } from '../../components/engine2/OpticalLayout';

interface BenchmarkFrameProps {
  chapterLabel?: string;
  header: string;
  stageNote: string;
  conceptTag: string;
  opticalStage?: {
    contentWidth: number;
    contentHeight: number;
    targetFill?: number;
    maxScale?: number;
    opticalBiasPx?: number;
  };
  children: React.ReactNode;
}

export const BenchmarkFrame: React.FC<BenchmarkFrameProps> = ({
  chapterLabel = 'CHAPTER 05',
  header,
  stageNote,
  conceptTag,
  opticalStage,
  children,
}) => {
  useQuickFlowFonts();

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
      {/* Subtle radial depth vignette preserving official #1D2636 canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 70% at 50% 48%, rgba(34, 211, 238, 0.05) 0%, rgba(117, 99, 255, 0.04) 45%, rgba(11, 17, 32, 0.42) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header Safe Zone (5-17% canvas height): x: 96..1824, y: 54..184 */}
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
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <ChapterEyebrow label={chapterLabel} />
          <span
            style={{
              fontFamily: TOKENS.fontMono,
              fontSize: 22,
              fontWeight: 700,
              color: TOKENS.textSecondary,
              letterSpacing: '0.06em',
              opacity: 0.78,
            }}
          >
            {conceptTag}
          </span>
        </div>
        <DisplayHeadline primary={header} size={56} style={{ marginTop: 6 }} />
      </div>

      {/* Main Stage Safe Zone (21-79% + 82-91% optical takeaway): x: 96..1824, y: 206..983 */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.opticalZones.primaryStage.x,
          top: 212,
          width: TOKENS.opticalZones.primaryStage.width,
          height: 752,
          zIndex: 10,
        }}
      >
        {opticalStage ? (
          <OpticalStageGroup
            contentWidth={opticalStage.contentWidth}
            contentHeight={opticalStage.contentHeight}
            stageWidth={TOKENS.opticalZones.primaryStage.width}
            stageHeight={656}
            opticalBiasPx={opticalStage.opticalBiasPx ?? 10}
            scale={computeAdaptiveScale(
              { width: opticalStage.contentWidth, height: opticalStage.contentHeight },
              { width: TOKENS.opticalZones.primaryStage.width, height: 656 },
              opticalStage.targetFill ?? 0.94,
              opticalStage.maxScale ?? 1.08
            )}
          >
            {children}
          </OpticalStageGroup>
        ) : (
          children
        )}

        {/* Stage Note in 82-91% Supporting Takeaway Zone */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 8,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fontSans,
              fontSize: 24,
              fontWeight: 600,
              color: TOKENS.textSecondary,
              letterSpacing: '0.02em',
              background: 'rgba(18, 26, 43, 0.78)',
              border: '1px solid rgba(123, 147, 184, 0.25)',
              borderRadius: 999,
              padding: '6px 22px',
            }}
          >
            {stageNote}
          </div>
        </div>
      </div>
    </div>
  );
};
