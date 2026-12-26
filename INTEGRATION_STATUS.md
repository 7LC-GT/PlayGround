# Integration status

## Completed
- Three.js crash-test simulator built in `index.html` with keyboard and mobile touch controls, HUD, camera modes, free-look, reset, and settings.
- High-detail R8 model (`models/r8.obj`) loads progressively as the hero vehicle with PBR paint, glass, carbon, alloy, emissive lighting, and four paint choices.
- Lightweight `models/r8-lite.obj` proxy loads instantly as a fallback while the full model streams in, with a procedural fallback behind it.
- Combined proving-ground + city district map (~367 × 390 units) in one continuous drivable space: lit starting grid, gantries, paddock, trackside boards, cones, tire stacks, curbs, barriers, ramps, and bumps connect directly into a city grid with 3 avenues, 4 cross streets, 52 collidable buildings plus paddock, sidewalk pads, crosswalks, instanced street lamps, and muted skyline ridges.
- Fixed-step driving physics tuned for a much faster pace: top speed raised to ~368 km/h (from ~215 km/h), 0–100 km/h in ~1.1 s, 0–200 km/h in ~2.5 s, stronger acceleration, braking, reverse, steering response, and revised 6-gear HUD/audio shift points.
- Free-look camera: drag anywhere on the scene with mouse or touch, or hold Q/E, to orbit and pitch around the car; the view eases back behind the car after release. Camera mode cycling with C and reset with R clear the orbit. Camera boom shortens against buildings so orbiting near the city does not clip through them.
- Compact node/beam soft-body cage (24 nodes, 78 spring-damper beams) drives crush deformation: impacts inject impulses into nearby nodes, elastic motion produces body wobble, and yielded nodes keep permanent dents in the active vehicle mesh (hero, lite, or fallback). Reset restores every vertex and clears lattice state.
- Energy-based collision response with rebound, barrier deformation, debris, progressive paint wear, brake lights, and damage-driven performance loss.
- Wall impacts use orientation-aware bounds against all perimeter walls (left, right, both end walls), with a lower 5 km/h damage threshold and tangential contribution for scrapes. Collision cooldowns only start after a processed hit, so repeated or low-speed wall contact still registers damage.
- City buildings and the east paddock use oriented-footprint AABB collision, applying damage, impact force, and soft-body dents on impact.
- Chase camera follows the car's actual heading, looks ahead along the travel direction, and stays clamped inside the perimeter walls.
- Wheels split into individual steer/roll pivots on the hero R8, lite proxy, and procedural fallback; front wheels steer with input and all wheels roll with forward/reverse travel.
- Touch controls include a dedicated REV button alongside brake and throttle, plus a look hint; keyboard reverse (S/Down) remains available. Mobile free-look drags the scene without blocking held drive buttons.
- Synthesised V10 engine audio via Web Audio (firing-frequency pulse stack, harmonics, distortion, intake noise, gear-shift RPM dips), unlocked on first input and toggleable in settings or with M.
- Visual redesign removed the warm festival/sunset styling: default lighting is now clean neutral daylight with a restrained cool-dusk option, desaturated concrete/slate/sage palette, rebuilt building facades and signage, no italic festival branding, and a minimal technical HUD (thin outlines, tabular telemetry, safety-yellow accent, flat controls).
- Responsive layout verified for desktop 1440×900, mobile 390×844, small mobile 360×640, and mobile landscape 844×390; menu button, settings panel, stats, look hint, and touch controls do not overlap or overflow, with safe-area insets and a scrollable short-height settings panel.
- Performance pass retained: instanced city buildings/roofs/pads/lamps/lanes/crosswalks/trees/props, no debris shadow casting, cached HUD DOM writes, reused camera vectors, lower default/mobile pixel ratio and shadow resolution, adaptive render-scale reduction, and a low-tier fallback that disables shadows on very slow devices.

## Verification
- Chrome/Chromium Playwright run with hero R8 loaded, zero JavaScript/page errors, and no app-originated console warnings.
- Speed test on clear straight: top 368.4 km/h; 0–100 km/h 1.12 s, 0–200 km/h 2.52 s, 0–300 km/h 4.88 s; brake from speed stops in 1.2 s.
- 32-unit/s wall crash registered 55% HUD damage, 260.6 KN impact, 0.477-unit max hero vertex displacement across 114,150 vertices, and stayed inside wall bounds.
- Driver-controlled reverse crash from the grid registered 28.6% damage, 0.429-unit max dent across 67,529 vertices; reset restored car position, damage, dents, and camera orbit.
- Steering test (W+D) turned 96° with front wheel steer and wheel roll active; city avenue driving and building collision (55% damage, 4.07 soft-body sum) passed.
- Free-look verified: mouse drag orbited to 2.12 rad with camera staying outside all building footprints; Q/E orbit worked; recentered after release; C cycled all three modes; R cleared look; touch drag produced −0.81 rad and throttle still accelerated the car at 69 km/h.
- Settings checks passed: obstacles ON/OFF, DAY/DUSK lighting, COBALT→ROSSO→COBALT paint cycling, audio ON/OFF, reset button; mobile menu tap opens the panel.
- Screenshots refreshed: `screenshots/final-desktop.png`, `screenshots/final-city.png`, `screenshots/final-crash.png`, `screenshots/final-mobile.png`, plus `screenshots/final-look.png` (orbit view) and `screenshots/final-dusk.png` (lighting preset).
