import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Sequence, Audio, staticFile } from 'remotion';
import { THEME } from '../types';
import { Header } from '../components/Header';
import { CircuitBackground } from '../components/CircuitBackground';
import { IsometricIDE } from '../components/IsometricIDE';
import { IsometricAICore } from '../components/IsometricAICore';
import { IsometricServer } from '../components/IsometricServer';
import { IsometricDatabase } from '../components/IsometricDatabase';
import { LiveDrawnArrow } from '../components/LiveDrawnArrow';

export const Scene2Workflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header entrance
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const headerScale = spring({ frame, fps, config: { damping: 14 } });

  // 3 Distinct Phases matching voiceover:
  // Phase 1 (0 to 478 frames): Step 1 - Query & Intent (IDE + AI Core Spotlight)
  // Phase 2 (478 to 975 frames): Step 2 - MCP Gateway Validation (MCP Server Spotlight)
  // Phase 3 (975 to 1440 frames): Step 3 - Database Execution & Return Flow (Database Spotlight)

  const isPhase1 = frame < 478;
  const isPhase2 = frame >= 478 && frame < 975;
  const isPhase3 = frame >= 975;

  const spotlightTarget = isPhase1 ? 'left' : isPhase2 ? 'center' : 'right';

  // Opacities for selective spotlight reveal
  const ideOpacity = isPhase1 ? 1 : isPhase2 ? 0.35 : 0.7;
  const aiOpacity = isPhase1 ? 1 : isPhase2 ? 0.5 : 0.8;
  const mcpOpacity = isPhase2 ? 1 : isPhase3 ? 0.85 : 0.3;
  const dbOpacity = isPhase3 ? 1 : 0.25;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: THEME.canvas,
        padding: '50px 70px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* 3 Sequential Voiceover Audio Tracks */}
      <Sequence from={0} durationInFrames={478}>
        <Audio src={staticFile('audio/s2_p1_query.wav')} />
      </Sequence>
      <Sequence from={478} durationInFrames={497}>
        <Audio src={staticFile('audio/s2_p2_mcp.wav')} />
      </Sequence>
      <Sequence from={975} durationInFrames={465}>
        <Audio src={staticFile('audio/s2_p3_db.wav')} />
      </Sequence>

      {/* Motherboard Circuit Wires & Cyber Grid with dynamic spotlight */}
      <CircuitBackground spotlightTarget={spotlightTarget} />

      {/* Header */}
      <Header
        badge="END-TO-END PIPELINE ARCHITECTURE"
        title={
          isPhase1
            ? 'STEP 1: NATURAL INTENT & SCHEMA DISCOVERY'
            : isPhase2
            ? 'STEP 2: AIR-GAPPED MCP PROTOCOL VALIDATION'
            : 'STEP 3: DETERMINISTIC SQL EXECUTION & RETURN'
        }
        subtitle={
          isPhase1
            ? 'Developer issues prompt → LLM matches tools without knowing raw database connection string'
            : isPhase2
            ? 'MCP server enforces schema validation, parameter binding, and read-only isolation'
            : 'PostgreSQL executes indexed query in 14ms and streams typed JSON records back to client'
        }
        opacity={headerOpacity}
        scale={headerScale}
      />

      {/* Main Diagram Area with 4 Isometric Stations */}
      <div
        style={{
          width: '100%',
          flex: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          padding: '0 40px',
          boxSizing: 'border-box',
          zIndex: 10,
        }}
      >
        {/* STATION 1: Developer IDE / Client */}
        <div
          style={{
            opacity: ideOpacity,
            transition: 'opacity 0.5s ease',
            transform: `scale(${isPhase1 ? 1.05 : 0.95})`,
          }}
        >
          <IsometricIDE
            size={210}
            isActive={isPhase1}
            statusText="DEVELOPER CLIENT"
            subText='"Find top 5 Q3 clients"'
          />
        </div>

        {/* STATION 2: AI Core / LLM Agent */}
        <div
          style={{
            opacity: aiOpacity,
            transition: 'opacity 0.5s ease',
            transform: `scale(${isPhase1 ? 1.05 : 0.95})`,
          }}
        >
          <IsometricAICore
            size={210}
            isActive={isPhase1 || isPhase2}
            statusText="AI HOST & MODEL"
            subText="TOOLS/CALL EMITTER"
          />
        </div>

        {/* STATION 3: MCP Server Gateway */}
        <div
          style={{
            opacity: mcpOpacity,
            transition: 'opacity 0.5s ease',
            transform: `scale(${isPhase2 ? 1.1 : 0.95})`,
          }}
        >
          <IsometricServer
            size={220}
            isActive={isPhase2 || isPhase3}
            statusText="MCP SERVER GATEWAY"
            subText="JSON-RPC 2.0 PROTOCOL"
          />
        </div>

        {/* STATION 4: Production PostgreSQL Database */}
        <div
          style={{
            opacity: dbOpacity,
            transition: 'opacity 0.5s ease',
            transform: `scale(${isPhase3 ? 1.1 : 0.95})`,
          }}
        >
          <IsometricDatabase
            size={220}
            isActive={isPhase3}
            statusText="LIVE POSTGRESQL"
            subText="INDEXED 14ms READ POOL"
          />
        </div>

        {/* --- LIVE DRAWN DYNAMIC CONNECTORS --- */}

        {/* Connector 1: IDE -> AI Core (Starts frame 25) */}
        {frame >= 25 && (
          <LiveDrawnArrow
            startX={330}
            startY={530}
            endX={480}
            endY={530}
            startFrame={25}
            drawDuration={30}
            color="#38BDF8"
            glowColor="#38BDF8"
            label="Prompt Intent"
            labelSub="NATURAL LANGUAGE"
          />
        )}

        {/* Connector 2: AI Core -> MCP Server Gateway (Starts frame 490 in Phase 2) */}
        {frame >= 490 && (
          <LiveDrawnArrow
            startX={780}
            startY={530}
            endX={930}
            endY={530}
            startFrame={490}
            drawDuration={35}
            color="#D946EF"
            glowColor="#D946EF"
            label="tools/call"
            labelSub='{"tool": "query_revenue"}'
          />
        )}

        {/* Connector 3: MCP Server -> Database (Starts frame 990 in Phase 3) */}
        {frame >= 990 && (
          <LiveDrawnArrow
            startX={1230}
            startY={530}
            endX={1380}
            endY={530}
            startFrame={990}
            drawDuration={35}
            color="#10B981"
            glowColor="#10B981"
            label="Sanitized SQL"
            labelSub="SELECT ... LIMIT 5"
          />
        )}

        {/* Return Flow Arc: Database -> MCP Server -> AI Client (Starts frame 1150 in Phase 3) */}
        {frame >= 1150 && (
          <LiveDrawnArrow
            startX={1450}
            startY={400}
            endX={640}
            endY={400}
            controlYOffset={-140}
            startFrame={1150}
            drawDuration={45}
            color="#22D3EE"
            glowColor="#22D3EE"
            label="Verified Result Array"
            labelSub="[ { client: 'Acme', rev: 450000 }, ... ]"
          />
        )}
      </div>

      {/* Floating Explanatory Badge Card in active phase */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 28,
          padding: '14px 36px',
          backgroundColor: '#121929',
          borderRadius: 12,
          border: `1.5px solid ${isPhase2 ? '#D946EF' : isPhase3 ? '#10B981' : '#22D3EE'}`,
          fontSize: 15,
          color: THEME.textPrimary,
          fontWeight: 700,
          opacity: headerOpacity,
          zIndex: 10,
          boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
          transition: 'border-color 0.4s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#22D3EE' }}>⚡</span>
          <span>TRANSPORT: <strong>JSON-RPC 2.0 (Stdio / SSE)</strong></span>
        </div>
        <span style={{ color: THEME.borderNormal }}>|</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: isPhase2 ? '#F59E0B' : '#10B981' }}>
            {isPhase2 ? '🛡️' : '✅'}
          </span>
          <span>
            GUARDRAILS:{' '}
            <strong>
              {isPhase1
                ? 'SCHEMA CONSTRAINED'
                : isPhase2
                ? 'INSPECTION & SANITIZATION ACTIVE'
                : '14ms QUERY EXECUTED SAFELY'}
            </strong>
          </span>
        </div>
        <span style={{ color: THEME.borderNormal }}>|</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#10B981' }}>📊</span>
          <span>RESULT: <strong>TYPED JSON PAYLOAD</strong></span>
        </div>
      </div>
    </div>
  );
};
