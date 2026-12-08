import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrameV1 } from '../../components/video1/SceneFrameV1';
import {
  BookingApp25D,
  DatabaseCylinder25D,
  HotelRoom25D,
  HumanCharacter25D,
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

export const Prologue_Question: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clips = getChapterClipsV1('PROLOGUE');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isP1 = clipIndex === 0;
  const isP2 = clipIndex === 1;

  // P.1 cues
  const p1AliceBob = isP1 ? progressFromCueV1(localFrame, clips[0], 'alice_bob', 14) : 1;
  const p1Room = isP1 ? progressFromCueV1(localFrame, clips[0], 'room_402', 14) : 1;
  const p1SameMs = isP1 ? progressFromCueV1(localFrame, clips[0], 'same_ms', 16) : 1;
  const p1Twice = isP1 ? progressFromCueV1(localFrame, clips[0], 'sell_twice', 16) : 1;

  // P.2 cues
  const p2Source = isP2 ? progressFromCueV1(localFrame, clips[1], 'source_truth', 14) : 0;
  const p2Servers = isP2 ? progressFromCueV1(localFrame, clips[1], 'web_servers', 14) : 0;
  const p2Checkpoint = isP2 ? progressFromCueV1(localFrame, clips[1], 'single_checkpoint', 16) : 0;
  const p2OneWin = isP2 ? progressFromCueV1(localFrame, clips[1], 'one_win', 16) : 0;

  const enterScale = spring({ frame: frame + 6, fps, config: { damping: 18, stiffness: 130 } });
  const p1SamePkt = isP1 ? cuePacketProgressV1(localFrame, clips[0], 'same_ms', 16, 36) : undefined;
  const p1TwicePkt = isP1 ? cuePacketProgressV1(localFrame, clips[0], 'sell_twice', 16, 36) : undefined;
  const p2SrvPkt = isP2 ? cuePacketProgressV1(localFrame, clips[1], 'web_servers', 14, 36) : undefined;
  const p2CheckPkt = isP2 ? cuePacketProgressV1(localFrame, clips[1], 'single_checkpoint', 16, 36) : undefined;
  const p2WinPkt = isP2 ? cuePacketProgressV1(localFrame, clips[1], 'one_win', 16, 36) : undefined;

  // Cinematic shot-based camera framing for 360px/390px mobile readability (zero stage-edge clipping)
  const camScale = isP1
    ? interpolate(p1SameMs, [0, 1], [1.0, 1.05], { ...clamp01, easing: smoothEase })
    : interpolate(p2Checkpoint, [0, 1], [1.0, 1.06], { ...clamp01, easing: smoothEase });

  const camX = 0;

  const aliceBounds: Rect = { x: 60, y: 42, width: 240, height: 250 };
  const bobBounds: Rect = { x: 60, y: 312, width: 240, height: 250 };
  const appBounds: Rect = { x: 430, y: 145, width: 275, height: 290 };
  const srvABounds: Rect = { x: 510, y: 42, width: 245, height: 245 };
  const srvBBounds: Rect = { x: 510, y: 312, width: 245, height: 245 };
  const dbBounds: Rect = { x: 960, y: 155, width: 265, height: 270 };
  const roomBounds: Rect = { x: 1350, y: 155, width: 275, height: 270 };
  const p1Obstacles: Rect[] = [aliceBounds, bobBounds, appBounds, roomBounds];
  const p2Obstacles: Rect[] = [aliceBounds, bobBounds, srvABounds, srvBBounds, dbBounds, roomBounds];

  const aliceWon = isP2 && p2OneWin > 0.35;
  const doubleBooked = isP1 && p1Twice > 0.35;

  return (
    <SceneFrameV1
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      directCamera={{ scale: camScale, translateX: camX, translateY: 0 }}
      opticalStage={{ contentWidth: 1620, contentHeight: 530, targetFill: 0.96, maxScale: 1.18 }}
      takeaway={
        <SmartBadge
          text={isP2 ? 'CHECKING AVAILABILITY ≠ RESERVING SAFELY' : '2 GUESTS • 1 LAST ROOM (JUN 12–14)'}
          tone={isP2 ? 'pending' : 'cyan'}
          icon={isP2 ? 'clock' : undefined}
          fontSize={28}
        />
      }
    >
      {/* Kinetic Anchor for Same Millisecond (centered above Booking App merge, clear of Alice) */}
      {isP1 && p1SameMs > 0.25 && (
        <div style={{ position: 'absolute', left: 395, top: 2, zIndex: 25 }}>
          <SmartBadge text="SAME MILLISECOND" tone="pending" icon="clock" fontSize={26} opacity={p1SameMs} />
        </div>
      )}

      {/* Alice (Phone) */}
      <HumanCharacter25D
        id="alice"
        bounds={aliceBounds}
        label="Alice"
        shirtColor="#0EA5E9"
        hairColor="#78350F"
        device="phone"
        scale={enterScale}
        state={aliceWon ? 'success' : doubleBooked ? 'error' : p1SameMs > 0.2 || p1AliceBob > 0.2 ? 'active' : 'idle'}
        opacity={1}
        badge={
          aliceWon
            ? { text: 'BOOKED', tone: 'success', icon: 'check' }
            : { text: 'CLICK: BOOK', tone: 'cyan' }
        }
      />

      {/* Bob (Laptop) */}
      <HumanCharacter25D
        id="bob"
        bounds={bobBounds}
        label="Bob"
        shirtColor="#7C3AED"
        hairColor="#1E293B"
        device="laptop"
        scale={enterScale}
        state={aliceWon || doubleBooked ? 'error' : p1SameMs > 0.2 || p1AliceBob > 0.2 ? 'active' : 'idle'}
        opacity={1}
        badge={
          aliceWon
            ? { text: 'SOLD OUT', tone: 'danger', icon: 'cross' }
            : { text: 'CLICK: BOOK', tone: 'violet' }
        }
      />

      {/* P1: Hero Booking App (anchored from Frame 0) */}
      {isP1 && (
        <BookingApp25D
          id="p1-app"
          bounds={appBounds}
          label="Booking App"
          roomLabel="ROOM 402"
          statusText={doubleBooked ? '2× BOOKED!' : p1SameMs > 0.3 ? 'JUN 12–14' : '1 LEFT'}
          statusTone={doubleBooked ? 'danger' : p1SameMs > 0.3 ? 'pending' : 'cyan'}
          opacity={1}
          state={doubleBooked ? 'error' : p1SameMs > 0.2 ? 'active' : 'idle'}
        />
      )}

      {/* P2: Web Servers & Database Checkpoint */}
      {isP2 && (
        <>
          <ServerRack25D
            id="srv-a"
            bounds={srvABounds}
            label="Server A"
            accent={aliceWon ? TOKENS.success : TOKENS.request}
            opacity={p2Servers}
            state={aliceWon ? 'success' : 'active'}
          />
          <ServerRack25D
            id="srv-b"
            bounds={srvBBounds}
            label="Server B"
            accent={aliceWon ? TOKENS.danger : TOKENS.response}
            opacity={p2Servers}
            state={aliceWon ? 'error' : 'active'}
          />
          <DatabaseCylinder25D
            id="p2-db"
            bounds={dbBounds}
            label="Source of Truth"
            colorScheme={aliceWon ? 'emerald' : 'blue'}
            overlayIcon={aliceWon ? 'check' : p2Checkpoint > 0.3 ? 'lock' : 'none'}
            opacity={p2Source}
            state={aliceWon ? 'success' : p2Checkpoint > 0.3 ? 'active' : 'idle'}
            badge={
              aliceWon
                ? { text: '1 WINNER', tone: 'success', icon: 'check' }
                : p2Checkpoint > 0.3
                ? { text: 'CHECKPOINT', tone: 'cyan', icon: 'lock' }
                : undefined
            }
          />
        </>
      )}

      {/* Room 402 (anchored from Frame 0) */}
      <HotelRoom25D
        id="room-402"
        bounds={roomBounds}
        roomNumber="402"
        label="Room 402"
        opacity={1}
        state={doubleBooked ? 'error' : aliceWon ? 'success' : p1Room > 0.2 ? 'active' : 'idle'}
        badge={
          doubleBooked
            ? { text: '2× BOOKINGS?', tone: 'danger', icon: 'warn' }
            : aliceWon
            ? { text: 'ALICE ONLY', tone: 'success', icon: 'check' }
            : { text: '1 ROOM LEFT', tone: 'cyan' }
        }
      />

      {/* Connectors */}
      {isP1 && (
        <>
          <SmartConnector
            id="p1-a-app"
            from={getAnchorPort(aliceBounds, 'right')}
            to={getAnchorPort(appBounds, 'left')}
            route="straight"
            obstacles={p1Obstacles}
            revealProgress={p1SameMs}
            packetProgress={p1SamePkt}
            color={TOKENS.request}
          />
          <SmartConnector
            id="p1-b-app"
            from={getAnchorPort(bobBounds, 'right')}
            to={getAnchorPort(appBounds, 'left')}
            route="straight"
            obstacles={p1Obstacles}
            revealProgress={p1SameMs}
            packetProgress={p1SamePkt}
            color={TOKENS.response}
          />
          <SmartConnector
            id="p1-app-room"
            from={getAnchorPort(appBounds, 'right')}
            to={getAnchorPort(roomBounds, 'left')}
            obstacles={p1Obstacles}
            revealProgress={p1Twice}
            packetProgress={p1TwicePkt}
            color={doubleBooked ? TOKENS.danger : TOKENS.pending}
            label={doubleBooked ? 'CONFLICT!' : 'BOOK 402'}
            labelTone={doubleBooked ? 'danger' : 'pending'}
          />
        </>
      )}

      {isP2 && (
        <>
          <SmartConnector
            id="p2-a-srv"
            from={getAnchorPort(aliceBounds, 'right')}
            to={getAnchorPort(srvABounds, 'left')}
            obstacles={p2Obstacles}
            revealProgress={p2Servers}
            packetProgress={p2SrvPkt}
            color={TOKENS.request}
          />
          <SmartConnector
            id="p2-b-srv"
            from={getAnchorPort(bobBounds, 'right')}
            to={getAnchorPort(srvBBounds, 'left')}
            obstacles={p2Obstacles}
            revealProgress={p2Servers}
            packetProgress={p2SrvPkt}
            color={TOKENS.response}
          />
          <SmartConnector
            id="p2-sa-db"
            from={getAnchorPort(srvABounds, 'right')}
            to={getAnchorPort(dbBounds, 'left')}
            route="straight"
            obstacles={p2Obstacles}
            revealProgress={p2Checkpoint}
            packetProgress={p2CheckPkt}
            color={aliceWon ? TOKENS.success : TOKENS.request}
            label={aliceWon ? 'COMMITTED' : 'WRITE'}
            labelTone={aliceWon ? 'success' : 'cyan'}
            labelOffsetY={-42}
          />
          <SmartConnector
            id="p2-sb-db"
            from={getAnchorPort(srvBBounds, 'right')}
            to={getAnchorPort(dbBounds, 'left')}
            route="straight"
            obstacles={p2Obstacles}
            revealProgress={p2Checkpoint}
            packetProgress={p2CheckPkt}
            color={aliceWon ? TOKENS.danger : TOKENS.response}
            label={aliceWon ? 'BLOCKED' : 'WRITE'}
            labelTone={aliceWon ? 'danger' : 'violet'}
            labelOffsetY={42}
            showMismatchX={aliceWon}
          />
          <SmartConnector
            id="p2-db-room"
            from={getAnchorPort(dbBounds, 'right')}
            to={getAnchorPort(roomBounds, 'left')}
            obstacles={p2Obstacles}
            revealProgress={p2OneWin}
            packetProgress={p2WinPkt}
            color={TOKENS.success}
          />
        </>
      )}
    </SceneFrameV1>
  );
};
