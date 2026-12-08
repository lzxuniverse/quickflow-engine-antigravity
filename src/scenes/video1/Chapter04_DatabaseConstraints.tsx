import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrameV1 } from '../../components/video1/SceneFrameV1';
import {
  DatabaseCylinder25D,
  HotelBuilding25D,
  HotelRoom25D,
  MetadataPanel,
  Padlock25D,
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

export const Chapter04_DatabaseConstraints: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClipsV1('CHAPTER 04');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapterV1(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;
  const isC3 = clipIndex === 2;
  const isC4 = clipIndex === 3;

  const c1Forgets = isC1 ? progressFromCueV1(localFrame, clips[0], 'forgets_lock', 12) : 1;
  const c1Guardrail = isC1 ? progressFromCueV1(localFrame, clips[0], 'guardrail', 14) : 1;
  const c1Refuses = isC1 ? progressFromCueV1(localFrame, clips[0], 'engine_refuses', 14) : 1;

  const c2Unique = isC2 ? progressFromCueV1(localFrame, clips[1], 'unique_trap', 12) : 0;
  const c2DoubleNight = isC2 ? progressFromCueV1(localFrame, clips[1], 'double_night', 14) : 0;

  const c3Excl = isC3 ? progressFromCueV1(localFrame, clips[2], 'exclusion', 14) : 0;
  const c3Blocks = isC3 ? progressFromCueV1(localFrame, clips[2], 'blocks_insert', 14) : 0;

  const c4Ten = isC4 ? progressFromCueV1(localFrame, clips[3], 'ten_rooms', 12) : 0;
  const c4Check = isC4 ? progressFromCueV1(localFrame, clips[3], 'check_constraint', 14) : 0;

  const pktForgets = isC1 ? cuePacketProgressV1(localFrame, clips[0], 'forgets_lock', 12, 32) : undefined;
  const pktTen = isC4 ? cuePacketProgressV1(localFrame, clips[3], 'ten_rooms', 12, 32) : undefined;

  const camScale = isC3
    ? interpolate(c3Excl, [0, 1], [1.0, 1.06], { ...clamp01, easing: smoothEase })
    : isC2
    ? interpolate(c2DoubleNight, [0, 1], [1.0, 1.05], { ...clamp01, easing: smoothEase })
    : 1.0;

  const srvBounds: Rect = { x: 40, y: 95, width: 275, height: 295 };
  const shieldBounds: Rect = { x: 495, y: 95, width: 265, height: 295 };
  const dbBounds: Rect = { x: 940, y: 95, width: 280, height: 295 };
  const roomBounds: Rect = { x: 1380, y: 95, width: 270, height: 295 };
  const c1Obstacles: Rect[] = [srvBounds, shieldBounds, dbBounds, roomBounds];
  const hotelBounds: Rect = { x: 90, y: 95, width: 310, height: 300 };
  const poolDbBounds: Rect = { x: 640, y: 95, width: 300, height: 300 };

  return (
    <SceneFrameV1
      chapterLabel="CHAPTER 04"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      directCamera={{ scale: camScale, translateX: 0, translateY: 0 }}
      opticalStage={{ contentWidth: 1680, contentHeight: 490, targetFill: 0.92, maxScale: 1.06 }}
      takeaway={
        <SmartBadge
          text={
            isC4
              ? 'COUNTED POOL: CHECK (AVAILABLE >= 0) + ATOMIC DECREMENT'
              : isC3
              ? 'EXCLUDE USING GIST (ROOM WITH =, DURING WITH &&)'
              : isC2
              ? 'UNIQUE(ROOM, CHECK_IN) MISSES OVERLAPPING STAYS'
              : 'STORAGE ENGINE ENFORCES RULES ACROSS EVERY SERVICE'
          }
          tone={isC4 ? 'success' : isC3 ? 'cyan' : isC2 ? 'danger' : 'pending'}
          icon={isC4 ? 'check' : isC2 ? 'warn' : 'lock'}
          fontSize={28}
        />
      }
    >
      {isC1 && (
        <>
          <ServerRack25D
            id="c4-srv"
            bounds={srvBounds}
            label="Buggy Service"
            sublabel="Forgot Lock"
            accent={TOKENS.pending}
            state={c1Forgets > 0.2 ? 'waiting' : 'idle'}
            badge={{ text: 'NO APP LOCK', tone: 'pending', icon: 'warn' }}
          />
          <Padlock25D
            id="c4-guard"
            bounds={shieldBounds}
            label="DB Guardrail"
            locked={true}
            state={c1Refuses > 0.3 ? 'error' : c1Forgets >= 0.85 || c1Guardrail > 0.2 ? 'locked' : 'idle'}
          />
          <DatabaseCylinder25D
            id="c4-db"
            bounds={dbBounds}
            label="Bookings DB"
            colorScheme={c1Refuses > 0.3 ? 'coral' : 'blue'}
            overlayIcon={c1Refuses > 0.3 ? 'cross' : 'lock'}
            state={c1Refuses > 0.3 ? 'error' : c1Guardrail >= 0.85 ? 'active' : 'idle'}
            badge={c1Refuses > 0.3 ? { text: 'WRITE REFUSED', tone: 'danger', icon: 'cross' } : undefined}
          />
          <HotelRoom25D
            id="c4-room"
            bounds={roomBounds}
            roomNumber="402"
            label="Room 402"
            state={c1Refuses > 0.3 ? 'success' : 'idle'}
            badge={c1Refuses > 0.3 ? { text: 'PROTECTED', tone: 'success', icon: 'lock' } : { text: '1 ROOM', tone: 'neutral' }}
          />
          <SmartConnector
            id="c4-srv-guard"
            from={getAnchorPort(srvBounds, 'right')}
            to={getAnchorPort(shieldBounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={c1Forgets}
            packetProgress={pktForgets}
            color={c1Refuses > 0.3 ? TOKENS.danger : TOKENS.pending}
            label={c1Refuses > 0.3 ? 'REJECTED' : 'INSERT'}
            labelTone={c1Refuses > 0.3 ? 'danger' : 'pending'}
          />
          <SmartConnector
            id="c4-guard-db"
            from={getAnchorPort(shieldBounds, 'right')}
            to={getAnchorPort(dbBounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={c1Guardrail}
            color={c1Refuses > 0.3 ? TOKENS.danger : TOKENS.pending}
          />
          <SmartConnector
            id="c4-db-room"
            from={getAnchorPort(dbBounds, 'right')}
            to={getAnchorPort(roomBounds, 'left')}
            obstacles={c1Obstacles}
            revealProgress={c1Refuses}
            color={TOKENS.success}
          />
        </>
      )}

      {(isC2 || isC3) && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 40,
              top: 20,
              width: 1600,
              backgroundColor: '#131C30',
              border: `2.5px solid ${isC3 ? TOKENS.success : TOKENS.danger}`,
              borderRadius: 24,
              padding: '32px 44px',
              boxSizing: 'border-box',
              boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <div style={{ fontFamily: TOKENS.fontDisplay, fontSize: 36, fontWeight: 900, color: TOKENS.textWhite }}>
                ROOM 402
              </div>
              <SmartBadge
                text={isC3 ? 'EXCLUDE USING GIST' : 'UNIQUE(ROOM, CHECK_IN)'}
                tone={isC3 ? 'success' : 'danger'}
                icon={isC3 ? 'lock' : 'warn'}
                fontSize={28}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 32px 14px 230px', color: TOKENS.textPrimary, fontSize: 38, fontWeight: 900 }}>
              <span>JUN 12</span>
              <span>JUN 13</span>
              <span>JUN 14</span>
              <span>JUN 15</span>
            </div>

            {/* Alice stay */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
              <div style={{ width: 230, fontSize: 38, fontWeight: 900, color: TOKENS.request }}>Alice</div>
              <div style={{ flex: 1, height: 74, backgroundColor: '#0E1729', borderRadius: 14, position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: '2%',
                    width: '94%',
                    top: 6,
                    bottom: 6,
                    borderRadius: 10,
                    backgroundColor: '#0EA5E9',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: 26,
                    fontSize: 38,
                    fontWeight: 900,
                    color: '#082F49',
                  }}
                >
                  JUN 12 → JUN 15
                </div>
              </div>
            </div>

            {/* Bob stay */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: 230, fontSize: 38, fontWeight: 900, color: TOKENS.response }}>Bob</div>
              <div style={{ flex: 1, height: 74, backgroundColor: '#0E1729', borderRadius: 14, position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: '34%',
                    width: '34%',
                    top: 6,
                    bottom: 6,
                    borderRadius: 10,
                    backgroundColor: isC3 ? TOKENS.danger : '#A855F7',
                    border: isC2 && c2DoubleNight > 0.3 ? '3px solid #EF4444' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 38,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  {isC3 && c3Blocks > 0.3 ? 'BLOCKED' : 'JUN 13 → 14'}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SmartBadge
                text={isC3 ? 'OVERLAP BLOCKED' : 'MISSED OVERLAP!'}
                tone="danger"
                icon={isC3 ? 'cross' : 'warn'}
                fontSize={28}
              />
              {isC2 && c2Unique > 0.2 && (
                <KineticAnchor text="DIFFERENT CHECK-IN DATES" tone="amber" fontSize={36} />
              )}
              {isC3 && c3Excl > 0.2 && (
                <KineticAnchor text="GIST RANGE OVERLAP CHECK" tone="emerald" fontSize={36} />
              )}
            </div>
          </div>
        </>
      )}

      {isC4 && (
        <>
          <HotelBuilding25D
            id="c4-hotel"
            bounds={hotelBounds}
            label="10 Standard Rooms"
            sublabel="Counted Pool"
            state="active"
            badge={{ text: 'POOL: 10', tone: 'cyan' }}
          />
          <DatabaseCylinder25D
            id="c4-pool-db"
            bounds={poolDbBounds}
            label="Inventory Counter"
            colorScheme="emerald"
            overlayIcon="check"
            state={c4Ten >= 0.85 ? 'success' : 'idle'}
            badge={{ text: 'AVAILABLE >= 0', tone: 'success', icon: 'check' }}
          />
          <MetadataPanel x={1060} y={175} width={540} title="Atomic Counter" accent={TOKENS.success} opacity={Math.max(0.45, c4Check)}>
            <div style={{ fontFamily: TOKENS.fontMono, fontSize: 24, fontWeight: 700, color: TOKENS.textPrimary, lineHeight: 1.4 }}>
              UPDATE inventory SET available = available - 1 WHERE available &gt; 0
            </div>
          </MetadataPanel>
          <SmartConnector
            id="c4-pool-link"
            from={getAnchorPort(hotelBounds, 'right')}
            to={getAnchorPort(poolDbBounds, 'left')}
            obstacles={[hotelBounds, poolDbBounds]}
            revealProgress={c4Ten}
            packetProgress={pktTen}
            color={TOKENS.success}
            label="10 → 9"
            labelTone="success"
          />
        </>
      )}
    </SceneFrameV1>
  );
};
