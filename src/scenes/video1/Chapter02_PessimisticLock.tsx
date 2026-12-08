import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrameV1 } from '../../components/video1/SceneFrameV1';
import {
  DatabaseCylinder25D,
  HotelRoom25D,
  HumanCharacter25D,
  MetadataPanel,
  Padlock25D,
} from '../../components/engine2/Objects25D';
import { SmartConnector } from '../../components/engine2/SmartConnector';
import { SmartBadge } from '../../components/engine2/SmartBadge';
import { getAnchorPort, Rect } from '../../components/engine2/types';
import {
  cuePacketProgressV1,
  getChapterClipsV1,
  progressFromCueV1,
  resolveActiveClipInChapterV1,
} from '../../timing/resolveCuesV1';

const clamp01 = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const smoothEase = Easing.bezier(0.4, 0, 0.2, 1);

export const Chapter02_PessimisticLock: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClipsV1('CHAPTER 02');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;
  const isC3 = clipIndex === 2;
  const isC4 = clipIndex === 3;

  const c1Lock = isC1 ? progressFromCueV1(localFrame, clips[0], 'row_lock', 14) : 1;
  const c1Finish = isC1 ? progressFromCueV1(localFrame, clips[0], 'alice_finishes', 14) : 1;

  const c2Wait = isC2 ? progressFromCueV1(localFrame, clips[1], 'must_wait', 14) : isC3 || isC4 ? 1 : 0;
  const c2Release = isC2 ? progressFromCueV1(localFrame, clips[1], 'lock_releases', 14) : isC3 || isC4 ? 1 : 0;
  const c2Rejects = isC2 ? progressFromCueV1(localFrame, clips[1], 'cleanly_rejects', 14) : isC3 || isC4 ? 1 : 0;

  const c3Deadlock = isC3 ? progressFromCueV1(localFrame, clips[2], 'deadlock', 14) : 0;
  const c4Skip = isC4 ? progressFromCueV1(localFrame, clips[3], 'skip_locked', 14) : 0;

  // Strict boundary-state invariant: aliceCommitted and isLocked are mutually exclusive
  const aliceCommitted = (isC2 || isC3 || isC4) && c2Release >= 0.8;
  const isLocked = !aliceCommitted && (isC1 ? c1Lock > 0.2 : true);

  const pktLock = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'row_lock', 14, 34) : undefined;
  const pktFinish = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'alice_finishes', 14, 34) : undefined;
  const pktSkip = isC4 ? cuePacketProgressV1(localFrame, clips[3], 'skip_locked', 14, 34) : undefined;

  // Cinematic focal framing (bounded so left/right columns are never clipped)
  const camScale = isC1
    ? interpolate(c1Lock, [0, 1], [1.0, 1.06], { ...clamp01, easing: smoothEase })
    : isC3
    ? interpolate(c3Deadlock, [0, 1], [1.0, 1.05], { ...clamp01, easing: smoothEase })
    : 1.0;

  const camX = 0;

  const aliceBounds: Rect = { x: 60, y: 74, width: 280, height: 255 };
  const bobBounds: Rect = { x: 60, y: 340, width: 280, height: 255 };
  const lockBounds: Rect = { x: 510, y: 175, width: 265, height: 245 };
  const dbBounds: Rect = { x: 950, y: 175, width: 245, height: 245 };
  const roomBounds: Rect = { x: 1380, y: 76, width: 250, height: 240 };
  const room403Bounds: Rect = { x: 1380, y: 344, width: 250, height: 240 };
  const c3PanelRect: Rect = { x: 540, y: 448, width: 465, height: 155 };
  const obstacles: Rect[] = isC3
    ? [aliceBounds, bobBounds, lockBounds, dbBounds, roomBounds, room403Bounds, c3PanelRect]
    : isC4
    ? [aliceBounds, bobBounds, lockBounds, dbBounds, roomBounds, room403Bounds]
    : [aliceBounds, bobBounds, lockBounds, dbBounds, roomBounds];

  return (
    <SceneFrameV1
      chapterLabel="CHAPTER 02"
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
              ? 'NOWAIT FAILS FAST • SKIP LOCKED GRABS NEXT OPEN ROOM'
              : isC3
              ? 'DEADLOCK RISK WHEN TRANSACTIONS LOCK IN OPPOSITE ORDER'
              : 'SELECT ... FOR UPDATE SERIALIZES WRITES WITH A ROW LOCK'
          }
          tone={isC3 ? 'danger' : isC4 ? 'success' : 'cyan'}
          icon={isC3 ? 'warn' : isC4 ? 'check' : 'lock'}
          fontSize={25}
        />
      }
    >
      <div style={{ position: 'absolute', left: 70, top: 0, display: 'flex', gap: 14, zIndex: 25 }}>
        <SmartBadge text="SELECT ... FOR UPDATE" tone="cyan" icon="lock" />
        {isC3 && c3Deadlock > 0.2 && <SmartBadge text="DEADLOCK RISK" tone="danger" icon="warn" />}
        {isC4 && c4Skip > 0.2 && <SmartBadge text="SKIP LOCKED → ROOM 403" tone="success" icon="check" />}
      </div>

      {/* Alice */}
      <HumanCharacter25D
        id="c2-alice"
        bounds={aliceBounds}
        label="Alice"
        shirtColor="#0EA5E9"
        device="phone"
        state={aliceCommitted ? 'success' : 'active'}
        badge={
          aliceCommitted
            ? { text: 'COMMITTED', tone: 'success', icon: 'check' }
            : { text: 'HOLDS LOCK', tone: 'cyan', icon: 'lock' }
        }
      />

      {/* Bob */}
      <HumanCharacter25D
        id="c2-bob"
        bounds={bobBounds}
        label="Bob"
        shirtColor="#7C3AED"
        device="laptop"
        state={isC4 && c4Skip > 0.3 ? 'success' : isC2 && c2Rejects > 0.3 ? 'error' : (c2Wait > 0.2 || c1Finish > 0.3) ? 'waiting' : 'idle'}
        badge={
          isC4 && c4Skip > 0.3
            ? { text: 'CLAIMS 403', tone: 'success', icon: 'check' }
            : isC2 && c2Rejects > 0.3
            ? { text: 'ROOM TAKEN', tone: 'danger', icon: 'cross' }
            : c2Wait > 0.2 || c1Finish > 0.3
            ? { text: 'WAITING IN LINE', tone: 'pending', icon: 'clock' }
            : undefined
        }
      />

      {/* 3D Padlock Gate */}
      <Padlock25D
        id="c2-padlock"
        bounds={lockBounds}
        label={aliceCommitted ? 'Lock Released' : isLocked ? 'Row 402 Locked' : 'Row 402 Free'}
        sublabel={aliceCommitted ? 'Owner: Alice (Done)' : isLocked ? 'Owner: Alice' : 'Ready'}
        locked={isLocked}
        state={isC3 && c3Deadlock > 0.3 ? 'error' : isLocked ? 'locked' : aliceCommitted ? 'success' : 'idle'}
      />

      {/* Database */}
      <DatabaseCylinder25D
        id="c2-db"
        bounds={dbBounds}
        label="Bookings DB"
        colorScheme={aliceCommitted ? 'emerald' : isC3 && c3Deadlock > 0.3 ? 'coral' : 'amber'}
        overlayIcon={aliceCommitted ? 'check' : isLocked ? 'lock' : 'none'}
        state={aliceCommitted ? 'success' : isLocked ? 'active' : 'idle'}
        badge={
          aliceCommitted
            ? { text: '402 BOOKED', tone: 'success', icon: 'check' }
            : { text: 'ROW LOCKED', tone: 'pending', icon: 'lock' }
        }
      />

      {/* Room 402 */}
      <HotelRoom25D
        id="c2-room402"
        bounds={roomBounds}
        roomNumber="402"
        label="Room 402"
        state={aliceCommitted ? 'success' : 'waiting'}
        badge={{ text: aliceCommitted ? 'ALICE' : 'HELD', tone: aliceCommitted ? 'success' : 'pending' }}
      />

      {/* Room 403 (shown for Deadlock / SKIP LOCKED) */}
      {(isC3 || isC4) && (
        <HotelRoom25D
          id="c2-room403"
          bounds={room403Bounds}
          roomNumber="403"
          label="Room 403"
          state={isC4 && c4Skip > 0.3 ? 'success' : 'idle'}
          badge={
            isC4 && c4Skip > 0.3
              ? { text: 'BOB', tone: 'success', icon: 'check' }
              : { text: 'OPEN', tone: 'cyan' }
          }
        />
      )}

      {/* Deadlock Metadata Callout (clear below Lock & WAIT connector) */}
      {isC3 && c3Deadlock > 0.25 && (
        <MetadataPanel x={548} y={456} width={450} title="Circular Wait" accent={TOKENS.danger} opacity={c3Deadlock}>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#FECACA', lineHeight: 1.3 }}>
            A locks 402 → wants 403. B locks 403 → wants 402. DB aborts one.
          </div>
        </MetadataPanel>
      )}

      {/* Connectors */}
      <SmartConnector
        id="c2-a-lock"
        from={getAnchorPort(aliceBounds, 'right')}
        to={getAnchorPort(lockBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1Lock}
        packetProgress={pktLock}
        color={aliceCommitted ? TOKENS.success : TOKENS.request}
        label={aliceCommitted ? 'COMMIT' : 'LOCK'}
        labelTone={aliceCommitted ? 'success' : 'cyan'}
        labelOffsetY={-42}
      />
      <SmartConnector
        id="c2-b-lock"
        from={getAnchorPort(bobBounds, 'right')}
        to={getAnchorPort(lockBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1Finish}
        packetProgress={isC2 && c2Rejects > 0.3 ? undefined : pktFinish}
        dashed={isLocked}
        color={isC4 && c4Skip > 0.3 ? TOKENS.success : isC2 && c2Rejects > 0.3 ? TOKENS.danger : TOKENS.pending}
        label={isC4 && c4Skip > 0.3 ? 'SKIP' : isC2 && c2Rejects > 0.3 ? 'TAKEN' : 'WAIT'}
        labelTone={isC4 && c4Skip > 0.3 ? 'success' : isC2 && c2Rejects > 0.3 ? 'danger' : 'pending'}
        labelOffsetY={42}
        showMismatchX={isC2 && c2Rejects > 0.3}
      />
      <SmartConnector
        id="c2-lock-db"
        from={getAnchorPort(lockBounds, 'right')}
        to={getAnchorPort(dbBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1Lock}
        packetProgress={pktLock}
        color={aliceCommitted ? TOKENS.success : TOKENS.pending}
      />
      <SmartConnector
        id="c2-db-r402"
        from={getAnchorPort(dbBounds, 'right')}
        to={getAnchorPort(roomBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1Finish}
        packetProgress={aliceCommitted ? pktFinish : undefined}
        color={TOKENS.success}
      />
      {isC4 && c4Skip > 0.25 && (
        <SmartConnector
          id="c2-db-r403"
          from={getAnchorPort(dbBounds, 'right')}
          to={getAnchorPort(room403Bounds, 'left')}
          route="straight"
          obstacles={obstacles}
          revealProgress={c4Skip}
          packetProgress={pktSkip}
          color={TOKENS.success}
          label="SKIP LOCKED"
          labelTone="success"
          labelOffsetY={42}
        />
      )}
    </SceneFrameV1>
  );
};
