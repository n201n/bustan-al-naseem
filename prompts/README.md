# بُستان النَّسيم · Astra 6.3 · Selected prompts

**Selection by Codex.** I chose the prompts I think most shaped the single-player garden, from the first visual idea through the open-source release. This is a selection from a longer conversation. The numbers follow the order the selected requests arrived. Other messages are omitted.

**مختارات Codex.** اخترت الطلبات اللي أشوفها الأهم في تطوير بُستان النَّسيم الفردي، من أول فكرة إلى نشر المصدر. هذه مختارات من محادثة أطول. الأرقام توضّح ترتيب الطلبات المختارة، وبعض الرسائل ما أدرجتها.

## 01 · أول برومبت · The first prompt

> i dont care what you do, i want something like this, but with white wide Greeky area, with Arabic writings (good font for it), i want the area to be beautiful and filled with nature, he said he used threejs if that helps
>
> give it your best, dont hold back, and with sounds, like trees wind bird sounds etc. no music and no real animals in site.

[Read the selected messages in order](history.md) · [اقرأ البرومبتات بالترتيب](history.md)

The first message came with two images of an overgrown train station. The garden was already playable by **06**, when the creator supplied the [original `Prompt.md` file](Prompt.md) and six Afterlight references.

بدأ المشروع بصورتين لمحطة قطار غطّتها النباتات. عند الطلب **06** كان البستان جاهزًا للتجوّل، وأرفق صاحب المشروع [ملف `Prompt.md` الأصلي](Prompt.md) مع ست صور مرجعية من Afterlight.

## Reading order · ترتيب القراءة

| # | Open the message | الموضوع |
| --- | --- | --- |
| 01 | [The first prompt](history.md#01-the-first-prompt) | الفكرة الأولى |
| 02 | [Scale and bloom](history.md#02-scale-and-bloom) | ضخامة المبنى وارتفاع السقف |
| 03 | [Walking and recording](history.md#03-walking-and-recording) | حركة الكاميرا والانعكاسات والتسجيل |
| 04 | [Roof patterns and footsteps](history.md#04-roof-patterns-and-footsteps) | زخرفة السقف وصوت الخطوات |
| 05 | [Limestone and dome joints](history.md#05-limestone-and-dome-joints) | الحجر الجيري واتصال القبّة بالسقف |
| 06 | [The Afterlight brief](history.md#06-the-afterlight-brief) · [Prompt.md](Prompt.md) | تطوير الواقعية وملف التوجيه |
| 07 | [Alignment and gallery details](history.md#07-alignment-and-gallery-details) | محاذاة السقف والانعكاسات وتفاصيل الأروقة |
| 08 | [Mouse controls and video quality](history.md#08-mouse-controls-and-video-quality) | الماوس والقائمة وجودة التسجيل |
| 09 | [More sound controls](history.md#09-more-sound-controls) | خيارات إضافية للصوت |
| 10 | [Rustling leaves](history.md#10-rustling-leaves) | إعادة تصميم حفيف الأوراق |
| 11 | [Public release and mixer defaults](history.md#11-public-release-and-mixer-defaults) | النشر العام وإعدادات الصوت الافتراضية |
| 12 | [Two phone joysticks](history.md#12-two-phone-joysticks) | عصا الحركة والكاميرا على الجوال |
| 13 | [The ceiling mural](history.md#13-the-ceiling-mural) | تعديل لوحة السقف |
| 14 | [The single-player mural update](history.md#14-the-single-player-mural-update) | تطبيق التعديل على النسخة الفردية |
| 15 | [Open source](history.md#15-open-source) | نشر الكود والبرومبتات |

## Seven ImageGen prompts · برومبتات الخامات السبعة

The table follows the recorded asset order in [Textures.md](../Textures.md) and the saved project versions. The first six maps were in the realism build. The tile murals arrived with the next gallery update. Exact ImageGen request times are unavailable.

الترتيب هنا حسب سجل الخامات والنسخ المحفوظة من المشروع. ظهرت أول ست خامات في مرحلة تحسين الواقعية، ثم أضيفت الجداريات في مرحلة الأروقة. توقيت إرسال كل طلب توليد غير متوفّر.

| Order | Stage | الخامة | Prompt | File |
| --- | --- | --- | --- | --- |
| 1 | 06 | لحاء الزيتون | [Bark](../Textures.md#gnarled-trunks-and-limbs) | `olivebark.jpg` |
| 2 | 06 | الحجر الجيري | [Carved limestone](../Textures.md#honed-columns-carved-limestone-and-roughness-variation) | `calcite.jpg` |
| 3 | 06 | بلاط الممرات | [Polished paving](../Textures.md#polished-paving-and-fine-veins) | `thassos.jpg` |
| 4 | 06 | الأزهار | [Flowers](../Textures.md#bougainvillea-star-jasmine-lavender-and-daisies) | `blossoms.webp` |
| 5 | 06 | أوراق النباتات | [Foliage](../Textures.md#myrtle-ivy-airy-grasses-and-ferns) | `fronds.webp` |
| 6 | 06 | تربة الأحواض | [Ground cover](../Textures.md#ground-cover-and-planting-margins) | `humus.jpg` |
| 7 | 07 | الجداريات الخزفية | [Tile murals](../Textures.md#tile-murals-for-the-lower-arcades) | `majolica.webp` |

The project includes the finished maps. The private reference paths and third-party screenshots are omitted. For comparison, use the in-game views of the [entrance](../docs/images/garden.jpg), [dome](../docs/images/dome.jpg) and [gallery](../docs/images/gallery.jpg).

## New examples · أمثلة جديدة

These were written for readers of this repository after development. They sit outside the historical sequence.

الأمثلة التالية كُتبت بعد التطوير لمساعدة من يريد التعديل، وهي خارج الترتيب التاريخي.

- [Reconstructed single-player brief · صياغة تجمع قرارات التصميم](recreate.md)
- [Three bilingual editing prompts · ثلاثة أمثلة للتعديل بالعربي والإنجليزي](extensions.md)
- [Build guide](../docs/GUIDE.md) · [دليل التعديل بالعربية](../README.ar.md)
