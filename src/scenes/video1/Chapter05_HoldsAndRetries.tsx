import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrameV1 } from '../../components/video1/SceneFrameV1';
import {
  BookingApp25D,
  DatabaseCylinder25D,
  MetadataPanel,
  PaymentCardTerminal25D,
  RedisVault25D,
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

export const Chapter05_HoldsAndRetries: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClipsV1('CHAPTER 05');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;
  const isC3 = clipIndex === 2;
  const isC4 = clipIndex === 3;
  const isC5 = clipIndex === 4;

  const c1Short = isC1 ? progressFromCueV1(localFrame, clips[0], 'short_hold', 14) : 1;
  const c1Timer = isC1 ? progressFromCueV1(localFrame, clips[0], 'ten_minute', 14) : 1;

  const c2Lua = isC2 ? progressFromCueV1(localFrame, clips[1], 'lua_script', 14) : 0;
  const c3Outlive = isC3 ? progressFromCueV1(localFrame, clips[2], 'outlive_lease', 14) : 0;
  const c3FinalDb = isC3 ? progressFromCueV1(localFrame, clips[2], 'final_constraint', 14) : 0;

  const c4Key = isC4 ? progressFromCueV1(localFrame, clips[3], 'idempotency_key', 14) : 0;
  const c4Orig = isC4 ? progressFromCueV1(localFrame, clips[3], 'original_confirmation', 14) : 0;

  const c5Token34 = isC5 ? progressFromCueV1(localFrame, clips[4], 'token_34', 14) : 0;
  const c5StaleReveal = isC5 ? progressFromCueV1(localFrame, clips[4], 'token_33', 14) : 0;

  const pktShort = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'short_hold', 14, 36) : undefined;
  const pktFinalDb = isC3 ? cuePacketProgressV1(localFrame, clips[2], 'final_constraint', 14, 36) : undefined;
  const pktIdemp = isC4 ? cuePacketProgressV1(localFrame, clips[3], 'idempotency_key', 14, 36) : undefined;
  const pktToken34 = isC5 ? cuePacketProgressV1(localFrame, clips[4], 'token_34', 14, 36) : undefined;
  const ttlExpired = isC3 && c3Outlive > 0.3;
  const ttl = ttlExpired ? 0.05 : 0.82;

  // Unified Motion V4 multi-shot focal framing (bounded to prevent edge clipping)
  const camScale = isC1
    ? interpolate(c1Short, [0, 1], [1.05, 1.0], { ...clamp01, easing: smoothEase })
    : isC3
    ? interpolate(c3FinalDb, [0, 1], [1.0, 1.05], { ...clamp01, easing: smoothEase })
    : 1.0;

  const camX = 0;

  const appBounds: Rect = { x: 0, y: 0, width: 320, height: 360 };
  const redisBounds: Rect = { x: 580, y: 0, width: 320, height: 360 };
  const dbBounds: Rect = { x: 1160, y: 0, width: 320, height: 360 };
  const c1Obstacles: Rect[] = [appBounds, redisBounds, dbBounds];
  const c4AppBounds: Rect = { x: 0, y: 0, width: 290, height: 360 };
  const c4SrvBounds: Rect = { x: 600, y: 0, width: 290, height: 360 };
  const c4PayBounds: Rect = { x: 1200, y: 0, width: 290, height: 360 };
  const c4Obstacles: Rect[] = [c4AppBounds, c4SrvBounds, c4PayBounds];
  const c5ZombieBounds: Rect = { x: 80, y: 6, width: 340, height: 262 };
  const c5FreshBounds: Rect = { x: 80, y: 288, width: 340, height: 262 };
  const c5DbBounds: Rect = { x: 1000, y: 140, width: 295, height: 270 };
  const c5Obstacles: Rect[] = [c5ZombieBounds, c5FreshBounds, c5DbBounds];

  return (
    <SceneFrameV1
      chapterLabel="CHAPTER 05"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      directCamera={{ scale: camScale, translateX: camX, translateY: 0 }}
      opticalStage={
        isC5
          ? { contentWidth: 1660, contentHeight: 500, targetFill: 0.92, maxScale: 1.06 }
          : { contentWidth: 1490, contentHeight: 370, targetFill: 0.94, maxScale: 1.3 }
      }
      takeaway={
        <SmartBadge
          text={
            isC5
              ? 'FENCING TOKENS REJECT STALE ZOMBIE WRITES (33 < 34)'
              : isC4
              ? 'IDEMPOTENCY-KEY RETURNS CACHED CONFIRMATION ON RETRY'
              : isC3
              ? 'DATABASE CONSTRAINT RE-CHECKS AVAILABILITY AT COMMIT'
              : 'REDIS SET NX PX 600000 HOLDS CHECKOUT WITHOUT DB LOCK'
          }
          tone={isC5 ? 'violet' : isC4 ? 'cyan' : isC3 ? 'success' : 'pending'}
          icon={isC3 ? 'lock' : isC4 ? 'check' : 'clock'}
          fontSize={25}
        />
      }
    >
      {(isC1 || isC2 || isC3) && (
        <>
          <BookingApp25D
            id="c5-app"
            bounds={appBounds}
            label="Booking App"
            roomLabel="ROOM 402"
            statusText={c1Short > 0.5 ? 'TOKEN #8F2A' : '2–5 MIN'}
            statusTone={c1Short > 0.5 ? 'violet' : 'pending'}
            state="active"
            badge={
              isC3 && c3Outlive > 0.3
                ? { text: 'SLOW PAUSE', tone: 'pending', icon: 'clock' }
                : undefined
            }
          />
          <RedisVault25D
            id="c5-redis"
            bounds={redisBounds}
            label="Redis Hold"
            sublabel={isC2 ? 'Token + Lua' : undefined}
            activeHold={!ttlExpired}
            ttlProgress={ttl}
            ttlText={ttlExpired ? '00:00' : '10:00'}
            state={ttlExpired ? 'error' : (isC1 ? c1Short >= 0.85 : true) ? 'waiting' : 'idle'}
            badge={
              ttlExpired
                ? { text: 'TTL EXPIRED', tone: 'danger', icon: 'clock' }
                : c1Timer > 0.2
                ? { text: '10:00 TTL', tone: 'pending', icon: 'clock' }
                : undefined
            }
          />
          <DatabaseCylinder25D
            id="c5-db"
            bounds={dbBounds}
            label="Final DB Truth"
            colorScheme="emerald"
            overlayIcon={isC3 && c3FinalDb >= 0.95 ? 'check' : 'lock'}
            state={isC3 && c3FinalDb >= 0.95 ? 'success' : 'idle'}
            opacity={isC3 ? 1 : 0.72}
            badge={{ text: 'FINAL GUARDRAIL', tone: 'success', icon: 'lock' }}
          />
          <SmartConnector
            id="c5-app-redis"
            from={getAnchorPort(appBounds, 'right')}
            to={getAnchorPort(redisBounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={isC1 ? c1Short : 0}
            packetProgress={pktShort}
            color={TOKENS.request}
            label="SET NX PX"
            labelTone="cyan"
          />
          <SmartConnector
            id="c5-redis-db"
            from={getAnchorPort(redisBounds, 'right')}
            to={getAnchorPort(dbBounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={isC3 ? c3FinalDb : 0}
            packetProgress={pktFinalDb}
            color={TOKENS.success}
            label="FINAL CHECK"
            labelTone="success"
          />
          {isC2 && c2Lua > 0.2 && (
            <MetadataPanel x={210} y={372} width={1060} title="Atomic Lua Release" accent={TOKENS.pending} opacity={c2Lua}>
              <div style={{ fontFamily: TOKENS.fontMono, fontSize: 24, fontWeight: 700, color: TOKENS.textPrimary }}>
                if redis.call("GET", key) == token then return redis.call("DEL", key) end
              </div>
            </MetadataPanel>
          )}
        </>
      )}

      {isC4 && (
        <>
          <BookingApp25D
            id="c5-idemp-app"
            bounds={c4AppBounds}
            label="Checkout Retry"
            roomLabel="ROOM 402"
            statusText="RETRY ×2"
            statusTone="cyan"
            state="active"
            badge={{ text: 'CLICKED TWICE', tone: 'pending', icon: 'warn' }}
          />
          <ServerRack25D
            id="c5-idemp-srv"
            bounds={c4SrvBounds}
            label="Idempotency Cache"
            accent={TOKENS.request}
            state={c4Key >= 0.85 ? 'success' : 'idle'}
            badge={{ text: c4Orig >= 0.95 ? 'CACHED 200 OK' : 'KEY CHECK', tone: 'success', icon: 'check' }}
          />
          <PaymentCardTerminal25D
            id="c5-idemp-pay"
            bounds={c4PayBounds}
            label="Payment Gateway"
            state={c4Orig >= 0.85 ? 'success' : 'idle'}
            badge={{ text: 'CHARGED ONCE', tone: 'success', icon: 'check' }}
          />
          <SmartConnector
            id="c5-idemp-1"
            from={getAnchorPort(c4AppBounds, 'right')}
            to={getAnchorPort(c4SrvBounds, 'left')}
            obstacles={c4Obstacles}
            revealProgress={c4Key}
            packetProgress={pktIdemp}
            color={TOKENS.request}
            label="Idempotency-Key"
            labelTone="cyan"
          />
          <SmartConnector
            id="c5-idemp-2"
            from={getAnchorPort(c4SrvBounds, 'right')}
            to={getAnchorPort(c4PayBounds, 'left')}
            obstacles={c4Obstacles}
            revealProgress={c4Orig}
            color={TOKENS.success}
            dashed={true}
            label="NO RE-CHARGE"
            labelTone="success"
          />
        </>
      )}

      {isC5 && (
        <>
          <ServerRack25D
            id="c5-zombie"
            bounds={c5ZombieBounds}
            label="Stale Worker A"
            accent={TOKENS.danger}
            state={c5StaleReveal >= 0.2 ? 'error' : 'idle'}
            badge={{ text: 'TOKEN 33', tone: 'danger', icon: 'cross' }}
          />
          <ServerRack25D
            id="c5-fresh"
            bounds={c5FreshBounds}
            label="Active Worker B"
            accent={TOKENS.success}
            state={c5Token34 >= 0.2 ? 'success' : 'idle'}
            badge={{ text: 'TOKEN 34', tone: 'success', icon: 'check' }}
          />
          <DatabaseCylinder25D
            id="c5-fencing-db"
            bounds={c5DbBounds}
            label="Storage Engine"
            colorScheme="emerald"
            overlayIcon="lock"
            state={c5Token34 >= 0.85 ? 'success' : c5StaleReveal >= 0.85 ? 'active' : 'idle'}
            badge={{ text: 'MAX TOKEN: 34', tone: 'success', icon: 'lock' }}
          />
          <SmartConnector
            id="c5-fen-33"
            from={getAnchorPort(c5ZombieBounds, 'right')}
            to={getAnchorPort(c5DbBounds, 'left')}
            route="straight"
            obstacles={c5Obstacles}
            revealProgress={c5StaleReveal}
            packetProgress={pktToken34}
            color={TOKENS.danger}
            label="TOKEN 33 REJECTED"
            labelTone="danger"
            labelOffsetY={-42}
            showMismatchX={true}
          />
          <SmartConnector
            id="c5-fen-34"
            from={getAnchorPort(c5FreshBounds, 'right')}
            to={getAnchorPort(c5DbBounds, 'left')}
            route="straight"
            obstacles={c5Obstacles}
            revealProgress={c5Token34}
            packetProgress={pktToken34}
            color={TOKENS.success}
            label="TOKEN 34 COMMITTED"
            labelTone="success"
            labelOffsetY={42}
          />
          <div style={{ position: 'absolute', left: 1350, top: 245 }}>
            <KineticAnchor text="33 < 34" tone="emerald" fontSize={44} opacity={c5Token34} />
          </div>
        </>
      )}
    </SceneFrameV1>
  );
};
