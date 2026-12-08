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

export const Chapter01_RaceCondition: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClipsV1('CHAPTER 01');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;
  const isC3 = clipIndex === 2;
  const isC4 = clipIndex === 3;

  // C1.1 cues
  const c1Checks = isC1 ? progressFromCueV1(localFrame, clips[0], 'checks_first', 12) : 1;
  const c1SrvA = isC1 ? progressFromCueV1(localFrame, clips[0], 'server_a', 14) : 1;
  const c1SrvB = isC1 ? progressFromCueV1(localFrame, clips[0], 'server_b', 14) : 1;
  const c1Avail = isC1 ? progressFromCueV1(localFrame, clips[0], 'also_available', 14) : 1;

  // C1.2 cues
  const c2Gap = isC2 ? progressFromCueV1(localFrame, clips[1], 'five_ms', 14) : isC3 || isC4 ? 1 : 0;
  const c2Val = isC2 ? progressFromCueV1(localFrame, clips[1], 'validates', 14) : isC3 || isC4 ? 1 : 0;

  // C1.3 cues
  const c3TwoRows = isC3 ? progressFromCueV1(localFrame, clips[2], 'two_rows', 14) : isC4 ? 1 : 0;
  const c3Race = isC3 ? progressFromCueV1(localFrame, clips[2], 'race_condition', 14) : isC4 ? 1 : 0;

  // C1.4 cues
  const c4ReadComm = isC4 ? progressFromCueV1(localFrame, clips[3], 'read_committed', 14) : 0;
  const c4NeverBlock = isC4 ? progressFromCueV1(localFrame, clips[3], 'never_block', 14) : 0;

  const pktChecks = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'checks_first', 12, 36) : undefined;
  const pktSrvA = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'server_a', 14, 36) : undefined;
  const pktSrvB = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'server_b', 14, 36) : undefined;
  const pktDbRoom = isC3 ? cuePacketProgressV1(localFrame, clips[2], 'two_rows', 14, 36) : undefined;
  const isDoubleBooking = isC3 && c3TwoRows >= 0.95;

  // Cinematic focal framing per clip (bounded so all columns remain unclipped)
  const camScale = isC2
    ? interpolate(c2Gap, [0, 1], [1.0, 1.06], { ...clamp01, easing: smoothEase })
    : isC3
    ? interpolate(c3TwoRows, [0, 1], [1.0, 1.05], { ...clamp01, easing: smoothEase })
    : 1.0;

  const camX = 0;

  const aliceBounds: Rect = { x: 60, y: 76, width: 225, height: 248 };
  const bobBounds: Rect = { x: 60, y: 344, width: 225, height: 248 };
  const srvABounds: Rect = { x: 465, y: 76, width: 270, height: 248 };
  const srvBBounds: Rect = { x: 465, y: 344, width: 270, height: 248 };
  const dbBounds: Rect = { x: 960, y: 175, width: 265, height: 255 };
  const roomBounds: Rect = { x: 1405, y: 175, width: 270, height: 255 };
  const c4PanelRect: Rect = { x: 952, y: 430, width: 696, height: 145 };
  const obstacles: Rect[] = isC4
    ? [aliceBounds, bobBounds, srvABounds, srvBBounds, dbBounds, roomBounds, c4PanelRect]
    : [aliceBounds, bobBounds, srvABounds, srvBBounds, dbBounds, roomBounds];

  return (
    <SceneFrameV1
      chapterLabel="CHAPTER 01"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      directCamera={{ scale: camScale, translateX: camX, translateY: 0 }}
      opticalStage={{ contentWidth: 1700, contentHeight: 590, targetFill: 0.9, maxScale: 1.04 }}
      takeaway={
        <SmartBadge
          text={
            isC4
              ? 'READ COMMITTED: READERS NEVER BLOCK WRITERS'
              : isC3
              ? 'RACE CONDITION: CHECK ≠ ATOMIC ACTION'
              : 'STEP 1: CHECK → 5MS GAP → STEP 2: SAVE'
          }
          tone={isC3 ? 'danger' : isC4 ? 'violet' : 'cyan'}
          icon={isC3 ? 'warn' : undefined}
          fontSize={26}
        />
      }
    >
      {/* Top Timeline Step Pills (28px+ clearance above cards) */}
      <div style={{ position: 'absolute', left: 60, top: 0, display: 'flex', gap: 14, zIndex: 25 }}>
        <SmartBadge text="1. READ" tone="cyan" icon="check" />
        <SmartBadge text="5MS GAP" tone={isC2 ? 'pending' : 'neutral'} icon="clock" />
        <SmartBadge text="2. WRITE" tone={isDoubleBooking ? 'danger' : 'neutral'} icon={isDoubleBooking ? 'warn' : undefined} />
        {isC4 && c4ReadComm > 0.2 && <SmartBadge text="READ COMMITTED" tone="violet" />}
      </div>

      {/* Alice & Bob */}
      <HumanCharacter25D
        id="c1-alice"
        bounds={aliceBounds}
        label="Alice"
        shirtColor="#0EA5E9"
        device="phone"
        state={isDoubleBooking ? 'error' : c1Checks > 0.2 ? 'active' : 'idle'}
      />
      <HumanCharacter25D
        id="c1-bob"
        bounds={bobBounds}
        label="Bob"
        shirtColor="#7C3AED"
        device="laptop"
        state={isDoubleBooking ? 'error' : c1Checks > 0.2 ? 'active' : 'idle'}
      />

      {/* Web Server A & B */}
      <ServerRack25D
        id="c1-srva"
        bounds={srvABounds}
        label="Server A"
        sublabel={isC2 && c2Val > 0.2 ? '5ms Pricing Check' : undefined}
        accent={isDoubleBooking ? TOKENS.danger : TOKENS.request}
        state={isDoubleBooking ? 'error' : c1SrvA > 0.2 ? 'active' : 'idle'}
        badge={
          isDoubleBooking
            ? { text: 'INSERT #1', tone: 'danger', icon: 'warn' }
            : c1Avail > 0.2
            ? { text: 'READ: FREE', tone: 'success', icon: 'check' }
            : undefined
        }
      />
      <ServerRack25D
        id="c1-srvb"
        bounds={srvBBounds}
        label="Server B"
        sublabel={isC2 && c2Val > 0.2 ? '5ms Pricing Check' : undefined}
        accent={isDoubleBooking ? TOKENS.danger : TOKENS.response}
        state={isDoubleBooking ? 'error' : c1SrvB > 0.2 ? 'active' : 'idle'}
        badge={
          isDoubleBooking
            ? { text: 'INSERT #2', tone: 'danger', icon: 'warn' }
            : c1Avail > 0.2
            ? { text: 'READ: FREE', tone: 'success', icon: 'check' }
            : undefined
        }
      />

      {/* Database */}
      <DatabaseCylinder25D
        id="c1-db"
        bounds={dbBounds}
        label="Bookings DB"
        colorScheme={isDoubleBooking ? 'coral' : 'blue'}
        overlayIcon={isDoubleBooking ? 'cross' : 'none'}
        state={isDoubleBooking ? 'error' : c1Checks > 0.2 ? 'active' : 'idle'}
        badge={
          isDoubleBooking
            ? { text: '2 ROWS SAVED', tone: 'danger', icon: 'warn' }
            : { text: 'STATUS: FREE', tone: 'success', icon: 'check' }
        }
      />

      {/* Room 402 */}
      <HotelRoom25D
        id="c1-room"
        bounds={roomBounds}
        roomNumber="402"
        label="Room 402"
        state={isDoubleBooking ? 'error' : c1Checks > 0.2 ? 'active' : 'idle'}
        opacity={isDoubleBooking || c1Checks > 0.2 ? 1 : 0.72}
        badge={
          isDoubleBooking
            ? { text: 'DOUBLE BOOKED', tone: 'danger', icon: 'warn' }
            : { text: '1 ROOM', tone: 'neutral' }
        }
      />

      {/* C1.4 Metadata Panel (clear below Bookings DB) */}
      {isC4 && c4NeverBlock > 0.2 && (
        <MetadataPanel x={960} y={438} width={680} title="Read Committed" accent={TOKENS.response} opacity={c4NeverBlock}>
          <div style={{ fontSize: 24, fontWeight: 700, color: TOKENS.textPrimary, lineHeight: 1.3 }}>
            Reads see committed rows without blocking concurrent readers.
          </div>
        </MetadataPanel>
      )}

      {/* Kinetic Anchor centered directly over Bookings DB collision */}
      {isC3 && c3Race > 0.25 && (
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
          <KineticAnchor text="RACE CONDITION" tone="danger" fontSize={36} opacity={c3Race} />
          <div style={{ width: 2.5, height: 34, background: `linear-gradient(180deg, ${TOKENS.danger}, transparent)`, opacity: c3Race }} />
        </div>
      )}

      {/* Connectors */}
      <SmartConnector
        id="c1-a-sa"
        from={getAnchorPort(aliceBounds, 'right')}
        to={getAnchorPort(srvABounds, 'left')}
        obstacles={obstacles}
        revealProgress={c1Checks}
        packetProgress={pktChecks}
        color={TOKENS.request}
      />
      <SmartConnector
        id="c1-b-sb"
        from={getAnchorPort(bobBounds, 'right')}
        to={getAnchorPort(srvBBounds, 'left')}
        obstacles={obstacles}
        revealProgress={c1Checks}
        packetProgress={pktChecks}
        color={TOKENS.response}
      />
      <SmartConnector
        id="c1-sa-db"
        from={getAnchorPort(srvABounds, 'right')}
        to={getAnchorPort(dbBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1SrvA}
        packetProgress={pktSrvA}
        reversePacket={!isDoubleBooking && c1Avail > 0.4}
        color={isDoubleBooking ? TOKENS.danger : c1Avail > 0.4 ? TOKENS.response : TOKENS.request}
        label={isDoubleBooking ? 'INSERT' : c1Avail > 0.4 ? 'FREE' : 'SELECT'}
        labelTone={isDoubleBooking ? 'danger' : c1Avail > 0.4 ? 'violet' : 'cyan'}
        labelOffsetY={-42}
      />
      <SmartConnector
        id="c1-sb-db"
        from={getAnchorPort(srvBBounds, 'right')}
        to={getAnchorPort(dbBounds, 'left')}
        route="straight"
        obstacles={obstacles}
        revealProgress={c1SrvB}
        packetProgress={pktSrvB}
        reversePacket={!isDoubleBooking && c1Avail > 0.4}
        color={isDoubleBooking ? TOKENS.danger : c1Avail > 0.4 ? TOKENS.response : TOKENS.request}
        label={isDoubleBooking ? 'INSERT' : c1Avail > 0.4 ? 'FREE' : 'SELECT'}
        labelTone={isDoubleBooking ? 'danger' : c1Avail > 0.4 ? 'violet' : 'cyan'}
        labelOffsetY={42}
      />
      <SmartConnector
        id="c1-db-room"
        from={getAnchorPort(dbBounds, 'right')}
        to={getAnchorPort(roomBounds, 'left')}
        obstacles={obstacles}
        revealProgress={isC3 ? c3TwoRows : 0}
        packetProgress={pktDbRoom}
        color={TOKENS.danger}
      />
    </SceneFrameV1>
  );
};
