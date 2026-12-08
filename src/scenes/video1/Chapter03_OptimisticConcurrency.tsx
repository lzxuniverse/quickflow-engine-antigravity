import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrameV1 } from '../../components/video1/SceneFrameV1';
import {
  DatabaseCylinder25D,
  HotelRoom25D,
  HumanCharacter25D,
  MetadataPanel,
  ServerRack25D,
} from '../../components/engine2/Objects25D';
import { SmartConnector } from '../../components/engine2/SmartConnector';
import { SmartBadge } from '../../components/engine2/SmartBadge';
import { KineticAnchor } from '../../components/engine2/DisplayTypography';
import { getAnchorPort, Rect } from '../../components/engine2/types';
import {
  cuePacketProgressV1,
  getChapterClipsV1,
  progressFromCueV1,
  resolveActiveClipInChapterV1,
} from '../../timing/resolveCuesV1';

const clamp01 = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const smoothEase = Easing.bezier(0.4, 0, 0.2, 1);

export const Chapter03_OptimisticConcurrency: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClipsV1('CHAPTER 03');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;
  const isC3 = clipIndex === 2;
  const isC4 = clipIndex === 3;

  const c1Reads = isC1 ? interpolate(localFrame, [24, 38], [0, 1], clamp01) : 1;
  const c1Opt = isC1 ? progressFromCueV1(localFrame, clips[0], 'optimistic', 12) : 1;
  const c1Ver1 = isC1 ? progressFromCueV1(localFrame, clips[0], 'version_one', 14) : 1;

  const c2Still1 = isC2 ? progressFromCueV1(localFrame, clips[1], 'still_one', 12) : isC3 || isC4 ? 1 : 0;
  const c2AliceWins = isC2 ? progressFromCueV1(localFrame, clips[1], 'alice_first', 14) : isC3 || isC4 ? 1 : 0;
  const c2ZeroRows = isC2 ? progressFromCueV1(localFrame, clips[1], 'zero_rows', 14) : isC3 || isC4 ? 1 : 0;

  const c3Flash = isC3 ? progressFromCueV1(localFrame, clips[2], 'flash_sale', 14) : 0;
  const c4Ser = isC4 ? progressFromCueV1(localFrame, clips[3], 'serializable', 14) : 0;
  const c4Abort = isC4 ? progressFromCueV1(localFrame, clips[3], 'aborts_bob', 14) : 0;

  const dbVersion = c2AliceWins >= 0.95 ? 2 : 1;
  const pktOpt = isC1 ? (c1Reads >= 0.95 ? 0 : undefined) : undefined;
  const pktVer1 = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'version_one', 14, 32) : undefined;
  const pktAlice = isC2 ? cuePacketProgressV1(localFrame, clips[1], 'alice_first', 14, 32) : undefined;

  const camScale = isC2
    ? interpolate(c2ZeroRows, [0, 1], [1.0, 1.06], { ...clamp01, easing: smoothEase })
    : isC4
    ? interpolate(c4Ser, [0, 1], [1.0, 1.05], { ...clamp01, easing: smoothEase })
    : 1.0;

  const camX = 0;

  const aliceBounds: Rect = { x: 60, y: 74, width: 220, height: 250 };
  const bobBounds: Rect = { x: 60, y: 344, width: 220, height: 250 };
  const srvABounds: Rect = { x: 440, y: 74, width: 295, height: 250 };
  const srvBBounds: Rect = { x: 440, y: 344, width: 295, height: 250 };
  const dbBounds: Rect = { x: 960, y: 165, width: 255, height: 255 };
  const roomBounds: Rect = { x: 1400, y: 165, width: 255, height: 255 };
  const c2PanelRect: Rect = { x: 952, y: 448, width: 576, height: 145 };
  const obstacles: Rect[] = isC2
    ? [aliceBounds, bobBounds, srvABounds, srvBBounds, dbBounds, roomBounds, c2PanelRect]
    : [aliceBounds, bobBounds, srvABounds, srvBBounds, dbBounds, roomBounds];

  return (
    <SceneFrameV1
      chapterLabel="CHAPTER 03"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      directCamera={{ scale: camScale, translateX: camX, translateY: 0 }}
      opticalStage={{ contentWidth: 1680, contentHeight: 580, targetFill: 0.9, maxScale: 1.04 }}
      takeaway={
        <SmartBadge
          text={
            isC4
              ? 'SERIALIZABLE (40001): DB ABORTS CONFLICT FOR SAFE RETRY'
              : isC3
              ? 'HIGH CONTENTION FLASH SALES CAN TRIGGER RETRY STORMS'
              : 'WHERE VERSION = 1 PREVENTS SILENT OVERWRITE'
          }
          tone={isC4 ? 'violet' : isC3 ? 'pending' : 'cyan'}
          icon={isC4 ? 'lock' : isC3 ? 'warn' : 'check'}
          fontSize={25}
        />
      }
    >
      <div style={{ position: 'absolute', left: 60, top: 0, display: 'flex', gap: 14, zIndex: 25 }}>
        <SmartBadge text="NO UPFRONT LOCK" tone="cyan" />
        <SmartBadge text={`DB VERSION = ${dbVersion}`} tone={dbVersion === 2 ? 'success' : 'cyan'} />
        {isC3 && c3Flash > 0.2 && <SmartBadge text="FLASH SALE RETRY STORM" tone="pending" icon="warn" />}
        {isC4 && c4Ser > 0.2 && <SmartBadge text="ISOLATION: SERIALIZABLE" tone="violet" icon="lock" />}
      </div>

      <HumanCharacter25D
        id="c3-alice"
        bounds={aliceBounds}
        label="Alice"
        shirtColor="#0EA5E9"
        device="phone"
        state={c2AliceWins > 0.3 ? 'success' : 'active'}
      />
      <HumanCharacter25D
        id="c3-bob"
        bounds={bobBounds}
        label="Bob"
        shirtColor="#7C3AED"
        device="laptop"
        state={c2ZeroRows > 0.3 || c4Abort > 0.3 ? 'error' : 'active'}
      />

      <ServerRack25D
        id="c3-srva"
        bounds={srvABounds}
        label="Server A"
        sublabel="Read v1"
        accent={c2AliceWins > 0.3 ? TOKENS.success : TOKENS.request}
        state={c2AliceWins > 0.3 ? 'success' : c1Reads >= 0.85 ? 'active' : 'idle'}
        badge={c2AliceWins > 0.3 ? { text: 'v1 → v2 OK', tone: 'success', icon: 'check' } : undefined}
      />
      <ServerRack25D
        id="c3-srvb"
        bounds={srvBBounds}
        label="Server B"
        sublabel="Read v1"
        accent={c2ZeroRows > 0.3 || c4Abort > 0.3 ? TOKENS.danger : TOKENS.response}
        state={c2ZeroRows > 0.3 || c4Abort > 0.3 ? 'error' : c1Reads >= 0.85 ? 'active' : 'idle'}
        badge={
          c4Abort > 0.3
            ? { text: 'ERROR 40001', tone: 'danger', icon: 'cross' }
            : c2ZeroRows > 0.3
            ? { text: '0 ROWS UPDATED', tone: 'danger', icon: 'cross' }
            : undefined
        }
      />

      <DatabaseCylinder25D
        id="c3-db"
        bounds={dbBounds}
        label="Bookings DB"
        colorScheme={isC4 ? 'violet' : dbVersion === 2 ? 'emerald' : 'blue'}
        versionLabel={`v${dbVersion}`}
        overlayIcon={isC4 ? 'lock' : dbVersion === 2 ? 'check' : 'none'}
        state={isC3 && c3Flash > 0.3 ? 'waiting' : dbVersion === 2 ? 'success' : c1Ver1 >= 0.85 ? 'active' : 'idle'}
        badge={{ text: `VERSION: ${dbVersion}`, tone: dbVersion === 2 ? 'success' : 'cyan' }}
      />

      <HotelRoom25D
        id="c3-room"
        bounds={roomBounds}
        roomNumber="402"
        label="Room 402"
        state={c2AliceWins > 0.3 ? 'success' : 'idle'}
        badge={c2AliceWins > 0.3 ? { text: 'ALICE', tone: 'success', icon: 'check' } : { text: 'v1 FREE', tone: 'cyan' }}
      />

      {isC2 && c2Still1 > 0.2 && (
        <MetadataPanel x={960} y={455} width={560} title="Optimistic Update" accent={TOKENS.request} opacity={c2Still1}>
          <div style={{ fontFamily: TOKENS.fontMono, fontSize: 24, fontWeight: 700, color: TOKENS.textPrimary }}>
            SET status = 'booked', version = 2 WHERE version = 1
          </div>
        </MetadataPanel>
      )}

      {isC3 && c3Flash > 0.25 && (
        <div
          style={{
            position: 'absolute',
            left: dbBounds.x + dbBounds.width / 2,
            top: 84,
            transform: 'translateX(-50%)',
            zIndex: 25,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <KineticAnchor text="RETRY STORM" tone="amber" fontSize={36} opacity={c3Flash} />
          <div style={{ width: 2.5, height: 34, background: `linear-gradient(180deg, ${TOKENS.pending}, transparent)`, opacity: c3Flash }} />
        </div>
      )}

      <SmartConnector
        id="c3-a-sa"
        from={getAnchorPort(aliceBounds, 'right')}
        to={getAnchorPort(srvABounds, 'left')}
        obstacles={obstacles}
        revealProgress={Math.max(c1Reads, c1Opt)}
        packetProgress={pktOpt}
        color={TOKENS.request}
      />
      <SmartConnector
        id="c3-b-sb"
        from={getAnchorPort(bobBounds, 'right')}
        to={getAnchorPort(srvBBounds, 'left')}
        obstacles={obstacles}
        revealProgress={Math.max(c1Reads, c1Opt)}
        packetProgress={pktOpt}
        color={TOKENS.response}
      />
      <SmartConnector
        id="c3-sa-db"
        from={getAnchorPort(srvABounds, 'right')}
        to={getAnchorPort(dbBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1Ver1}
        packetProgress={pktVer1}
        color={c2AliceWins > 0.3 ? TOKENS.success : TOKENS.request}
        label={c2AliceWins > 0.3 ? 'v1 → v2' : 'READ v1'}
        labelTone={c2AliceWins > 0.3 ? 'success' : 'cyan'}
        labelOffsetY={-42}
      />
      <SmartConnector
        id="c3-sb-db"
        from={getAnchorPort(srvBBounds, 'right')}
        to={getAnchorPort(dbBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1Ver1}
        packetProgress={pktVer1}
        color={c2ZeroRows > 0.3 ? TOKENS.danger : TOKENS.response}
        label={c4Abort > 0.3 ? '40001' : c2ZeroRows > 0.3 ? '0 ROWS' : 'CHECK v1'}
        labelTone={c2ZeroRows > 0.3 ? 'danger' : 'violet'}
        labelOffsetY={42}
        showMismatchX={c2ZeroRows > 0.3 || c4Abort > 0.3}
      />
      <SmartConnector
        id="c3-db-room"
        from={getAnchorPort(dbBounds, 'right')}
        to={getAnchorPort(roomBounds, 'left')}
        obstacles={obstacles}
        revealProgress={c2AliceWins}
        packetProgress={pktAlice}
        color={TOKENS.success}
      />
    </SceneFrameV1>
  );
};
