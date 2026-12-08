import React from 'react';
import { Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { useQuickFlowFonts } from '../../brand/fonts';
import { ChapterEyebrow, DisplayHeadline } from '../../components/engine2/DisplayTypography';
import { BENCHMARK_V2_MANIFEST } from '../../data/benchmarkManifest';

const CUE = Object.fromEntries(BENCHMARK_V2_MANIFEST.cues.map((c) => [c.id, c.atFrame])) as Record<
  (typeof BENCHMARK_V2_MANIFEST.cues)[number]['id'],
  number
>;

const clamp01 = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

function cueProgress(frame: number, startFrame: number, durationFrames = 16): number {
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    ...clamp01,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
}

export const UnifiedMotionV2: React.FC = () => {
  useQuickFlowFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Audio lead-in
  const audioStartFrame = Math.round(BENCHMARK_V2_MANIFEST.leadInSec * fps);

  // Beat timings derived strictly from measured WordBoundary cues
  const enterApp = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  const enterActors = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 120 } });

  // Beat 2: Long DB transaction problem (f=169..390)
  const longTxnLine = cueProgress(frame, CUE.long_db_txn, 22);
  const stallActive = cueProgress(frame, CUE.stall_guests, 16);
  const problemFadeOut = interpolate(frame, [CUE.hold_token - 10, CUE.hold_token + 14], [1, 0], clamp01);
  const problemOpacity = longTxnLine * problemFadeOut;

  // Beat 3-5: Hold token creation -> App->Redis connector -> Token transfer -> Redis 10:00 TTL
  const tokenCreated = cueProgress(frame, CUE.hold_token, 14);
  const redisLinkReveal = cueProgress(frame, CUE.hold_token + 8, 16);
  const tokenTravel = cueProgress(frame, CUE.sends_redis, 28);
  const tokenArrived = frame >= CUE.sends_redis + 26;
  const ttlActive = cueProgress(frame, CUE.ten_minute, 18);

  // Beat 6: Payment succeeds -> Short DB transaction commit
  const paidProgress = cueProgress(frame, CUE.payment_succeeds, 14);
  const commitLinkReveal = cueProgress(frame, CUE.short_db_txn - 8, 14);
  const commitTravel = cueProgress(frame, CUE.short_db_txn, 24);
  const dbCommitted = frame >= CUE.short_db_txn + 22;
  const commitFlash = dbCommitted
    ? interpolate(frame, [CUE.short_db_txn + 22, CUE.short_db_txn + 42], [1, 0], clamp01)
    : 0;

  // Beat 7: Final mental model
  const mentalModelIn = cueProgress(frame, CUE.mental_model, 18);

  // Mutual-exclusion DB state
  const isDbLockedProblem = frame >= CUE.long_db_txn + 14 && frame < CUE.hold_token;
  const dbMode: 'locked' | 'committed' | 'free' = isDbLockedProblem
    ? 'locked'
    : dbCommitted
    ? 'committed'
    : 'free';

  // Bounded FocusCamera (smooth push on active focus, settles to 1.0 for wide beats)
  const camScale =
    frame < CUE.long_db_txn
      ? interpolate(frame, [0, CUE.booking_context, CUE.long_db_txn - 12, CUE.long_db_txn], [1.0, 1.05, 1.05, 1.0], clamp01)
      : frame >= CUE.hold_token && frame < CUE.payment_succeeds
      ? interpolate(frame, [CUE.hold_token, CUE.ten_minute, CUE.payment_succeeds - 10, CUE.payment_succeeds], [1.0, 1.05, 1.05, 1.0], clamp01)
      : frame >= CUE.short_db_txn && frame < CUE.mental_model
      ? interpolate(frame, [CUE.short_db_txn, CUE.short_db_txn + 18, CUE.mental_model - 10, CUE.mental_model], [1.0, 1.05, 1.05, 1.0], clamp01)
      : 1.0;

  const camX =
    frame < CUE.long_db_txn
      ? interpolate(frame, [0, CUE.booking_context, CUE.long_db_txn - 12, CUE.long_db_txn], [0, 55, 55, 0], clamp01)
      : frame >= CUE.short_db_txn && frame < CUE.mental_model
      ? interpolate(frame, [CUE.short_db_txn, CUE.short_db_txn + 18, CUE.mental_model - 10, CUE.mental_model], [0, -55, -55, 0], clamp01)
      : 0;

  // Chronometer sweep (starts at 100%, ticks smoothly down during hold)
  const ttlSweep = tokenArrived
    ? interpolate(frame, [CUE.ten_minute, BENCHMARK_V2_MANIFEST.durationFrames], [0.92, 0.72], clamp01)
    : 0;
  const ringR = 104;
  const ringCirc = 2 * Math.PI * ringR;

  // Connector geometry — attached strictly to visible object boundaries
  // App: x=130..390, y=185..485 | Redis: x=704..1024, y=180..450 | DB: x=1338..1598, y=185..475
  const appRight = { x: 390, y: 315 };
  const redisLeft = { x: 704, y: 315 };
  const redisRight = { x: 1024, y: 315 };
  const dbLeft = { x: 1338, y: 315 };

  // App -> Redis token position
  const tokenX = interpolate(tokenTravel, [0, 1], [appRight.x + 12, redisLeft.x - 12]);
  // Redis -> DB commit pulse position
  const commitX = interpolate(commitTravel, [0, 1], [redisRight.x + 12, dbLeft.x - 12]);

  // Queued guest dots during Beat 2 stall
  const stallPulse = 0.55 + 0.45 * Math.sin((frame % 24) / 24 * Math.PI * 2);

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

      {/* Atmospheric Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 78% 68% at 50% 48%, rgba(34, 211, 238, 0.05) 0%, rgba(117, 99, 255, 0.04) 45%, rgba(11, 17, 32, 0.45) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Screen-Space Header: x: 96..1824, y: 44..152 */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 44,
          width: 1728,
          height: 108,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <ChapterEyebrow label="CHAPTER 05" />
        <DisplayHeadline primary="SHORT-LIVED CHECKOUT HOLDS" size={58} style={{ marginTop: 6 }} />
      </div>

      {/* Main Stage (Camera-Transformed): x: 96..1824, y: 168..868 (1728 x 700) */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 168,
          width: 1728,
          height: 700,
          transform: `translate(${camX}px, 0px) scale(${camScale})`,
          transformOrigin: 'center center',
        }}
      >
        <svg
          width="1728"
          height="700"
          viewBox="0 0 1728 700"
          style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="v2-app-screen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#172A4A" />
              <stop offset="100%" stopColor="#0E192E" />
            </linearGradient>
            <linearGradient id="v2-amber-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="v2-amber-left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient id="v2-amber-right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="v2-db-emerald" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="48%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
            <linearGradient id="v2-db-red" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="48%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
            <filter id="v2-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. LEFT OBJECT: BOOKING APP (x: 130..390, y: 185..485) */}
          <g
            transform={`translate(260, 335) scale(${enterApp}) translate(-260, -335)`}
            opacity={enterApp}
          >
            {/* Cast Ground Shadow */}
            <ellipse cx="265" cy="492" rx="125" ry="22" fill="#070C17" opacity={0.65} />
            {/* Dimensional Chassis Side Extrusion */}
            <rect x="130" y="185" width="260" height="300" rx="28" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            {/* Front Bezel */}
            <rect x="140" y="185" width="250" height="292" rx="26" fill="#0F172A" stroke={TOKENS.request} strokeWidth="3" />
            {/* Screen */}
            <rect x="156" y="205" width="218" height="252" rx="18" fill="url(#v2-app-screen)" />
            {/* Top Speaker Notch */}
            <rect x="235" y="216" width="60" height="8" rx="4" fill="#334155" />
            {/* Room 402 Banner */}
            <rect x="174" y="242" width="182" height="54" rx="10" fill="#132D46" stroke="#22D3EE" strokeWidth="2" />
            <text
              x="265"
              y="278"
              textAnchor="middle"
              fill="#C4F5FF"
              fontFamily={TOKENS.fontDisplay}
              fontSize="28"
              fontWeight="900"
            >
              ROOM 402
            </text>
            {/* Checkout Progress / Paid Indicator */}
            <rect
              x="174"
              y="314"
              width="182"
              height="48"
              rx="10"
              fill={paidProgress > 0.5 ? '#064E3B' : '#2B1F11'}
              stroke={paidProgress > 0.5 ? TOKENS.success : TOKENS.pending}
              strokeWidth="2"
            />
            <text
              x="265"
              y="347"
              textAnchor="middle"
              fill={paidProgress > 0.5 ? '#6EE7B7' : '#FDE68A'}
              fontFamily={TOKENS.fontDisplay}
              fontSize="26"
              fontWeight="900"
            >
              {paidProgress > 0.5 ? 'PAID ✓' : '2–5 MIN'}
            </text>
            {/* Token Badge inside App when created */}
            {tokenCreated > 0.05 && (
              <g opacity={tokenCreated}>
                <rect x="174" y="380" width="182" height="52" rx="10" fill="#1E1B4B" stroke="#7563FF" strokeWidth="2" />
                <text
                  x="265"
                  y="415"
                  textAnchor="middle"
                  fill="#DDD6FE"
                  fontFamily={TOKENS.fontMono}
                  fontSize="24"
                  fontWeight="700"
                >
                  #8F2A
                </text>
              </g>
            )}
          </g>

          {/* 2. CENTER HERO: REDIS MEMORY VAULT + 10:00 TTL CHRONOMETER (x: 704..1024, y: 170..465) */}
          <g
            transform={`translate(864, 320) scale(${enterActors}) translate(-864, -320)`}
            opacity={isDbLockedProblem ? 0.45 : enterActors}
          >
            {/* Cast Shadow */}
            <ellipse cx="864" cy="472" rx="155" ry="26" fill="#070C17" opacity={0.65} />

            {/* Active Amber Halo */}
            {tokenArrived && (
              <ellipse cx="864" cy="310" rx="190" ry="135" fill="#F59E0B" opacity={0.16} filter="url(#v2-glow)" />
            )}

            {/* 3 Stacked Isometric Memory Blades (Width 320px: x=704..1024) */}
            {[0, 1, 2].map((idx) => {
              const yOff = 390 - idx * 52;
              const isLit = tokenArrived;
              return (
                <g key={idx} transform={`translate(864, ${yOff})`}>
                  <polygon
                    points="-160,0 0,60 0,92 -160,32"
                    fill={isLit ? 'url(#v2-amber-left)' : '#1E293B'}
                    stroke={isLit ? '#FBBF24' : '#475569'}
                    strokeWidth="2"
                  />
                  <polygon
                    points="0,60 160,0 160,32 0,92"
                    fill={isLit ? 'url(#v2-amber-right)' : '#0F172A'}
                    stroke={isLit ? '#D97706' : '#334155'}
                    strokeWidth="2"
                  />
                  <polygon
                    points="0,-60 160,0 0,60 -160,0"
                    fill={isLit ? 'url(#v2-amber-top)' : '#334155'}
                    stroke={isLit ? '#FEF3C7' : '#64748B'}
                    strokeWidth="2.2"
                  />
                  {/* Slot LEDs */}
                  <polygon
                    points="-126,22 -84,38 -84,46 -126,30"
                    fill={isLit ? '#22D3EE' : '#475569'}
                  />
                  <polygon
                    points="-70,44 -28,60 -28,68 -70,52"
                    fill={isLit ? '#FEF3C7' : '#475569'}
                  />
                </g>
              );
            })}

            {/* 60-Tick Orbital 10:00 TTL Chronometer Crown (centered at 864, 175) */}
            {ttlActive > 0.05 && (
              <g transform="translate(864, 165)" opacity={ttlActive}>
                <circle cx="0" cy="0" r={ringR} fill="#121A2B" fillOpacity={0.9} stroke="#334155" strokeWidth="14" />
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
                  fontSize="54"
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

          {/* 3. RIGHT OBJECT: PRIMARY DATABASE (x: 1338..1598, y: 185..475) */}
          <g
            transform={`translate(1468, 330) scale(${enterActors}) translate(-1468, -330)`}
            opacity={enterActors}
          >
            {/* Cast Shadow */}
            <ellipse cx="1468" cy="488" rx="135" ry="24" fill="#070C17" opacity={0.65} />

            {/* Commit Flash Halo */}
            {commitFlash > 0.02 && (
              <ellipse cx="1468" cy="330" rx="175" ry="155" fill="#10B981" opacity={0.35 * commitFlash} filter="url(#v2-glow)" />
            )}

            {/* Cylinder Body (x=1338..1598 => rx=130) */}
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
              fill={dbMode === 'locked' ? 'url(#v2-db-red)' : 'url(#v2-db-emerald)'}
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

            {/* Lock Icon Overlay during Beat 2 */}
            {dbMode === 'locked' && (
              <g transform="translate(1468, 330)">
                <rect x="-36" y="-12" width="72" height="54" rx="10" fill="#450A0A" stroke="#FEE2E2" strokeWidth="3.5" />
                <path d="M -20 -12 V -30 A 20 20 0 0 1 20 -30 V -12" fill="none" stroke="#FEE2E2" strokeWidth="6" />
              </g>
            )}

            {/* Stalled Guest Queue Dots (Beat 2) */}
            {dbMode === 'locked' && stallActive > 0.1 && (
              <g opacity={stallActive * stallPulse}>
                <circle cx="1638" cy="315" r="14" fill="#EF4444" stroke="#FEE2E2" strokeWidth="2.5" />
                <circle cx="1678" cy="315" r="14" fill="#EF4444" stroke="#FEE2E2" strokeWidth="2.5" />
              </g>
            )}
          </g>

          {/* 4. BOUNDARY-ATTACHED CAUSAL CONNECTORS */}

          {/* A. Beat 2 Anti-Pattern: App Right-Lower (390, 445) -> DB Left-Lower (1338, 445) */}
          {problemOpacity > 0.02 && (
            <g opacity={problemOpacity}>
              <path
                d="M 390 445 L 430 445 Q 446 445 446 461 L 446 548 Q 446 564 462 564 L 1266 564 Q 1282 564 1282 548 L 1282 461 Q 1282 445 1298 445 L 1338 445"
                fill="none"
                stroke={TOKENS.danger}
                strokeWidth="5"
                strokeDasharray="12 10"
                pathLength={1}
                strokeDashoffset={1 - longTxnLine}
              />
              <polygon points="1338,445 1320,436 1320,454" fill={TOKENS.danger} opacity={longTxnLine > 0.9 ? 1 : 0} />
            </g>
          )}

          {/* B. Beat 3-5 Active Path: App Right (390, 315) -> Redis Left (704, 315) */}
          {redisLinkReveal > 0.02 && (
            <g>
              <line
                x1={appRight.x}
                y1={appRight.y}
                x2={interpolate(redisLinkReveal, [0, 1], [appRight.x, redisLeft.x])}
                y2={redisLeft.y}
                stroke={TOKENS.request}
                strokeWidth="6"
                strokeLinecap="round"
              />
              {redisLinkReveal > 0.92 && (
                <polygon points={`${redisLeft.x},${redisLeft.y} ${redisLeft.x - 16},${redisLeft.y - 9} ${redisLeft.x - 16},${redisLeft.y + 9}`} fill={TOKENS.request} />
              )}
              {/* Moving Reservation Hold Token */}
              {tokenTravel > 0.01 && tokenTravel < 0.99 && (
                <g transform={`translate(${tokenX}, ${appRight.y})`}>
                  <rect x="-46" y="-22" width="92" height="44" rx="10" fill="#1E1B4B" stroke="#22D3EE" strokeWidth="3" />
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

          {/* C. Beat 6 Short DB Commit: Redis Right (1024, 315) -> DB Left (1338, 315) */}
          {commitLinkReveal > 0.02 && (
            <g>
              <line
                x1={redisRight.x}
                y1={redisRight.y}
                x2={interpolate(commitLinkReveal, [0, 1], [redisRight.x, dbLeft.x])}
                y2={dbLeft.y}
                stroke={TOKENS.success}
                strokeWidth="6"
                strokeLinecap="round"
              />
              {commitLinkReveal > 0.92 && (
                <polygon points={`${dbLeft.x},${dbLeft.y} ${dbLeft.x - 16},${dbLeft.y - 9} ${dbLeft.x - 16},${dbLeft.y + 9}`} fill={TOKENS.success} />
              )}
              {commitTravel > 0.01 && commitTravel < 0.99 && (
                <circle cx={commitX} cy={redisRight.y} r="12" fill="#A7F3D0" stroke={TOKENS.success} strokeWidth="4" />
              )}
            </g>
          )}
        </svg>

        {/* ESSENTIAL LARGE TYPOGRAPHY (<= 6 words per anchor, >= 28px for 360px/390px readability) */}

        {/* Object Titles */}
        <div
          style={{
            position: 'absolute',
            left: 100,
            top: 505,
            width: 320,
            textAlign: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 34,
            fontWeight: 900,
            color: TOKENS.textWhite,
            opacity: enterApp,
          }}
        >
          ALICE CHECKOUT
        </div>

        <div
          style={{
            position: 'absolute',
            left: 694,
            top: 495,
            width: 340,
            textAlign: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 36,
            fontWeight: 900,
            color: tokenArrived ? '#FDE68A' : TOKENS.textSecondary,
            opacity: isDbLockedProblem ? 0.45 : enterActors,
          }}
        >
          REDIS HOLD
        </div>

        <div
          style={{
            position: 'absolute',
            left: 1308,
            top: 505,
            width: 320,
            textAlign: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 34,
            fontWeight: 900,
            color: dbMode === 'locked' ? '#FCA5A5' : '#A7F3D0',
            opacity: enterActors,
          }}
        >
          {dbMode === 'locked' ? 'DB ROW LOCKED' : dbMode === 'committed' ? 'ROOM 402 BOOKED' : 'PRIMARY DB'}
        </div>

        {/* Connector Callouts (Positioned 46px clear of strokes) */}
        {problemOpacity > 0.1 && (
          <div
            style={{
              position: 'absolute',
              left: 560,
              top: 582,
              width: 600,
              textAlign: 'center',
              fontFamily: TOKENS.fontDisplay,
              fontSize: 30,
              fontWeight: 900,
              color: '#FCA5A5',
              opacity: problemOpacity,
            }}
          >
            5-MIN ROW LOCK STALLS GUESTS
          </div>
        )}

        {redisLinkReveal > 0.25 && (
          <div
            style={{
              position: 'absolute',
              left: 398,
              top: 248,
              width: 298,
              textAlign: 'center',
              fontFamily: TOKENS.fontDisplay,
              fontSize: 28,
              fontWeight: 900,
              color: '#67E8F9',
              opacity: redisLinkReveal,
            }}
          >
            HOLD TOKEN
          </div>
        )}

        {commitLinkReveal > 0.25 && (
          <div
            style={{
              position: 'absolute',
              left: 1032,
              top: 248,
              width: 298,
              textAlign: 'center',
              fontFamily: TOKENS.fontDisplay,
              fontSize: 28,
              fontWeight: 900,
              color: '#6EE7B7',
              opacity: commitLinkReveal,
            }}
          >
            SHORT DB COMMIT
          </div>
        )}

        {/* Beat 7: Clear Final Mental Model */}
        {mentalModelIn > 0.02 && (
          <div
            style={{
              position: 'absolute',
              left: 264,
              bottom: 18,
              width: 1200,
              display: 'flex',
              justifyContent: 'center',
              gap: 36,
              opacity: mentalModelIn,
              transform: `translateY(${interpolate(mentalModelIn, [0, 1], [16, 0])}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: '#2B1C0E',
                border: `2.5px solid ${TOKENS.pending}`,
                borderRadius: 999,
                padding: '12px 32px',
                fontFamily: TOKENS.fontDisplay,
                fontSize: 30,
                fontWeight: 900,
                color: '#FDE68A',
              }}
            >
              FAST HOLD IN MEMORY
            </div>
            <div
              style={{
                backgroundColor: '#082820',
                border: `2.5px solid ${TOKENS.success}`,
                borderRadius: 999,
                padding: '12px 32px',
                fontFamily: TOKENS.fontDisplay,
                fontSize: 30,
                fontWeight: 900,
                color: '#6EE7B7',
              }}
            >
              SHORT COMMIT IN DB
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
