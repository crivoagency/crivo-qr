# QRCo Private System (CLADx)

**Package version: 2.0.0**

تحديث محدد مبني على الحزمة المستقرة v1.1.7. تم الحفاظ على بنية Cloudflare Pages وواجهات API الحالية، مع إضافة واجهة إدارة موسعة وأنواع QR إضافية وتتبع المسح.

## إصلاحات وتحسينات 1.1.8

- إصلاح خطأ نطاق المتغيرات في مسار `/go/:id` الذي كان يتسبب في Worker Error 1101 عند تجهيز إعادة التوجيه.
- جعل فشل تسجيل إحصاءات المسح لا يوقف التوجيه، مع التعامل الآمن مع أخطاء قراءة إعدادات QR من KV.
- دعم توجيه الأنواع المباشرة (الرابط والهاتف والبريد وواتساب) وصفحات QR العامة، مع اختبار جميع الأنواع الاثني عشر.
- تحويل تحليلات المسح إلى تجميع شهري، وإضافة فلاتر المدة ونوع QR وتصدير CSV.
- تحديث رسم الاستخدام حسب نوع QR ليعرض بيانات شهرية، مع توافق ألوان الرسم مع الوضع الداكن والفاتح.
- إضافة عنوان QRCo System أعلى شاشة الدخول، وضبط أنماط QR الافتراضية ومعاينات الصفحات العامة ومواقع زر الحفظ العائم.

## المزايا المضافة في 1.1.0

- شاشة دخول ممتدة ومتجاوبة: شعار CLADx في الهيدر، رسم توضيحي QR، تبديل اللغة واللون، وتذييل QRCo Developed by CLADx.
- شعار `logo.webp` في القائمة الجانبية، قائمة سفلية للهاتف، إغلاق القائمة بالنقر خارجها، وقائمة حساب جانبية.
- أحدث ثلاثة رموز في Overview، ومكتبة كاملة مع بحث وتعديل ونسخ وحذف وتفعيل/إيقاف.
- أنواع QR: Link وPhone وText وBank وApp وSmart map وVideo AD وPayments وBio links.
- معرّف قصير مقترح من اسم QR بحروف لاتينية مع أربعة أرقام، ويمكن تخصيصه.
- إعدادات ألوان مستقلة للنقاط وإطار وعلامة مركز نقاط QR والخلفية، خلفية شفافة، أنماط متعددة، وخيارات شعار وحجم.
- تنزيل PNG وSVG وWEBP وPDF ومشاركة الرابط مع عنوان QR.
- معاينة صفحة Multi Payments لحظيًا؛ عمود واحد على الهاتف وعمودان على الكمبيوتر.
- صفحات عامة للبيانات البنكية وMulti Payments وVideo AD وApp وSmart map، مع شعار CLADx وتذييل Provided by CLADx.
- تتبع زيارات روابط QR وإحصاءات إجمالية حسب النوع، وتنبيهات للمسح ومراحل 50 و100 و500 و1000 و5000.
- Backup now يجمع بيانات KV والتخزين المحلي، واستعادة من نسخة الاستضافة، مع الاستيراد والتصدير.
- `manifest.json` وService Worker لتسهيل تثبيت الواجهة باسم QRCo.

## أنواع الوجهات

- **Link:** يوجّه مباشرة إلى رابط HTTP أو HTTPS.
- **Phone:** يفتح تطبيق الاتصال برقم الهاتف.
- **Text:** يعرض النص ويحاول نسخه تلقائيًا، مع زر نسخ يدوي احتياطيًا؛ المتصفحات قد تمنع النسخ التلقائي دون تفاعل.
- **Bank details:** صفحة بيانات مع زر نسخ لكل حقل.
- **App:** يختار Apple App Store أو Google Play أو Other devices حسب نوع الجهاز، ثم يستخدم أول رابط صالح كخيار احتياطي.
- **Smart map:** يطلب إذن الموقع ويختار أقرب فرع من الفروع التي تحتوي على إحداثيات؛ عند رفض GPS أو عدم توافر إحداثيات يستخدم أول فرع.
- **Video AD:** صفحة متجاوبة تعرض تضمين الفيديو مع تشغيل تلقائي صامت ومحاولة تشغيل فوري.
- **Multi Payments:** صفحة روابط دفع، عمود واحد على الهاتف وعمودان على الشاشات الأكبر.

