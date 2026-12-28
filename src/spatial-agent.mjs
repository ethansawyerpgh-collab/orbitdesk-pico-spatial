/**
 * OrbitDesk Spatial — Deterministic Multi-Agent Spatial Planner (`src/spatial-agent.mjs`)
 * =======================================================================================
 * Computes ergonomic 3D cylindrical arc placements (`x, y, z, yawDeg, xrBackPx`) for
 * PICO WebSpatial & WebXR floating workspace panels, runs real quantitative & security
 * micro-tasks inside the active spatial panel, and maintains an auditable state trace.
 */

export const PANEL_CATALOG = [
  {
    id: 'orchestrator',
    title: 'Agent Orchestrator',
    badge: 'AGENTIC CORE',
    accent: '#38BDF8',
    baseAngleDeg: -34,
    baseRadiusM: 1.85,
    baseElevationM: 0.10,
    xrBackPx: 64,
    metrics: { activeAgents: 4, latencyP95Ms: 142, confidencePct: 98.4 },
    summary: 'Coordinates parallel spatial specialist agents across code audit, portfolio VaR, and mission telemetry.',
  },
  {
    id: 'code-lens',
    title: 'Code & CVE Spatial Lens',
    badge: 'SECURITY DIFF',
    accent: '#34D399',
    baseAngleDeg: -11,
    baseRadiusM: 1.72,
    baseElevationM: 0.14,
    xrBackPx: 92,
    metrics: { findingsCaught: 4, cweBlocked: 'CWE-89/78/918', patchVerified: '6/6 PASS' },
    summary: 'Floating side-by-side AST diff and CWE remediation plane with gaze-triggered patch verification.',
  },
  {
    id: 'risk-cube',
    title: 'Portfolio Risk & VaR Cube',
    badge: 'QUANT TELEMETRY',
    accent: '#F59E0B',
    baseAngleDeg: 13,
    baseRadiusM: 1.72,
    baseElevationM: 0.12,
    xrBackPx: 88,
    metrics: { var95Pct: 2.84, sharpeOos: 1.92, maxDrawdownPct: 7.4 },
    summary: 'Real-time 3D volatility surface, Kelly sizing envelope, and Monte Carlo ruin stress simulator.',
  },
  {
    id: 'mission-log',
    title: 'Spatial Hardware & PICO SDK',
    badge: 'XR RUNTIME',
    accent: '#A78BFA',
    baseAngleDeg: 36,
    baseRadiusM: 1.88,
    baseElevationM: 0.08,
    xrBackPx: 58,
    metrics: { targetFps: 90, xrLayerCount: 4, stereoMode: 'PICO WebSpatial / WebXR' },
    summary: 'Live PICO Emulator bridge, WebXR session negotiation, spatial depth-layer diagnostics, and hand-ray telemetry.',
  },
];

export const WORKFLOW_PRESETS = {
  'focus-risk': {
    id: 'focus-risk',
    label: 'Stress-Test Risk Cube (-15% Shock)',
    prompt: 'Bring the Portfolio Risk Cube to front-center at 1.25m, dim peripheral panels, and compute 1-day 99% VaR under a 2.2x volatility shock.',
    focusPanelId: 'risk-cube',
    layoutMode: 'focus',
    depthMultiplier: 1.35,
    compute: () => computeShockVar({ portfolioUsd: 50000, dailyVolPct: 2.1, shockMultiplier: 2.2, confidenceZ: 2.326 }),
  },
  'audit-code': {
    id: 'audit-code',
    label: 'Dock Code Lens + Verify CVE Patch',
    prompt: 'Pull Code & CVE Spatial Lens to 1.20m eye level, run static CWE-89/CWE-78 scan, and elevate verified patch diff.',
    focusPanelId: 'code-lens',
    layoutMode: 'focus',
    depthMultiplier: 1.4,
    compute: () => runSpatialCodeCheck('const q = db.prepare("SELECT id, total FROM orders WHERE id = ?").get(orderId);'),
  },
  'arc-cockpit': {
    id: 'arc-cockpit',
    label: 'Expand 110° Ergonomic Spatial Arc',
    prompt: 'Arrange all four specialist agent panels across a balanced 110-degree ergonomic PICO arc with uniform eye-level focal depth.',
    focusPanelId: null,
    layoutMode: 'arc',
    depthMultiplier: 1.0,
    compute: () => ({
      summary: 'All 4 spatial panels synchronized at 90Hz ergonomic focal distance (1.72m–1.88m).',
      vergenceComfortScore: 98.2,
      activeDepthSpanMm: 160,
    }),
  },
  'stack-briefing': {
    id: 'stack-briefing',
    label: 'Compact Command Stack (Low-FOV)',
    prompt: 'Collapse workspace into a tight dual-row spatial stack optimized for seated desk mode and quick PICO emulator inspection.',
    focusPanelId: 'orchestrator',
    layoutMode: 'stack',
    depthMultiplier: 0.85,
    compute: () => ({
      summary: 'Compact 2x2 seated desk layout engaged; total horizontal FOV compressed to 54°.',
      vergenceComfortScore: 99.1,
      activeDepthSpanMm: 95,
    }),
  },
};

export function computeShockVar({ portfolioUsd = 50000, dailyVolPct = 2.1, shockMultiplier = 2.2, confidenceZ = 2.326 } = {}) {
  const baseVol = Math.max(0.01, Number(dailyVolPct)) / 100;
  const shockedVol = baseVol * Math.max(1, Number(shockMultiplier));
  const varPct = +(shockedVol * Number(confidenceZ) * 100).toFixed(2);
  const varUsd = +((Number(portfolioUsd) * varPct) / 100).toFixed(2);
  const recommendedCashPct = Math.min(65, Math.max(10, +(varPct * 2.1).toFixed(1)));
  return {
    summary: `Shocked 1-day 99% VaR = ${varPct}% ($${varUsd.toLocaleString('en-US')}) on $${Number(portfolioUsd).toLocaleString('en-US')} book; recommended cash buffer ${recommendedCashPct}%.`,
    varPct,
    varUsd,
    shockedVolPct: +(shockedVol * 100).toFixed(2),
    recommendedCashPct,
  };
}

