# Portfolio progress

## December 8, 2026

- Gave all five 3D scenes specific titles, native fullscreen controls, and studio reflections, softer edge geometry, and more directional lighting.
- Confirmed that both original public Overpass endpoints failed direct requests. Bundled an attributed OpenStreetMap core extract for Paris and gave the extrusions limestone facades and separate roof materials; the live outer layer remains optional.
- Verified on port 5173 that each project shows its own scene title, fullscreen opens and closes, and Paris renders 557 detailed buildings. Type checking, lint, build, and all 16 tests passed.
- Replaced the live outer Overpass feed with an OSM-derived snapshot across 72 outer tiles. Added moving key lights, shadow maps, and procedural wood grain. Verified all five scenes and both Paris layers (557 core and 2,777 outer buildings) on port 5173; type checking, lint, build, and all 17 tests passed.
- Replaced the WebGL orbit demo with a configurable desk-lamp studio. Verified finish, accessory, and camera controls, linked canvas hotspots and inspection selection, fullscreen, and 320px layout on port 5173. Type checking, lint, build, and all 20 tests passed.
- Replaced the lamp with over-ear headphones, removed floating 3D marker geometry, and added projected 2D hotspots plus tabbed swatches and preview buttons with tooltips. Verified keyboard tab navigation, camera tracking, inspection, fullscreen, and narrow layouts on port 5173. Type checking, lint, build, and all 20 tests passed.

## December 7, 2026

- Redesigned the homepage around a rendering workflow diagram and a featured engineering case study. Kept the rendering platform generically named and used no company screenshots.
- Simplified the selected-work rows and kept the full technology stacks and the Timesheet AI source link in the case-study explorer.
- Added an always-visible resume link with an on-page fallback. GitHub Pages builds can use an optional public PDF URL; the private source PDF stays out of Git.
- Deferred the story-led 3D explorer opening to the backlog.
- Verified the resume link and Timesheet AI case-study navigation in the browser. Build, lint, and all six tests passed.
- Opened the architecture explorer with the parallel-rendering decision and linked it to the 3D map with the streaming feature selected. Verified map navigation and project switching in the browser; build, lint, and all nine tests passed.
- Added a short, real Timesheet AI walkthrough to the backlog.
- Added burnt terracotta to the featured result and the explorer story rule, leaving buttons and links unchanged. Build, formatting, and all nine tests passed.
- Restyled the explorer in the warm portfolio palette while retaining the dark 3D viewport. Added a distinct engineering story to all five project panels and verified story switching, the map shortcut, and layouts down to 320px. Build, lint, and all 13 tests passed.
