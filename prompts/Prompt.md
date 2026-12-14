# The Grand Conservatory · بستان النسيم

I want a major leap in the photorealism of our existing playable Three.js conservatory. Work directly on the latest version in our project, preserve a working checkpoint, and implement the improvements. Keep going through rendering, visual critique, revisions and playtesting.

Open the six PNGs in the `References` folder beside this file before starting. These are my references from Thomas Ricouard’s Afterlight post on X. Study the light in 01 and its reverse angle in 02, the translucent foliage in 03 and the view from shade in 04. The last two show the creator’s engineering notes. Choose techniques that work for our scene. Keep our own architecture, assets and mood.

## The moment I want to experience

I’m standing under a cool, shaded arcade. An old olive trunk frames the view. A breeze turns the leaves silver. Across the marble, a diagonal patch of late-afternoon sunlight catches the edge of the first fountain. I can see the blue Arabic banners reflected in the water. As I step into the light and look up, the chandelier gives me a sense of how impossibly high the dome is. When I turn around, I can see the shaded spot I just left.

Make that walk possible in free exploration. Keep the immense scale, bright white Greek stone, restrained gold, correctly joined Arabic calligraphy, lush Mediterranean planting, open glass vault and sea views. This is a peaceful, lovingly maintained garden. Keep the recent roof improvements and avoid repeated decorative dots and curls.

## Work in this order

1. **Prove the lighting first.** Capture the current route at standing eye height. Start with the arcade, first pool and adjoining path. Try several lower sun angles and compare the actual renders with bloom off. Look for long, legible shadows from arches and foliage, warm light grazing the column flutes, cooler sky fill and soft reflected light under the arches. Keep detail in white stone. Once the scene works without glow, restore the adjustable bloom so it catches sunlit edges, water glints and lamps.

2. **Make the light agree everywhere.** In the version reviewed, `world.js` sets the sun and hemisphere light, while `horizon.js`, `bloom.js`, `atmosphere.js` and `pool.js` contain separate sun directions. Verify the latest source and drive them from one shared direction. Check fountain highlights too. Refit the cached shadow coverage for the entire hall at the new angle. Keep the existing HDR, ambient occlusion, volumetric shafts and planar reflections where effective. Replace uniform fill with spatially varying indirect light. Test baked diffuse bounce on the static architecture using lightmaps or probes, with a lighter fallback. Let pale stone, greenery and water subtly tint nearby surfaces. Keep shafts visible only where light passes through openings and mist.

3. **Give materials a close-up pass.** Inspect `core.js` and `pool.js`. Give honed columns, polished paving, brushed brass, glazed inlay and woven banners distinct responses to light. Add fine stone grain, variation between slabs, beveled edges that catch the sun, shallow joints and local roughness. Let damp marble near splashes reflect more sharply than dry marble. Preserve the blue border and floor detail beneath reflections.

4. **Fix the glowing fountain jets.** In `fountain.js`, make streams transparent enough to see the darker garden through them. Narrow and break the flow into droplets as it falls. Tie glints to light and view direction. Where water lands, align the spray, expanding ripples and subtle wet marks. Watch the fountain from the shade and from behind it.

5. **Break the repetition at eye level.** Give the nearest olive a sculptural, twisted trunk with visible branching, canopy gaps and silvery leaf undersides. Vary cypress silhouettes, vine lengths and planting density. Leave some quiet stretches of stone. Set a few petals in joints and along the waterline. Check that roots, grass and flowers meet their beds naturally. Use original texture maps where they help. Keep the world genuinely three-dimensional from every angle.

## How to judge the result

Compare matching before-and-after views from the entrance sign, shaded arcade, fountain edge, upper gallery, dome and sea terrace. After the first pass, name the three most distracting signs of computer graphics, fix them and recapture the same views. Carry the successful treatment through the whole conservatory. Walk the route in reverse and check motion for shimmer, popping, light leaks, washed-out marble and reflections that slide.

Preserve walking, running, camera smoothing and bob controls, touch input, guided tour, interactive ripples, fullscreen and clean recording without UI or cursor. Keep gentle footsteps synchronized with movement, soft wind, distant birdsong and positional water. No sharp rain-like hiss, music or visible animals.

Keep the offline browser build playable. Test desktop and mobile layouts, measure frame rate on the available hardware, and report the test conditions. Deliver the updated HTML, editable source, a short unedited real-time walkthrough and the matched comparison images. Tell me which lighting is baked, which runs live and what limitations remain.
