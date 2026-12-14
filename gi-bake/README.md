# Conservatory light bake

The scene already includes `gi-data.js`. Rebuild that asset after moving walls, planting trees or changing the direction in `sun.js`. You can adjust sky and sun colour or intensity in `bounce.js` without baking again.

Use Node.js with the project dependencies, Playwright 1.66, Google Chrome and Blender 5.2 with Cycles. From the directory containing `world.js`, run

```sh
npm ci
node gi-bake/run.cjs
npm run build
```

If Playwright is missing, run `npm install --no-save playwright@1.66.0` after `npm ci`.
The script launches a headless browser and a separate Blender background process. It uses the default Blender 5.2 installation on Windows or `blender` on PATH elsewhere. In PowerShell you can set these before running the script.

```powershell
$env:GI_BLENDER = 'D:\Blender\blender.exe'
$env:GI_DEVICE = 'CPU'
$env:GI_SAMPLES = '64'
```

Use CPU if OptiX is unavailable. The defaults are OPTIX and 512 samples per vertex. A lower count is useful for previews. The intermediate `gi-cache` directory can be discarded after baking.

## How it works

`export.cjs` builds the same static meshes as `world.js` in the same order. Keep the two sequences in sync. The proxy estimates diffuse colours and leaf coverage, treats water as a diffuse reflector and omits transparent glazing, moving water jets and very small details.

`bake.py` traces six directions at each of 112,200 positions over the 120 × 220 m plan. The 17 height layers span 0.48 to 74.48 m. Cycles measures skylight and reflected sunlight separately with up to four diffuse bounces. The renderer handles direct sunlight and sharp shadows. The bake fills buried probes from neighbours and packs both fields into `gi-data.js`.

`irradiance.js` reconstructs directional light with trilinear filtering. The lighter shader uses a reduced grid and two hemispheres. Thin walls can leak some light at this resolution, and moving leaves retain the lighting of their resting pose.

## Credits

These helpers are original project source. Playwright uses Apache 2.0, esbuild and Three.js use MIT, and Amiri and Aref Ruqaa use the SIL Open Font License 1.1. Blender and Chrome are external tools installed separately. The project credits cover the scene assets used to generate the light field.
