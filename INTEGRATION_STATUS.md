# Integration status

## Completed
- Three.js crash-test simulator built in `index.html` with keyboard and mobile touch controls, HUD, camera modes, reset, and settings.
- High-detail R8 model (`models/r8.obj`) loads progressively as the hero vehicle with PBR paint, glass, carbon, alloy, emissive lighting, and four paint choices.
- Lightweight `models/r8-lite.obj` proxy loads instantly as a fallback while the full model streams in, with a procedural fallback behind it.
- Remastered proving-ground map: lit starting grid, gantries, pit buildings, grandstands/light towers, trackside boards, cones, tire stacks, curbs, barriers, ramps, bumps, start bays, skid marks, and skyline ridges.
- Fixed-step driving physics with speed-dependent steering, tire grip, braking, coasting, weight transfer, ramp launches, and gravity.
- Energy-based collision response with rebound, barrier deformation, debris, progressive paint wear, brake lights, and damage-driven performance loss.
- Sunset and day lighting presets with dynamic sky, environment reflections, fog, and a car-following shadow camera.
- Verified in browser at desktop (1280×720) and mobile (390×844) sizes.
