# أفكار للتعديل · Extension prompts

هذه طلبات جديدة جاهزة للنسخ. اختر لغة واحدة ومهمة واحدة. اتّبع [دليل البناء](../docs/GUIDE.md) لتجهيز المشروع. افحص ملف اللعبة الناتج بعد كل تعديل.

These are new prompts. Pick one task in either language. Follow the [build guide](../docs/GUIDE.md) to prepare the project and check the built game after each change.

## 1. لافتة ظلّ الزيتون · An Arabic sign

### العربية

> غيّر نص اللافتة المعلّقة عند `s = -1` و`z = 40` في `banners.js` إلى «ظِلُّ الزَّيْتُونِ». أبقِ عنوان اللعبة واللافتات الأخرى وأبعاد اللوح وحامله كما هي. استخدم دالة `sign` في `signs.js` بخط عارف رقعة واتجاه الكتابة من اليمين إلى اليسار. إذا لامس التشكيل الإطار، اضبط توزيع النص على هذه اللافتة وحدها.
>
> شغّل `npm test` ثم افتح اللعبة المبنية دون اتصال. اقترب من اللوح من جهة المدخل وقارن لقطة قبل التعديل وأخرى بعده. تأكّد من وضوح الشدّات والحركات واتصال الحروف في مواضعها، ومن بقاء اسم بُستان النَّسيم في القائمة.

### English

> Change the hanging sign at `s = -1`, `z = 40` in `banners.js` to “ظِلُّ الزَّيْتُونِ”. Preserve the game title, other signs, plaque size and bracket. Use the existing right-to-left `sign` renderer in `signs.js` with Aref Ruqaa. If the diacritics touch the frame, adjust text layout for this plaque alone.
>
> Run `npm test` and open the built game offline. Walk toward the plaque from the entrance and compare matching before and after captures. Check the letter joins, shaddas and vowel marks. Confirm the menu still says بُستان النَّسيم.

## 2. هدوء تحت الأشجار · A quieter sound preset

### العربية

> أضف خيارًا باسم Olive shade وقيمة `shade` إلى `#preset` في `index.html`، وأضف إلى `profiles` في `mixer.js` القيم `wind=20, trees=43, water=18, birds=54, activity=0, sea=0, feet=22, echo=32, soft=42`. اترك مستوى الصوت العام بيد المستمع وحافظ على `defaultMix` في `sound.js`.
>
> شغّل `npm test`. في اللعبة اضبط الصوت العام على ٣٧٪ والرياح على ١١٪ ثم اختر Olive shade. تحقّق من بقاء الصوت العام عند ٣٧٪، ومن استعادة الخيار بعد إعادة التحميل عند توافر التخزين المحلّي. ارجع إلى Custom mix وتحقّق من عودة الرياح إلى ١١٪. جرّب الكتم ثم إلغاءه، وتأكّد أن Reset يعيد الإعدادات الأصلية، ومنها الصوت العام ٧٠٪ والخطوات ٢٤٪.

### English

> Add an Olive shade option with value `shade` to `#preset` in `index.html`. Add it to `profiles` in `mixer.js` using `wind=20, trees=43, water=18, birds=54, activity=0, sea=0, feet=22, echo=32, soft=42`. Leave master volume under listener control and preserve `defaultMix` in `sound.js`.
>
> Run `npm test`. In the game, set master to 37% and wind to 11%, then choose Olive shade. Check that master stays at 37% and the preset survives reload when local storage is available. Switch back to Custom mix and confirm wind returns to 11%. Test mute and unmute. Check that Reset restores all defaults, including 70% master and 24% footsteps.

## 3. من الظل إلى النافورة · An 18-second guided walk

### العربية

> أضف جولة باسم From shade to water إلى مجموعة Guided walks في `#places` داخل `index.html`. في `route.js` ابنِ مسارًا مستقلًا باستخدام `itinerary`. ابدأ بنسخة من أول ست وضعيات في `oliveTrack` ومدّد توقيتها بالتناسب حتى تنتهي عند الثانية ١٨ بالضبط. اجعل الكاميرا تهدأ عند حافة الحوض وتستقر على النافورة. حافظ على ترتيب القيم `[seconds, x, y, z, yaw, pitch, fov]`، والزاويتين بالراديان ومجال الرؤية بالدرجات.
>
> اربط الخيار في معالج `places` في `walk.js`. احصر تموّجات الماء التلقائية في الجولات التي تستخدمها حاليًا. شغّل `npm test` وجرّب الجولة من القائمة على سطح المكتب والهاتف. راجع المشهد عند البداية ومنتصف الجولة ونهايتها. تأكّد من خلوّ المسار من العوائق ومن توقّف الخطوات عند السكون. قاطع الجولة بالمشي ثم جرّب الجولات الأصلية بمفاتيح T وG وJ. اذكر أي اختبار تعذّر تنفيذه.

### English

> Add From shade to water under Guided walks in `#places` in `index.html`. In `route.js`, build an independent route with `itinerary`. Copy the first six poses of `oliveTrack` and scale their timestamps proportionally to end at exactly 18 seconds. Ease to a stop at the pool edge with the fountain in view. Keep the pose format `[seconds, x, y, z, yaw, pitch, fov]`, with yaw and pitch in radians and field of view in degrees.
>
> Wire the option into the `places` handler in `walk.js`. Limit scripted ripples to the existing tours that already use them. Run `npm test` and try the new route from the menu on desktop and phone. Inspect the start, midpoint and end. Check for clipping and confirm footfalls stop when the camera comes to rest. Interrupt the tour by walking and verify the original T, G and J controls. Report any checks you could not perform.
