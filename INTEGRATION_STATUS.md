# Integration status

## Completed
- Three.js crash-test simulator built in `index.html` with keyboard and mobile touch controls, HUD, camera modes, reset, and settings.
- High-detail R8 model (`models/r8.obj`) loads progressively as the hero vehicle with PBR paint, glass, carbon, alloy, emissive lighting, and four paint choices.
- Lightweight `models/r8-lite.obj` proxy loads instantly as a fallback while the full model streams in, with a procedural fallback behind it.
- Remastered proving-ground map: lit starting grid, gantries, pit buildings, grandstands/light towers, trackside boards, cones, tire stacks, curbs, barriers, ramps, bumps, start bays, skid marks, and skyline ridges.
- Fixed-step driving physics with speed-dependent steering, tire grip, braking, coasting, weight transfer, ramp launches, and gravity.
- Energy-based collision response with rebound, barrier deformation, debris, progressive paint wear, brake lights, and damage-driven performance loss.
- Wall impacts aligned to the visible perimeter walls, including end walls; glancing scrapes, head-on wall hits, and barrier impacts all register damage and impact force.
- Wheels split into individual steer/roll pivots on the hero R8, lite proxy, and procedural fallback; front wheels steer with input and all wheels roll with forward/reverse travel.
- Touch controls include a dedicated REV button alongside brake and throttle; keyboard reverse (S/Down) remains available and responsive.
- Synthesised V10 engine audio via Web Audio (firing-frequency pulse stack, harmonics, distortion, intake noise, gear-shift RPM dips), unlocked on first input and toggleable in settings or with M.
- Sunset and day lighting presets with dynamic sky, environment reflections, fog, and a car-following shadow camera.
- Verified in browser at desktop (1280×720) and mobile (390×844) sizes with no console errors.