## ملاحظات مهمة حول منصات الفيديو والمتصفح

لا يمكن للتطبيق ضمان إزالة إعلانات YouTube أو Facebook أو Instagram أو TikTok؛ الإعلانات وسياسات العرض تتحكم فيها المنصة نفسها. كذلك قد تمنع المنصة تضمين بعض الفيديوهات أو تتطلب تسجيل دخول، وقد تمنع أنظمة الهاتف التشغيل التلقائي بالصوت. التطبيق يطلب التشغيل التلقائي الصامت حيث تسمح المنصة والمتصفح، مع إبقاء عناصر التحكم عند استخدام ملف فيديو مباشر.

## النشر على Cloudflare Pages

1. ارفع ملفات `public` و`functions` إلى جذر مستودع GitHub.
2. استخدم Framework preset: `None`، وBuild command: `exit 0`، وBuild output directory: `public`.
3. ملف `wrangler.toml` غير مرفق عمدًا في هذه الحزمة لحماية إعدادات الربط الحالية. احتفظ بملف `wrangler.toml` الموجود في مستودعك كما هو، ولا تحذفه أو تستبدله. **لا تستبدل Namespace ID الحقيقي ولا تحذف إعداد `[[kv_namespaces]]` الذي ربطت به KV.**
4. يجب أن يكون اسم الـ KV binding هو `QR_KV`.
5. احتفظ بأسرار Cloudflare الحالية `ADMIN_PASSWORD` و`SESSION_SECRET` كما هي.
6. نفّذ Deploy جديدًا بعد رفع الملفات.

## بيانات التحليلات والتنبيهات

- كل طلب ناجح إلى `/go/:id` يسجل حدث مسح في KV مع اسم الرمز ونوعه والوقت وفئة الجهاز والبلد عند توفره ومرجع الصفحة السابقة إن وُجد.
- لا يتم تخزين عنوان IP في سجل المسح.
- يتم إنشاء إشعار لكل مسح، وإشعار إضافي عند بلوغ 50 و100 و500 و1000 و5000 مسح للرمز.
- بيانات السجل والتنبيهات محفوظة في KV دون مدة انتهاء محددة في هذا الإصدار. راجع استهلاك KV وسياسات الاحتفاظ عند ارتفاع حجم الاستخدام.
- عداد المسح مبني على قراءة ثم كتابة KV، لذلك قد لا يكون دقيقًا تمامًا عند وصول عدد كبير من المسحات المتزامنة في اللحظة نفسها؛ KV ليست قاعدة بيانات معاملات ذرية.

## النسخ الاحتياطي

- `Backup now` يدمج سجلات السحابة والتخزين المحلي، ويحفظ النسخة في KV والمتصفح.
- `Restore from hosting` يستعيد آخر نسخة سحابية إلى KV والتخزين المحلي.
- يمكن أيضًا تنزيل نسخة JSON أو استيراد نسخة سابقة.
- استخدم النسخ الاحتياطي قبل أي تحديث أو تعديل جماعي.

## ملفات الهوية

- `assets/logo.webp`: شعار CLADx الكامل.
- `assets/cladx-mark.webp`: العلامة المختصرة القديمة.
- `assets/qr-cladx-logo-icon.webp`: شعار منتصف QR.
- `assets/favicon.webp`: favicon لوحة التحكم وشاشة التحميل.
- `assets/favicon-512.webp`: أيقونة تطبيق PWA.
- `assets/avatar.webp`: favicon وصورة المشاركة للصفحات العامة، وصورة الحساب.
- `assets/hero-section.webp`: الرسم التوضيحي في شاشة تسجيل الدخول.
- `assets/notifications.webp`: رمز الإشعارات.

## تحقق ما بعد النشر

1. سجل الدخول.
2. أنشئ QR من كل نوع على حدة، وتأكد من ظهور الرابط المختصر وحفظه في KV.
3. افتح `/go/<id>` من جهاز آخر وتحقق من الوجهة.
4. افتح Overview وتحقق من ظهور الإحصاءات بعد المسح.
5. تحقق من وصول إشعار للمسح.
6. اختبر Backup now ثم Restore from hosting.
7. اختبر التثبيت من قائمة المتصفح على الهاتف؛ ظهور اقتراح التثبيت يعتمد على دعم المتصفح وشروطه.


