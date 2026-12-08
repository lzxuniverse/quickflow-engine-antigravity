import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Audio, staticFile } from 'remotion';
import { THEME } from '../types';
import { Header } from '../components/Header';
import { CircuitBackground } from '../components/CircuitBackground';
import { IsometricAICore } from '../components/IsometricAICore';
import { IsometricDatabase } from '../components/IsometricDatabase';
import { IsometricServer } from '../components/IsometricServer';
import { LiveDrawnArrow } from '../components/LiveDrawnArrow';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for header
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const headerScale = spring({ frame, fps, config: { damping: 14 } });

  // Phase markers based on voiceover timing:
  // Voice: 0-120: Intro & AI capabilities
  // Voice: 120-280: "...yet can never connect directly to your live production database"
  // Voice: 280-400: "Giving an LLM direct SQL access risks catastrophic drops..."
  // Voice: 400-564: "Instead, we use the Model Context Protocol: an air-gapped gateway..."
  const showDirectDanger = frame >= 110 && frame < 390;
  const mcpEntrance = spring({ frame: frame - 380, fps, config: { damping: 12 } });
  const showMcpBridge = frame >= 380;

  // Red barrier pulse during forbidden attempt
  const dangerPulse = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.92, 1.08]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: THEME.canvas,
        padding: '50px 80px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Voiceover Audio */}
      <Audio src={staticFile('audio/s1_hook.wav')} />

      {/* Motherboard Circuit Wires & Cyber Grid */}
      <CircuitBackground
        spotlightTarget={
          showDirectDanger ? 'none' : showMcpBridge ? 'center' : 'left'
        }
      />

      {/* Header */}
      <Header
        badge="MCP SERIES • ARCHITECTURE HOOK"
        title="WHY AI CANNOT TOUCH YOUR LIVE DATABASE DIRECTLY"
        subtitle="Bridging Probabilistic LLM Reasoning with Deterministic Relational Storage"
        opacity={headerOpacity}
        scale={headerScale}
      />

      {/* Main Visual Arena */}
      <div
        style={{
          width: '100%',
          flex: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          padding: '0 80px',
          boxSizing: 'border-box',
          zIndex: 10,
        }}
      >
        {/* Left Node: 3D Isometric AI Core */}
        <div
          style={{
            transform: `scale(${spring({ frame: frame - 10, fps, config: { damping: 15 } })})`,
          }}
        >
          <IsometricAICore
            size={240}
            isActive={true}
            statusText="AI REASONING CORE"
            subText="PROBABILISTIC TOKEN EMITTER"
          />
        </div>

        {/* Phase 1: Forbidden Direct SQL Connection Attempt (Frames 110 to 390) */}
        {showDirectDanger && (
          <>
            {/* Live-drawn red direct arrow that crashes */}
            <LiveDrawnArrow
              startX={460}
              startY={540}
              endX={960}
              endY={540}
              startFrame={120}
              drawDuration={30}
              isDanger={true}
              label="DROP TABLE / RAW SQL"
              labelSub="UNVALIDATED ACCESS ATTEMPT"
            />

            {/* Central Warning Shield */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '52%',
                transform: `translate(-50%, -50%) scale(${dangerPulse})`,
                backgroundColor: 'rgba(40, 16, 26, 0.95)',
                border: `2px solid ${THEME.danger}`,
                borderRadius: 16,
                padding: '28px 44px',
                textAlign: 'center',
                boxShadow: '0 0 60px rgba(239, 68, 68, 0.6)',
                zIndex: 25,
                backdropFilter: 'blur(10px)',
              }}
            >
              <div style={{ fontSize: 44, marginBottom: 6 }}>⛔</div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: THEME.danger,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                DIRECT ACCESS FORBIDDEN
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: THEME.textPrimary,
                  marginTop: 8,
                  maxWidth: 320,
                  lineHeight: 1.4,
                }}
              >
                Catastrophic drop vulnerability, SQL injection hazard, and zero schema constraints.
              </div>
            </div>
          </>
        )}

        {/* Phase 2: Center 3D Isometric MCP Server Gateway (Frames 380+) */}
        {showMcpBridge && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '52%',
              transform: `translate(-50%, -50%) scale(${mcpEntrance})`,
              zIndex: 20,
            }}
          >
            <IsometricServer
              size={250}
              isActive={true}
              statusText="MCP AIR-GAPPED GATEWAY"
              subText="JSON-RPC 2.0 PROTOCOL ENGINE"
            />
          </div>
        )}

        {/* Phase 2: Live-drawn safe connectors (AI -> MCP Server -> Database) */}
        {frame >= 410 && (
          <>
            {/* Connector 1: AI to MCP Server */}
            <LiveDrawnArrow
              startX={460}
              startY={530}
              endX={820}
              endY={530}
              startFrame={410}
              drawDuration={35}
              color="#22D3EE"
              glowColor="#22D3EE"
              label="1. tools/call: query"
              labelSub="STRUCTURED JSON-RPC"
            />

            {/* Connector 2: MCP Server to Database */}
            <LiveDrawnArrow
              startX={1100}
              startY={530}
              endX={1460}
              endY={530}
              startFrame={450}
              drawDuration={35}
              color="#10B981"
              glowColor="#10B981"
              label="2. safe_read_pool()"
              labelSub="STRICT SCHEMA ENFORCED"
            />
          </>
        )}

        {/* Right Node: 3D Isometric Relational Database */}
        <div
          style={{
            transform: `scale(${spring({ frame: frame - 20, fps, config: { damping: 15 } })})`,
          }}
        >
          <IsometricDatabase
            size={240}
            isActive={showMcpBridge}
            isError={showDirectDanger}
            statusText={
              showDirectDanger
                ? 'BLOCKED BY FIREWALL'
                : showMcpBridge
                ? 'POSTGRES SECURE POOL'
                : 'ISOLATED RDBMS'
            }
            subText="POSTGRESQL 16 • AIR-GAPPED"
          />
        </div>
      </div>

      {/* Bottom Cinematic Telemetry Bar */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 36,
          padding: '14px 32px',
          backgroundColor: '#121929',
          borderRadius: 12,
          border: `1.5px solid ${THEME.borderNormal}`,
          fontSize: 15,
          color: THEME.textPrimary,
          fontWeight: 700,
          opacity: headerOpacity,
          zIndex: 10,
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: THEME.activeFlow }}>⚡</span>
          <span>AIR-GAPPED PROTOCOL</span>
        </div>
        <span style={{ color: THEME.borderNormal }}>|</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: THEME.success }}>🛡️</span>
          <span>DETERMINISTIC SCHEMA GUARD</span>
        </div>
        <span style={{ color: THEME.borderNormal }}>|</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: THEME.warning }}>🔒</span>
          <span>ZERO CREDENTIAL EXPOSURE</span>
        </div>
      </div>
    </div>
  );
};
