import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrameV1 } from '../../components/video1/SceneFrameV1';
import {
  BookingApp25D,
  DatabaseCylinder25D,
  HotelRoom25D,
  Padlock25D,
  PaymentCardTerminal25D,
  RedisVault25D,
  ServerRack25D,
} from '../../components/engine2/Objects25D';
import { SmartConnector } from '../../components/engine2/SmartConnector';
import { SmartBadge } from '../../components/engine2/SmartBadge';
import { DisplayHeadline } from '../../components/engine2/DisplayTypography';
import { getAnchorPort, Rect } from '../../components/engine2/types';
import {
  cuePacketProgressV1,
  getChapterClipsV1,
  progressFromCueV1,
  resolveActiveClipInChapterV1,
} from '../../timing/resolveCuesV1';

const clamp01 = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const smoothEase = Easing.bezier(0.4, 0, 0.2, 1);

export const Chapter06_Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClipsV1('CHAPTER 06');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;
  const isC3 = clipIndex === 2;
  const isC4 = clipIndex === 3;

  const c1L1 = isC1 ? progressFromCueV1(localFrame, clips[0], 'layer_one', 14) : 1;
  const c1L2 = isC1 ? progressFromCueV1(localFrame, clips[0], 'layer_two', 14) : 1;
  const c1L3 = isC1 ? progressFromCueV1(localFrame, clips[0], 'layer_three', 14) : 1;

  const c2Pess = isC2 ? progressFromCueV1(localFrame, clips[1], 'pessimistic_hot', 14) : 0;
  const c2Opt = isC2 ? progressFromCueV1(localFrame, clips[1], 'optimistic_reads', 14) : 0;
  const c2Net = isC2 ? progressFromCueV1(localFrame, clips[1], 'safety_net', 14) : 0;

  const c3Countdown = isC3 ? progressFromCueV1(localFrame, clips[2], 'live_countdown', 14) : 0;
  const c3Before = isC3 ? progressFromCueV1(localFrame, clips[2], 'before_payment', 14) : 0;

  const c4Atomic = isC4 ? progressFromCueV1(localFrame, clips[3], 'atomic_truth', 14) : 0;

  const pktL1 = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'layer_one', 14, 36) : undefined;
  const pktL2 = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'layer_two', 14, 36) : undefined;
  const pktL3 = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'layer_three', 14, 36) : undefined;
  const pktUx1 = isC3 ? cuePacketProgressV1(localFrame, clips[2], 'live_countdown', 14, 36) : undefined;
  const pktUx2 = isC3 ? cuePacketProgressV1(localFrame, clips[2], 'before_payment', 14, 36) : undefined;
  const camScale = isC4
    ? interpolate(c4Atomic, [0, 1], [1.0, 1.06], { ...clamp01, easing: smoothEase })
    : 1.0;

  const l1Bounds: Rect = { x: 0, y: 15, width: 320, height: 350 };
  const l2Bounds: Rect = { x: 440, y: 15, width: 320, height: 350 };
  const l3Bounds: Rect = { x: 880, y: 15, width: 320, height: 350 };
  const roomBounds: Rect = { x: 1320, y: 15, width: 320, height: 350 };
  const c1Obstacles: Rect[] = [l1Bounds, l2Bounds, l3Bounds, roomBounds];
  const uxAppBounds: Rect = { x: 0, y: 15, width: 315, height: 360 };
  const uxPayBounds: Rect = { x: 585, y: 15, width: 315, height: 360 };
  const uxDbBounds: Rect = { x: 1170, y: 15, width: 315, height: 360 };
  const c3Obstacles: Rect[] = [uxAppBounds, uxPayBounds, uxDbBounds];

  return (
    <SceneFrameV1
      chapterLabel="CHAPTER 06"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      directCamera={{ scale: camScale, translateX: 0, translateY: 0 }}
      opticalStage={
        isC4
          ? { contentWidth: 1700, contentHeight: 490, targetFill: 0.92, maxScale: 1.06 }
          : isC1
          ? { contentWidth: 1640, contentHeight: 380, targetFill: 0.94, maxScale: 1.15 }
          : { contentWidth: 1520, contentHeight: 390, targetFill: 0.94, maxScale: 1.24 }
      }
      takeaway={
        <SmartBadge
          text={isC4 ? 'APP SPEED ≠ WINNER • ONE ATOMIC SOURCE OF TRUTH' : '3-LAYER DEFENSE AGAINST DOUBLE BOOKINGS'}
          tone="success"
          icon="lock"
          fontSize={25}
        />
      }
    >
      {isC1 && (
        <>
          <ServerRack25D
            id="c6-l1"
            bounds={l1Bounds}
            label="1. Idempotency"
            accent={TOKENS.request}
            state={c1L1 >= 0.2 ? 'active' : 'idle'}
            badge={{ text: 'NO DUPLICATES', tone: 'cyan', icon: 'check' }}
          />
          <RedisVault25D
            id="c6-l2"
            bounds={l2Bounds}
            label="2. Checkout Hold"
            activeHold={true}
            ttlProgress={0.78}
            ttlText="10:00"
            state={c1L2 >= 0.95 ? 'waiting' : 'idle'}
            badge={{ text: 'TEMP LEASE', tone: 'pending', icon: 'clock' }}
          />
          <DatabaseCylinder25D
            id="c6-l3"
            bounds={l3Bounds}
            label="3. DB Guardrail"
            colorScheme="emerald"
            overlayIcon="lock"
            state={c1L3 >= 0.95 ? 'success' : 'idle'}
            badge={{ text: 'ATOMIC TRUTH', tone: 'success', icon: 'lock' }}
          />
          <HotelRoom25D
            id="c6-room"
            bounds={roomBounds}
            roomNumber="402"
            label="Room 402"
            state={c1L3 >= 0.95 ? 'success' : 'idle'}
            badge={{ text: '1 WINNER ONLY', tone: 'success', icon: 'check' }}
          />
          <SmartConnector
            id="c6-1-2"
            from={getAnchorPort(l1Bounds, 'right')}
            to={getAnchorPort(l2Bounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={isC1 ? c1L1 : 0}
            packetProgress={pktL1}
            color={TOKENS.request}
          />
          <SmartConnector
            id="c6-2-3"
            from={getAnchorPort(l2Bounds, 'right')}
            to={getAnchorPort(l3Bounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={isC1 ? c1L2 : 0}
            packetProgress={pktL2}
            color={TOKENS.pending}
          />
          <SmartConnector
            id="c6-3-room"
            from={getAnchorPort(l3Bounds, 'right')}
            to={getAnchorPort(roomBounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={isC1 ? c1L3 : 0}
            packetProgress={pktL3}
            color={TOKENS.success}
          />
        </>
      )}

      {isC2 && (
        <>
          <Padlock25D
            id="c6-choose-pess"
            bounds={{ x: 20, y: 20, width: 440, height: 360 }}
            label="Pessimistic"
            sublabel="Hot scarce rooms"
            locked={true}
            state={c2Pess > 0.3 ? 'waiting' : 'idle'}
            opacity={Math.max(0.55, c2Pess)}
            badge={{ text: 'SERIALIZE WRITES', tone: 'pending', icon: 'lock' }}
          />
          <ServerRack25D
            id="c6-choose-opt"
            bounds={{ x: 540, y: 20, width: 440, height: 360 }}
            label="Optimistic"
            sublabel="Read-heavy catalogs"
            accent={TOKENS.request}
            state={c2Opt > 0.3 ? 'active' : 'idle'}
            opacity={Math.max(0.55, c2Opt)}
            badge={{ text: 'VERSION CHECK', tone: 'cyan', icon: 'check' }}
          />
          <DatabaseCylinder25D
            id="c6-choose-db"
            bounds={{ x: 1060, y: 20, width: 440, height: 360 }}
            label="DB Constraints"
            sublabel="Final safety net"
            colorScheme="emerald"
            overlayIcon="lock"
            state={c2Net > 0.3 ? 'success' : 'idle'}
            opacity={Math.max(0.55, c2Net)}
            badge={{ text: 'ALWAYS REQUIRED', tone: 'success', icon: 'lock' }}
          />
        </>
      )}

      {isC3 && (
        <>
          <BookingApp25D
            id="c6-ux-app"
            bounds={uxAppBounds}
            label="Checkout UI"
            roomLabel="ROOM 402"
            statusText={c3Countdown > 0.3 ? '09:42 LEFT' : 'HELD'}
            statusTone="pending"
            state="active"
            badge={{ text: 'LIVE TIMER', tone: 'pending', icon: 'clock' }}
          />
          <PaymentCardTerminal25D
            id="c6-ux-pay"
            bounds={uxPayBounds}
            label="Payment Gate"
            state={c3Before >= 0.85 ? 'success' : c3Countdown >= 0.85 ? 'waiting' : 'idle'}
            badge={{ text: 'VERIFY FIRST', tone: 'cyan', icon: 'lock' }}
          />
          <DatabaseCylinder25D
            id="c6-ux-db"
            bounds={uxDbBounds}
            label="Bookings DB"
            colorScheme="emerald"
            overlayIcon="check"
            state={c3Before >= 0.85 ? 'success' : 'idle'}
            badge={{ text: 'CONFIRMED', tone: 'success', icon: 'check' }}
          />
          <SmartConnector
            id="c6-ux-1"
            from={getAnchorPort(uxAppBounds, 'right')}
            to={getAnchorPort(uxPayBounds, 'left')}
            obstacles={c3Obstacles}
            revealProgress={c3Countdown}
            packetProgress={pktUx1}
            color={TOKENS.pending}
            label="HOLD ACTIVE"
            labelTone="pending"
          />
          <SmartConnector
            id="c6-ux-2"
            from={getAnchorPort(uxPayBounds, 'right')}
            to={getAnchorPort(uxDbBounds, 'left')}
            obstacles={c3Obstacles}
            revealProgress={c3Before}
            packetProgress={pktUx2}
            color={TOKENS.success}
            label="ATOMIC CHECK"
            labelTone="success"
          />
        </>
      )}

      {isC4 && (
        <div
          style={{
            position: 'absolute',
            left: 160,
            top: 90,
            width: 1380,
            padding: '54px 64px',
            borderRadius: 28,
            backgroundColor: '#131C30',
            border: `2.5px solid ${TOKENS.success}`,
            boxShadow: '0 20px 56px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <DisplayHeadline
            primary="ONE ATOMIC SOURCE OF TRUTH"
            secondary="NOT WHO CLICKED FIRST"
            size={60}
            secondarySize={36}
          />
          <div style={{ display: 'flex', gap: 22 }}>
            <SmartBadge text="LOCKS / VERSIONS" tone="cyan" icon="lock" fontSize={26} />
            <SmartBadge text="EXCLUSION CONSTRAINTS" tone="success" icon="check" fontSize={26} />
            <SmartBadge text="IDEMPOTENT HOLDS" tone="violet" icon="clock" fontSize={26} />
          </div>
        </div>
      )}
    </SceneFrameV1>
  );
};