## v1.1.2 — targeted fixes
- Fixed QR type switching by retaining the selected type and unsaved type-specific draft fields.
- New QR actions now open a clean create form; saved QR records return to the refreshed library.
- Preserved custom short-link IDs through type changes and on save.
- Added live destination-page previews for bank, app, video and multi-payment QR types above the QR preview.
- Added a transparent-background preview indicator and sticky desktop preview column.
- Added branded, distinct unavailable pages for paused and deleted QR records.


## v1.1.2 — focused refinements
- Added desktop-only hover QR preview beside edit actions; edit click remains unchanged.
- Enforced 30px interface radii while preserving square CLADx logo.webp assets.
- Set interface icons to 13px and adjusted QR download button spacing.
- Kept page previews above QR preview and removed nested preview scrolling.
- Reordered Overview so Scan analytics precedes Recent QR.
- Replaced account initial with favicon.webp and compact anchored menu.
- Added mobile-only language/theme controls in Settings and dynamic AR/EN, sun/moon controls.
- Added hosting connection status card and responsive backup grid.
- Expanded Arabic translations and RTL handling; payment page logo now always uses logo.webp.
- Added language switch to disabled/deleted QR destination pages.


## v1.1.2 — focused UI refinements

## v1.1.3 — QRCo Bio links and brand assets
- Desktop-only QR hover preview next to edit action; click still opens editor.
- Consistent 30px UI corners; logo.webp remains square-cornered.
- 13px icons and QR-download-only spacing.
- Page preview retained above QR preview; desktop sticky preview uses the page scroll only.
- Overview analytics moved above recent QR list.
- Compact favicon account menu; mobile-only settings toggles.
- Responsive backup cards with Cloudflare connection status.
- Desktop Create QR + and mobile QR + labels.
- Expanded Arabic/RTL strings and light palette; payment page always uses logo.webp.
- Branded disabled/deleted QR pages include language switch.


## v1.1.3 — QRCo Bio links and brand assets

- Added the singleton `Bio links` experience with fixed `/go/bio` ID, editable social platforms, four suggested social fields, four suggested link fields, live mobile preview, and public share action.
- Added Bio links to the accepted Cloudflare KV record types.
- Reused the same two-column desktop / one-column mobile link-card layout for Payments and Bio links; removed the payment continuation caption.
- Updated public page metadata and favicons to use `avatar.webp`; kept the dashboard favicon on `favicon.webp` and included `favicon-512.webp` in the install manifest.
- Updated QRCo naming, company-name defaults, type labels, URL normalization, drawer positioning, save-button visibility behavior, and public attribution.
- Added company name and default language/theme preferences to Settings.

Asset mapping from the three images attached to this update:
- `avatar.webp`: QRCo full mark.
- `favicon.webp` and `favicon-512.webp`: QRCo compact mark.
- `cladx-mark.webp`: supplied CLADx symbol.
- Existing `logo.webp` remains the CLADx wordmark used in page headers.


## v1.1.8 maintenance patch
- Restored the Smart Map branch editor fields (branch name, Google Maps URL, latitude, longitude) while retaining the existing `branches` data structure and save validation.
- Updated visible type names: Video AD / فيديو إعلاني, Bank / بنك, and Smart map / خرائط ذكية. Internal type keys remain unchanged for stored-record compatibility.
- Create mode keeps its Create QR action at the end of the form. Edit mode uses a separate floating Save control only while the original Save changes button is outside the viewport; the original bottom button remains Save changes. Floating placement mirrors the current language direction.


### QRCo v1.1.8
- Updated supplied visual assets and the start-screen illustration.
- Added server-backed default language and appearance preferences for public QR pages (`settings:public` in the existing `QR_KV` namespace).
- Public preferences use the existing `QR_KV` binding; no new Cloudflare binding or secret is required.