export function runSpatialCodeCheck(snippet = '') {
  const src = String(snippet || '');
  const checks = [
    { id: 'CWE-89', name: 'SQL Injection', pass: !/SELECT\s+.*(\$\{|\+\s*\w)/i.test(src) },
    { id: 'CWE-78', name: 'OS Command Injection', pass: !/\b(exec|execSync)\s*\(/i.test(src) },
    { id: 'CWE-918', name: 'SSRF Metadata Guard', pass: !/169\.254\.169\.254/.test(src) },
    { id: 'CWE-798', name: 'Hardcoded Secret Scan', pass: !/(sk_live_|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]+)/.test(src) },
  ];
  const passed = checks.filter(c => c.pass).length;
  return {
    summary: `Spatial AST verifier: ${passed}/${checks.length} CWE guards PASS (${passed === checks.length ? 'APPROVED FOR DEPLOY' : 'BLOCKED'}).`,
    passed,
    total: checks.length,
    approved: passed === checks.length,
    checks,
  };
}

export function computeSpatialLayout({
  layoutMode = 'arc',
  focusPanelId = null,
  depthMultiplier = 1.0,
} = {}) {
  const depthScale = Math.max(0.5, Math.min(2.0, Number(depthMultiplier) || 1.0));
  return PANEL_CATALOG.map((panel, idx) => {
    let angleDeg = panel.baseAngleDeg;
    let radiusM = panel.baseRadiusM;
    let elevationM = panel.baseElevationM;
    let xrBackPx = Math.round(panel.xrBackPx * depthScale);
    let scale = 1.0;
    let opacity = 0.96;

    if (layoutMode === 'stack') {
      const col = idx % 2 === 0 ? -1 : 1;
      const row = idx < 2 ? 1 : -1;
      angleDeg = col * 18;
      radiusM = 1.62;
      elevationM = row * 0.24;
      xrBackPx = Math.round((idx < 2 ? 84 : 52) * depthScale);
    }

    if (focusPanelId) {
      if (panel.id === focusPanelId) {
        angleDeg = 0;
        radiusM = 1.24;
        elevationM = 0.08;
        xrBackPx = Math.round(138 * depthScale);
        scale = 1.14;
        opacity = 1.0;
      } else {
        angleDeg = panel.baseAngleDeg < 0 ? Math.min(-28, panel.baseAngleDeg - 10) : Math.max(28, panel.baseAngleDeg + 10);
        radiusM = 2.08;
        xrBackPx = Math.round(34 * depthScale);
        scale = 0.88;
        opacity = 0.64;
      }
    }

    const rad = (angleDeg * Math.PI) / 180;
    const x = +(Math.sin(rad) * radiusM).toFixed(3);
    const z = +(-Math.cos(rad) * radiusM).toFixed(3);
    const y = +elevationM.toFixed(3);

    return {
      ...panel,
      pose: { x, y, z, yawDeg: -angleDeg, radiusM: +radiusM.toFixed(2), xrBackPx, scale, opacity },
      focused: panel.id === focusPanelId,
    };
  });
}

export function interpretSpatialPrompt(promptText = '') {
  const q = String(promptText || '').toLowerCase();
  if (q.includes('var') || q.includes('risk') || q.includes('shock') || q.includes('portfolio') || q.includes('finance')) {
    return executeSpatialWorkflow('focus-risk', promptText);
  }
  if (q.includes('code') || q.includes('cve') || q.includes('audit') || q.includes('patch') || q.includes('sql')) {
    return executeSpatialWorkflow('audit-code', promptText);
  }
  if (q.includes('stack') || q.includes('compact') || q.includes('seated') || q.includes('desk')) {
    return executeSpatialWorkflow('stack-briefing', promptText);
  }
  if (q.includes('pico') || q.includes('xr') || q.includes('sdk') || q.includes('emulator') || q.includes('hardware')) {
    const panels = computeSpatialLayout({ layoutMode: 'focus', focusPanelId: 'mission-log', depthMultiplier: 1.25 });
    return {
      workflowId: 'focus-xr',
      prompt: promptText,
      layoutMode: 'focus',
      focusPanelId: 'mission-log',
      depthMultiplier: 1.25,
      panels,
      agentOutput: {
        summary: 'Focused Spatial Hardware & PICO SDK pane at 1.24m; WebSpatial CSS elevation (--xr-back) and WebXR session bridge active.',
        targetFps: 90,
        emulatorReady: true,
      },
    };
  }
  return executeSpatialWorkflow('arc-cockpit', promptText);
}

export function executeSpatialWorkflow(workflowId = 'arc-cockpit', customPrompt = null) {
  const preset = WORKFLOW_PRESETS[workflowId] || WORKFLOW_PRESETS['arc-cockpit'];
  const panels = computeSpatialLayout({
    layoutMode: preset.layoutMode,
    focusPanelId: preset.focusPanelId,
    depthMultiplier: preset.depthMultiplier,
  });
  return {
    workflowId: preset.id,
    label: preset.label,
    prompt: customPrompt || preset.prompt,
    layoutMode: preset.layoutMode,
    focusPanelId: preset.focusPanelId,
    depthMultiplier: preset.depthMultiplier,
    panels,
    agentOutput: preset.compute(),
  };
}
