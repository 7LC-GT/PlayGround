# Integration status

## Completed
- Three.js crash-test simulator built in `index.html` with keyboard and mobile touch controls, HUD, camera modes, reset, and settings.
- High-detail R8 model (`models/r8.obj`) loads progressively as the hero vehicle with PBR paint, glass, carbon, alloy, emissive lighting, and four paint choices.
- Lightweight `models/r8-lite.obj` proxy loads instantly as a fallback while the full model streams in, with a procedural fallback behind it.
- Combined proving-ground + city district map (~367 × 390 units) in one continuous drivable space: lit starting grid, gantries, paddock, trackside boards, cones, tire stacks, curbs, barriers, ramps, and bumps now connect directly into a city grid with 3 avenues, 4 cross streets, 54 collidable buildings, sidewalk pads, crosswalks, instanced street lamps, and skyline ridges.
- Fixed-step driving physics with speed-dependent steering, tire grip, braking, coasting, weight transfer, ramp launches, and gravity.
- Coarse node/beam soft-body cage (24 nodes, 78 spring-damper beams) drives crush deformation: impacts inject impulses into nearby nodes, elastic motion produces body wobble, and yielded nodes keep permanent dents in the active vehicle mesh (hero, lite, or fallback). Reset restores every vertex and clears lattice state.
- Energy-based collision response with rebound, barrier deformation, debris, progressive paint wear, brake lights, and damage-driven performance loss.
- Wall impacts use orientation-aware bounds against all perimeter walls (left, right, both end walls), with a lower 5 km/h damage threshold and tangential contribution for scrapes. Collision cooldowns only start after a processed hit, so repeated or low-speed wall contact still registers damage.
- City buildings and the east paddock use oriented-footprint AABB collision, applying damage and soft-body dents on impact.
- Chase camera follows the car's actual heading, looks ahead along the travel direction, and stays clamped inside the perimeter walls.
- Wheels split into individual steer/roll pivots on the hero R8, lite proxy, and procedural fallback; front wheels steer with input and all wheels roll with forward/reverse travel.
- Touch controls include a dedicated REV button alongside brake and throttle; keyboard reverse (S/Down) remains available and responsive.
- Synthesised V10 engine audio via Web Audio (firing-frequency pulse stack, harmonics, distortion, intake noise, gear-shift RPM dips), unlocked on first input and toggleable in settings or with M.
- Sunset and day lighting presets with dynamic sky following the camera, environment reflections, fog, and a car-following shadow camera.
- Performance pass: instanced city buildings/roofs/pads/lamps/lanes/crosswalks/trees/props, no debris shadow casting, cached HUD DOM writes, reused camera vectors, lower default/mobile pixel ratio and shadow resolution, adaptive render-scale reduction, and a low-tier fallback that disables shadows on very slow devices.

## Verification
- Desktop (1440×900) and mobile (390×844) checks completed with the hero R8 fully loaded, zero JavaScript/page errors, and no app-originated console warnings.
- Left-wall crash at ~80 km/h: 55% damage, 324 KN peak impact, 0.465 max soft-body node set, 0.477-unit max hero vertex displacement across 114,150 moved vertices.
- Right-wall crashes (open-road high speed and lower speed) and a glancing top-wall scrape all registered damage, impact force, and dents; car stayed inside wall bounds.
- Control-driven wall crash (holding S / REV from the grid into the north end wall) registered 14.0% damage and a 0.28-unit soft-body dent across 67,254 vertices; city avenue driving, building collision, reverse gear (`R`), HUD updates, steering pivots, wheel roll, and reset restoration all passed.
- Screenshots refreshed: `screenshots/final-desktop.png`, `screenshots/final-city.png`, `screenshots/final-crash.png`, `screenshots/final-mobile.png`.
