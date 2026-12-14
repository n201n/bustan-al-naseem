# Development guide · The Grand Conservatory

[Project home](../README.md) · [الدليل العربي](../README.ar.md) · [Prompts](../prompts/README.md)

An interactive late-afternoon Mediterranean garden built with Three.js. Open **The Grand Conservatory.html** in a browser with WebGL 2 and hardware acceleration. The built file includes the scene, materials and both Arabic fonts. It runs offline.

## Building from source

In the folder containing package.json, run the following commands with Node.js and npm. The project was tested with Node.js 24. The first install needs network access.

```sh
npm ci
npm run build
```

The build writes **The Grand Conservatory.html** in the project root. [index.html](../index.html) is the build template. Run all commands from the root.

For a local preview, use `npm start` and open [127.0.0.1:4173](http://127.0.0.1:4173/). Run `npm run build` after changes and refresh. `npm test` rebuilds and checks the inline script, fonts, sound banks and guided camera paths. `npm run test:browser` also runs Playwright with installed Google Chrome, hardware-accelerated WebGL 2, and offline desktop and phone layouts.

If you see the loading screen indefinitely, first check that you opened the built HTML and that your browser has hardware acceleration enabled. If your sound changes seem to have no effect, use **Reset** in the mixer to replace the stored settings.

## Exploring

* Click the garden once. The browser captures your mouse and hides the pointer. Move the mouse freely to look around. If prompted, allow pointer lock. Press **Esc** to release the mouse and open the menu, then click **Resume** to return. **H** also opens the menu.
* Walk with **WASD** and hold **Shift** to run. The up and down arrows move you forward and back. Left and right turn the camera. Aim the centre of the view at the water and click to make ripples.
* On a phone, push the left stick to walk and the right stick to turn or tilt the camera. Use both together and release either thumb independently. On larger touch screens the lower left movement pad appears on touch. Swipe on the scene to look and tap water for ripples. The small menu icon opens the same controls as Esc.
* In the menu you can change look sensitivity, smoothing, step motion, bloom and audio. Tap **M** to mute. Set Footsteps to zero to hear only the garden. The garden uses stereo wind, leaves, distant birds and fountains.
* **T** begins a walk through the main hall from rest, or pauses and resumes a guided walk. **G** follows the olive arcade past the fountain. **J** climbs the east stair and visits the gallery and seaside salon. Press the same key again to pause or resume. Start walking or looking around to take control of the camera.
* The menu includes all three walks and eleven places to visit on foot. From **Olive arcade**, leave the trunk on your right, pass the pots and cross the blue border to the pool. Turn left for a view of the chandelier.
* Press **R** to return to the entrance or **F** for full screen where supported.

## Sound mixer

Open **Esc → Sound mixer**. On a touch screen, open the menu and choose **Sound mixer**. Changes affect both the game and its recordings. New visitors start with **Custom mix** at 70% master, 24% footsteps, 29% wind, 52% leaves, 29% fountains, 0% waves, 70% birds, natural activity, 60% echo and 0% treble softening. Choose **Original garden** for the earlier balance, or try **Morning birds**, **Fountain court**, **Sea breeze**, **Quiet walk** and **Nature only**. Changing presets preserves the master volume. Reset restores the default settings including master volume.

* Mix wind, rustling leaves, fountains, distant waves, birdsong and footsteps independently. Set any layer to zero to silence it. Rustling leaves now uses recordings from the direction of the trees, with a softer sound at a distance. Waves start off and grow stronger towards the outer terraces when enabled.
* Bird activity controls the spacing of calls. Courtyard echo changes the reflections of footsteps and birdsong. Soften highs gently turns down treble across the entire mix.
* The Bird call and Footstep buttons let you check levels without leaving the menu. Previews are audible in an active recording. Press M for a temporary mute.
* The mixer remembers the selected settings and last custom balance in browser storage when available. Select **Custom mix** to return to it after trying other presets. A different browser or moving the HTML file may start with the original settings.

## Recording a walk

Press **V** to start a take and **V** again to save it to your browser's downloads. The **Esc** menu also offers Start recording, an elapsed timer and Stop and save. Opening the menu pauses walking while recording continues. For a continuous camera move, stop with V. Keep the tab visible and wait for the save before closing or reloading.

If the browser blocks the download, use **Download last take** in the menu before starting another take or closing the tab. The game keeps the last complete recording available until the next successful save or reload.

The desktop default is **2560 × 1440 at 60 fps**. You can also target 4K at 60 fps or 1080p and 1440p at 120 fps. Use landscape for wide shots or portrait for a vertical clip. The game renders the chosen frame size directly, even in a smaller window. A phone starts at 1080p and 60 fps. The Window preset uses the current rendering size and shape. The preview fits inside the window while recording, and the game returns to its ordinary resolution when the take finishes.

The video comes from the WebGL canvas with stereo game sound. The menu, recording notices, cursor, desktop and microphone are excluded. Mute with M for silent footage. To record a tour from the beginning, press R, start recording, then press T, G or J.

The preferred path uses WebCodecs and Mediabunny to write H.264 video and AAC sound to MP4. If those encoders are unavailable, supported browsers can use MediaRecorder for MP4 or WebM at up to 60 fps. The frame rates are targets. Display refresh, GPU load, browser and encoder support all affect the result. Check the measured rate in the menu during a take. For smoother motion on a slower device try 1080p at 60 fps. The 120 fps settings work best with a high refresh rate screen. High quality recordings can use significant storage space.

## Editing the garden

World units are metres. The 120 × 220 m hall has a central vault about 56 m high, a glass dome reaching roughly 74 m and two galleries 8.93 m above the garden. The camera stands 1.68 m above the walking surface.

* **world.js** constructs the scene. **core.js** defines shared geometry and materials. **main.js** sets up the renderer and adjusts resolution for slower devices.
* **vault.js**, **orders.js** and **gallery.js** build the hall, columns, benches, stairs and terraces. **fresco.js** paints four coastal panoramas that follow the upper walls of the vault. The arched stone infill at both ends of the dome is built by tympanum() in **vault.js**. **lanterns.js** builds the light fixtures. **banners.js** and **signs.js** handle banners and lettering.
* In **gallery.js**, the arched lights and sloping glass share a rafter layout and trimmed eave coordinates. **loggias.js** places inlaid tiles, marble seats, hanging lanterns, stair details and lettered niches under the galleries. **mezzanine.js** builds the salons, carved screens, floor borders and instruments. These modules use isolated seeds. Keep the calls in **world.js** and **gi-bake/export.cjs** in sync.
* **grove.js**, **trees.js**, **flora.js** and **petals.js** plant the garden and animate the foliage. **horizon.js** supplies the sea, terraced islands, windmills, lighthouse, sails and embedded cloud panorama.
* **pool.js** handles reflections, floor decoration and ripples. **fountain.js** builds the sculpted fountains and water jets. **bloom.js** handles bloom, light shafts, lens highlights and colour grading. **atmosphere.js** adds airborne seeds, illuminated mist and water glints.
* **walk.js** controls the camera, shortcuts and menu. **look.js** manages mouse capture, release and free look. **navigation.js** handles changes in height and collision tests. When relocating a staircase or bridge, update its walking surface too.
* **route.js** holds camera poses and the stride timing for the guided walk. **mixer.js** manages the presets, mix controls and local recall. **leaves.js** places short sways at the trees in **grove.js**. The seven three-second clips in **canopy.pcm** are mono, 16 kHz, signed 16-bit little-endian. The first two capture the canopy in a breeze, and the other five add individual leaf movements. **sound.js** handles wind, spring water, bird calls and courtyard reflections. The water pans toward the nearest of the three fountains. It mixes in 18 recorded footfalls from **stone.pcm**, with different samples for each foot and timing driven by movement. The bank contains 18 consecutive 10,320-sample mono clips at 24 kHz, signed 16-bit little-endian. The build embeds the audio in the HTML. **recorder.js** handles capture, encoder selection and local downloads.

## Building the baked assets

The checked-in assets are sufficient for an ordinary build. The following steps are for changes to the sculpture, light direction or layout.

1. To change the fluted urns or the two tiers of the acanthus capital, edit **carve.py** and run **blender --background --factory-startup --python carve.py** in the project root. Blender 5.2 uses private mesh data, a bevel pass and indexed triangulation. **carvings.js** decodes the two fixed-point mesh files.
2. The single direction for sunlight lives in **sun.js**. If you move the sun or rebuild the hall, run **node gi-bake/run.cjs** to export a simplified transport mesh and regenerate **gi-data.js**. See [the lighting guide](../gi-bake/README.md) for GPU and CPU options. This is the longest step. It requires Blender and Chrome.
3. With Chrome installed, run **node fountain-probe.cjs** to refresh the three small reflection environments used by falling water and the upper bowls. Run **npm run build** after updating any of these assets.
4. See [Textures.md](../Textures.md) for the seven original ImageGen prompts, purpose and filenames. If a cutout changes, keep the species in their quadrants or update the crop assignment in **flora.js**.

## Rebuilding the sky

[horizon.js](../horizon.js) already includes a 6400 × 1600 cloud panorama. To change it, edit the density or seed in [tools/clouds.cjs](../tools/clouds.cjs). With FFmpeg on your path, run the following commands.

```sh
node tools/clouds.cjs 6400
node tools/embed-sky.cjs
npm run build
```

The first step uses ten worker threads and overwrites `sky.png` and `sky.webp` in the project root. You can pass `2048` for a faster preview. The second step checks the 4:1 WebP and replaces only the panorama in `horizon.js`. Inspect the horizon from the sea terrace in both directions. The two intermediate images are ignored by Git.

## Lighting and performance

* **irradiance.js** unpacks 112,200 six-direction probes from two Cycles passes. **bounce.js** reconstructs sky and indirect sunlight over surfaces before diffuse shading. Small viewports use a reduced single-sample volume. Indirect colours are approximate near thin walls, fine planting and movable features.
* **surfaces.js** and **finish.js** handle spatially varying roughness, GGX reflection, marble seams, glass, gold, woven folds, contact filtering and the shared reflection on the ground floor. **edges.js** joins overlapping planting beds and places close foliage and fallen petals.
* The direct shadow atlas is calculated once in the browser. Small branches and petals move relative to their resting shadows. **bloom.js** integrates scattered sunlight against the shadow atlas, then applies depth-aware ambient occlusion, bloom and the display curve. The shadow atlas covers the entire hall.
* The lanterns add short-range diffuse light to nearby stone, evaluated from the nearest fixtures in each row. They do not have separate shadow maps.
* **pool.js** builds a mip chain for the reflected scene. **surfaces.js** integrates filtered samples over a larger footprint on rough, dry marble. The floor inlays use the same filter in **finish.js**. The water reads the full-resolution image.
* The principal pools render the world from a reflected camera each frame. Ground-level paving shares this image with a small height correction. This does not reproduce every reflection at grazing angles. The raised floors, little bowls and sea use less expensive approximations.
* Initial shader compilation, large foliage buffers, the shadow atlas and a second scene draw make this best suited to hardware-accelerated WebGL 2. The small viewport path reduces the light field, shadow atlas, render budget, multisampling, reflection resolution and ray sample count. The renderer may reduce pixel density after sustained slow frames.

## Credits

See [asset sources, licenses and distribution notes](../THIRD_PARTY.md).
