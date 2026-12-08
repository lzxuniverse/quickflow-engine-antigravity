import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Audio, staticFile } from 'remotion';
import { THEME } from '../types';
import { Header } from '../components/Header';
import { CircuitBackground } from '../components/CircuitBackground';
import { CodeCard } from '../components/CodeCard';

export const Scene3Prompts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header entrance
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const headerScale = spring({ frame, fps, config: { damping: 14 } });

  // Spring entrance for prompt card and guardrails card
  const leftCardSpring = spring({ frame: frame - 15, fps, config: { damping: 14 } });
  const rightCardSpring = spring({ frame: frame - 30, fps, config: { damping: 14 } });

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
      {/* Voiceover Audio */}
      <Audio src={staticFile('audio/s3_prompts.wav')} />

      {/* Motherboard Circuit Wires & Cyber Grid */}
      <CircuitBackground spotlightTarget="center" />

      {/* Header */}
      <Header
        badge="AUDIENCE COPYABLE SCAFFOLD BLUEPRINTS"
        title="REPRODUCE THIS ARCHITECTURE WITH AI AGENTS"
        subtitle="Paste these prompt blueprints directly into Claude Code, Cursor, or Antigravity to build your MCP server instantly"
        opacity={headerOpacity}
        scale={headerScale}
      />

      {/* Two Column Layout: Main Implementation Blueprint + Production Guardrails */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 36,
          zIndex: 10,
        }}
      >
        {/* Left Column: Python FastMCP Scaffold Prompt */}
        <div style={{ flex: 1.15, maxWidth: 880 }}>
          <CodeCard
            badge="PYTHON 3.12 • FASTMCP BLUEPRINT"
            title="FastMCP Database Server Generator Prompt"
            width={860}
            scale={leftCardSpring}
            active={true}
            code={`"Build a local MCP database server using FastMCP in Python.

1. EXPOSE READ-ONLY TOOLS: Implement 'list_tables()' and 'query_readonly(sql, params)'.
2. AIR-GAPPED VALIDATION: Enforce strict programmatic rejection of DROP, DELETE, ALTER, and TRUNCATE statements using AST or regex guards.
3. POOL ISOLATION: Connect using a dedicated read-only PostgreSQL role.
4. RETURN FORMAT: Stream query results back to the AI client as structured JSON arrays with timing metadata."`}
          />
        </div>

        {/* Right Column: Enterprise Production Guardrails */}
        <div style={{ flex: 0.85, maxWidth: 660 }}>
          <CodeCard
            badge="ENTERPRISE PRODUCTION CHECKLIST"
            title="Production Database MCP Guardrails"
            width={640}
            scale={rightCardSpring}
            active={false}
            code={`• DEDICATED READ-ONLY ROLE
Never run database MCP servers under administrative or write-permitted credentials.

• CONNECTION POOLING ISOLATION
Set max client concurrency so agent queries never exhaust database sockets.

• HARD 5-SECOND QUERY TIMEOUT
Automatically abort heavy table scans exceeding 5,000ms.

• REAL-TIME AUDIT LOGGING
Persist caller ID, executed SQL, duration, and row counts to an audit log.`}
          />
        </div>
      </div>

      {/* Bottom Callout Banner */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 20,
          padding: '14px 28px',
          backgroundColor: '#121929',
          borderRadius: 12,
          border: `1.5px solid ${THEME.activeFlow}`,
          fontSize: 15,
          color: THEME.textPrimary,
          fontWeight: 700,
          opacity: headerOpacity,
          zIndex: 10,
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}
      >
        <span style={{ fontSize: 20 }}>📋</span>
        <span>
          COPY & PASTE THESE BLUEPRINTS INTO YOUR AI CODING AGENT TO SCAFFOLD IN UNDER 60 SECONDS
        </span>
      </div>
    </div>
  );
};