## v1.1.8 — focused visual, public-page and settings refinements
- Updated the supplied brand assets, QRCo splash/preloader mark and responsive login illustration.
- Updated PWA name and app icon to QRCo / favicon-512.webp.
- Added shared Cloudflare KV defaults for dashboard and public-page language/theme settings using the existing QR_KV binding.
- Removed the Developed by footer from public QR pages; retained Provided by CLADx.
- Added public share controls to Payments and Bank pages, and translated fixed public-page labels using the selected public language.
- Added horizontal QR shape/finder/logo pickers, seven options for each pattern family, and social-brand center-logo choices. The seventh QR-pattern option uses the library's supported circular QR shape.
- Added the Delete Cache control without deleting Cloudflare KV records.
- Kept the original QR records, routes, backup data and authentication secrets unchanged.


## v1.1.9 — requested refinements (26 items)
- Font Awesome upgraded 6.7.2 → 7.3.1 (loaded from jsDelivr `@fortawesome/fontawesome-free@7.3.1`; `index.html`, `public.html`, `/go/*` unavailable page, QR center-logo SVGs).
- Query strings bumped to `?v=1.1.9` so browsers refresh cached CSS/JS. Hard-refresh once after deploying.
- Login: "QRCo System / نظام QRCo" title above "Welcome back." (gradient on QRCo), centered on phones only.
- Floating Save, lock/delete icon buttons, light-mode drawer hover, red drawer ✕, light-mode cache buttons.
- Live page previews now render the real public page (`/public.html?preview=1`) in a phone-size, non-interactive frame, updated instantly.
- Wi-Fi public page: show/hide password eye; app type now opens a page (payment-style rows with OS icons); Pay ID rows copy the ID.
- Analytics: daily graph (UTC offset sent by the browser), default period = last month, filter button (desktop) / drawer filter (phone), usage-by-type columns, new stat-card illustrations. `/api/analytics` now returns `daily` (replaces `monthly`).
- Scannability card uses **jsQR 1.4.0** from jsDelivr for a real decode test at 512px and 160px.
- WhatsApp type accepts a number or `@username` (redirects to `https://wa.me/<username>`). Verify with a real username before printing codes.
- Public preloader text follows the public language (`?lang=` from `/go/` redirect, cached in localStorage).
- Session: expired tokens are detected on load, on tab focus/return and by timer; any 401 returns to the login screen.
No new environment variables or bindings are required (same `QR_KV`, `ADMIN_PASSWORD`, `SESSION_SECRET`).


## v2.0.0 — centralized branding and red palette
- Base: your uploaded v1.1.9 (including `.analytics-wall`, magenta `--chart-b`, new stat-card gradients, avatar sizes, new image assets).
- `.analytics-wall` corrected without changing the design: columns now `minmax(0,68fr) minmax(0,30fr)` (the old `68% 30%` + 20px gap overflowed the row) and the invalid `display:flow` on phones is now `display:block`.
- Usage by QR type is now a donut (pie) chart with legend and percentages, using the CLADx cyan/magenta/aqua shades (`--pie-1…12`, dark + light), hover to see each type; centered total.
- Create/edit: when a page-preview card sits above the QR preview card, the preview column rises as "QR appearance" moves through the top quarter of the screen, then the QR preview stays pinned at the top while you scroll the form, and the column scrolls away together with the form at the end (desktop only, via sticky `top`).
- Phone & tablet: account menu bottom row is three circular icon buttons (language, theme, scan). Scan opens a full-screen 70 % black layer with a clear square showing the camera, flash button (top right) and ✕ (top left). Links open in a new window; installed Android apps use an `intent://` hand-off to the default browser. Camera needs HTTPS.
- Language buttons everywhere show the Font Awesome `language` icon in `--cyan` (Font Awesome 7.3.1).
- Light mode: Experience type, QR pattern, Finder dots/frames, Center logo, and the library Type/Status cells now follow the light theme (dark unchanged).
- Version strings bumped to `?v=2.0.0` (index.html, public.html, service worker, preview iframe).


## v2.0.0 customization

Edit `public/brand-config.js` to change the company name; its temporary value is `Branda`. Edit the opening `:root` section of `public/styles.css` to change the complete interface palette and chart accents. The English and Arabic CLADx attribution footers are deliberately excluded from automatic branding replacement and remain unchanged.
