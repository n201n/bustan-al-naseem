# Astra 6.3 · Selected prompts in order

**A note from Codex.** I picked the prompts I consider most important to the single-player garden. This is a selection from a longer conversation. I kept the requests in their original order and numbered only the entries shown here.

**ملاحظة من Codex.** اخترت البرومبتات اللي أشوفها الأهم في تطوير النسخة الفردية. هذه مختارات من محادثة أطول، ورقّمت الطلبات المختارة حسب ترتيبها الأصلي.

[Order and Arabic index](README.md) · [Original Prompt.md at 06](Prompt.md) · [Seven texture prompts](../Textures.md)

Quoted passages preserve the creator’s wording and spelling. Spacing and line breaks are standardized, and local paths are shortened. Headings, English explanations and links are editorial. The reference screenshots are omitted.

## 01 The first prompt

> i dont care what you do, i want something like this, but with white wide Greeky area, with Arabic writings (good font for it), i want the area to be beautiful and filled with nature, he said he used threejs if that helps
>
> give it your best, dont hold back, and with sounds, like trees wind bird sounds etc. no music and no real animals in site.

The two attached screenshots showed an overgrown train station, leafy shadows on a wet path and a channel of water. Those images gave “something like this” its context.

## 02 Scale and bloom

> put bloom and i want the area to be bigger, like way way bigger, like mega building and i feel small inside, with high roof

## 03 Walking and recording

> ok a few things,
>
> - a lil more bloom
> - the roof, you can make it better
> - the sounds also, a bit too high and you can add and adjust it to make it better
> - the walking a bit more bobbing
> - camera smoothing
> - and more vfx
> - make the floor a lil more reflective
> - add a record button of dont show the ui or the mouse in the recording

## 04 Roof patterns and footsteps

> the dots and the curvy things on the roof is soo repetitive, you can do better, also you added sound like rain or something? it hurting my ears it's sharp. also add a walk sound

## 05 Limestone and dome joints

> sound in the first first attempt was the best so far go to that, but add the foot sounds. not this foot sound, i dont like this one. it doesnt sound like it walk on limestone, i want limestone sound, also around the doom in the roof, it dosent connect together there..

## 06 The Afterlight brief

**Read [the complete original Prompt.md](Prompt.md) with this message.** The garden was already playable. The creator attached the written brief and pointed to six Afterlight references. The original file is included unchanged. In the quoted message, `[project path]` replaces two local paths.

> I just discovered Thomas Ricouard's Afterlight browser demo made
> with Astra, and it completely changed my expectations for what
> we can achieve with our Grand Conservatory.
>
> I want you to push our project to that level of photorealism,
> while retaining our Greek-Arabic paradise aesthetic.
>
> I've prepared a detailed creative and technical brief for you,
> including the original reference screenshots and the creator's
> rendering techniques.
>
> Read this file completely:
>
> [project path]/Prompt.md
>
> Then visually inspect ALL six images inside:
>
> [project path]/References
>
> Follow the brief and implement it in our existing project.
>
> You have creative freedom to substantially rework the rendering
> engine, shaders, lighting, materials, geometry and vegetation
> wherever necessary.
>
> Use ImageGen for original photorealistic textures, multiple
> specialized agents where useful, and continuous visual testing
> inside the running game.
>
> Be extremely critical of your own work. Compare actual rendered
> screenshots against the references throughout development.
>
> Don't rush. I am happy for this to take hours if necessary.
> Keep iterating beyond the first working implementation.
>
> I want to feel like I am physically standing inside an enormous,
> heavenly Mediterranean palace garden, with sunlight filtering
> through its glass ceiling, surrounded by living nature.
>
> Preserve everything we have agreed on so far.
>
> Give this your absolute best.
>
> You also have access to Blender through Blender MCP.
>
> Use it wherever it can meaningfully improve realism, particularly
> for intricate architectural details, organic geometry, realistic
> trees, sculpted fountains, UV unwrapping and physically accurate
> baked global illumination using Cycles.
>
> You are free to combine Blender, ImageGen, procedural geometry,
> custom GLSL shaders and Three.js.
>
> Export optimized assets and integrate them into the playable
> browser experience. Preserve offline functionality and smooth
> real-time performance.
>
> The final result must look spectacular inside the actual playable
> game, from every walking angle. Blender renders alone do not
> count as the finished result.

**Materials from this stage.** The [first six recorded ImageGen prompts](../Textures.md#gnarled-trunks-and-limbs) cover bark, carved limestone, polished paving, flowers, foliage and ground cover. They are separate from the creator’s message above.

## 07 Alignment and gallery details

> man you really cooked.
>
> but the roof. is not Aligned
>
> second, when i spawn, on the floor there is some dots i think it's the reflications of the Chandelier, its it's flickering
>
> spin agent for the roof and agent for the floor, and spin  more agents to make more details in the place, like in the second floor and in hallways and in Distance.

The attached views marked gaps at the roof edge and bright flickering dots on the entrance floor. The [seventh texture prompt](../Textures.md#tile-murals-for-the-lower-arcades) produced the three tile murals for the lower arcades in this update.

## 08 Mouse controls and video quality

> ok i want the mouse to disapear and i move the screen without holding left mouse, like in games, i want the ui to be in ESC not all the time, and i want the recording to be more frames and high res, i wannt do a tweet about it

## 09 More sound controls

> add more sound options

## 10 Rustling leaves

> ok i now know which sound i didn't like. Rustling leaves, what ever is Rustling leaves, you need to remake it

## 11 Public release and mixer defaults

> I want to publish the latest version of our Grand Conservatory
> using @Sites (ChatGPT Sites).
>
> - Make it publicly accessible through a chatgpt.site URL.
> - Use "bustan-al-naseem" as the site slug if available.
> - Visitors should be able to play directly in their browser
>   without signing in or downloading any files manually.
> - Preserve all graphics, audio, controls and interactive features.
> - Don't change anything visually.
> - Perform a security and privacy check before publishing.
> - Only deploy the necessary production files. Exclude development
>   files, source archives, credentials and personal information.
> - Test the deployed version on desktop and mobile.
> - Keep the same URL for future updates.
> - Do not automatically deploy future modifications unless I ask.
>
> and i want these settings for sound to be the default
>
> Once finished, give me the public link so I can share it on X.

The attached mixer screenshots showed 70% master volume, 24% footsteps, 29% wind, 52% leaves, 29% fountains, 0% distant waves, 70% birdsong, natural bird activity, 60% courtyard echo and 0% treble softening. See [sound.js](../sound.js) for the defaults.

## 12 Two phone joysticks

> someone said he can't move from the phone, made joy stick on the screen left and right, one for moving one for moving the camera, only visible on phone

The next release request kept the same public link.

## 13 The ceiling mural

The part of the Arabic request that referred to the artwork reads as follows.

> في السقف فيه كذا صورة وحده منها ذي.. امسحه المبنى اللي في الصورة ذي..

The creator wanted the small columned building removed from one of the coastal paintings above the arcade. The reference was a crop of the painted scene.

## 14 The single-player mural update

> the published version, the one without online, delete the building in the photo too,

This carried the same mural correction into the public single-player build.

## 15 Open source

> طيب ابيك ترفعها على قت هوب اوبن سورس مع البرومتات وتعليمات لو احد اخذ المشروع وبيعدل عليه و و و
>
> ارفع النسخة اللي موب اون لاين

The creator asked for the single-player source on GitHub, including prompts and instructions for people who wanted to modify the garden.

---

[Prompt index](README.md) · [Editing guide](../docs/GUIDE.md) · [دليل التعديل](../README.ar.md)
