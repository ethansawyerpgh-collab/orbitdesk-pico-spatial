# OrbitDesk Spatial — PICO WebSpatial & WebXR Multi-Agent Command Cockpit

Built for the **$66,000+ Build with AI — PICO Space Program Hackathon** (WebSpatial / WebXR + Kotlin Native Spatial Shell, zero physical headset required).

- **Live Interactive 3D Cockpit:** https://ethansawyerpgh-collab.github.io/orbitdesk-pico-spatial/
- **90-Second Demo Video:** https://youtu.be/6a77Sfp4jX4
- **Signed PICO OS / Android Spatial APK (`v1.0.0`):** https://github.com/ethansawyerpgh-collab/orbitdesk-pico-spatial/releases/download/v1.0.0/OrbitDeskSpatial-v1.0.apk
- **Devpost Submission:** https://devpost.com/software/orbitdesk-spatial
- **Commercial WebXR & PICO Spatial Starter Kit:** [Get the turnkey starter kit on Polar.sh](https://buy.polar.sh/polar_cl_eFhJd7TdtyaK2k89MfzSQWbe5BqfxHj14c75J0VLZDy)
- **License:** MIT
- **Dependencies:** Zero runtime CDN or npm dependencies (loads instantly inside PICO Emulator, PICO Browser, or desktop Chrome/Edge).

## What It Does
OrbitDesk Spatial turns multi-agent engineering and quantitative risk workflows into an ergonomic **110° floating 3D spatial workspace** designed for PICO spatial computing:

1. **Ergonomic Spatial Layout Planner (`src/spatial-agent.mjs`):** Calculates exact 3D cylindrical poses (`x, y, z, yawDeg, radiusM`) and PICO WebSpatial CSS elevation (`--xr-back` + `enable-xr` attributes) across 4 floating specialist panes:
   - **Agent Orchestrator** (parallel specialist coordination)
   - **Code & CVE Spatial Lens** (live deterministic `CWE-89` / `CWE-78` / `CWE-918` / `CWE-798` static verification)
   - **Portfolio Risk & VaR Cube** (real-time 1-day 99% Value-at-Risk shock & cash reserve calculator)
   - **Spatial Hardware & PICO SDK Telemetry** (WebXR session negotiation + 90Hz depth layer telemetry)
2. **Natural-Language Spatial Command Bar:** Type commands like *"Stress-test portfolio risk VaR under shock"* or *"Dock Code Lens and verify CWE patch"* to physically pull the target pane to `1.24m` gaze focus, recess peripheral panes, boost `--xr-back` depth elevation, and execute deterministic verification math.
3. **1-Click `▶ 90s Judge Demo Tour`:** Automatically walks judges through all 4 spatial views and live computations.
4. **PICO Native Kotlin & WebSpatial Packaging (`pico-spatial/`):** Includes `pico-spatial/webspatial.config.json` and `pico-spatial/MainActivity.kt` (Android Spatial WebView host) for instant PICO Emulator testing.

## Quick Verification
```bash
node --test test/spatial-agent.test.mjs
```
All deterministic spatial pose, VaR shock, CWE security gate, and natural-language routing tests run with zero external dependencies.
