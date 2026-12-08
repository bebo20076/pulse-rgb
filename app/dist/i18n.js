/* =====================================================================
   Pulse RGB — translations (Arabic is the source language)
   T('arabic text', ...args) returns the text in the current language; {0}, {1} are replaced by args.
   To add a language: add its code to LANGS and a column to every entry.
   Missing entries fall back to Arabic (or to English for languages other than Arabic).
   ===================================================================== */
"use strict";
const LANGS = { ar: 'العربية', en: 'English', fr: 'Français' };
const DICT = {
  // ---- header / layout ----
  'Pulse RGB — تحكم إضاءة الكيبورد والماوس': ['Pulse RGB — keyboard & mouse lighting', 'Pulse RGB — éclairage clavier et souris'],
  'Pulse RGB — الإعدادات': ['Pulse RGB — settings', 'Pulse RGB — paramètres'],
  '— مزامنة الإضاءة': ['— lighting sync', '— synchro de l’éclairage'],
  '— البرنامج': ['— app', '— application'],
  'مكتبة الأنماط': ['Effect library', 'Bibliothèque d’effets'],
  'ابحث عن نمط...': ['Search effects...', 'Rechercher un effet...'],
  'إعدادات النمط:': ['Effect settings:', 'Réglages de l’effet :'],
  'السرعة': ['Speed', 'Vitesse'],
  'السطوع العام': ['Overall brightness', 'Luminosité globale'],
  'الحجم / الكثافة': ['Size / density', 'Taille / densité'],
  'اللون الأساسي': ['Primary color', 'Couleur principale'],
  'اللون الثاني': ['Secondary color', 'Couleur secondaire'],
  'الاتجاه': ['Direction', 'Direction'],
  'يسار ← يمين': ['Left → right', 'Gauche → droite'],
  'يمين ← يسار': ['Right → left', 'Droite → gauche'],
  'مصدر الصوت': ['Audio source', 'Source audio'],
  '🎤 مايك': ['🎤 Microphone', '🎤 Micro'],
  '🔊 صوت النظام': ['🔊 System audio', '🔊 Son du système'],
  'محيط الشاشة': ['Screen ambience', 'Ambiance écran'],
  '🖥️ اختر الشاشة': ['🖥️ Pick a screen', '🖥️ Choisir l’écran'],
  'لوحة الرسم الأصلية': ['Raw effect canvas', 'Canevas brut de l’effet'],
  'اكتب على الكيبورد والصفحة مفتوحة: أنماط "تموّج" و"خريطة الكتابة" تتفاعل مع ضغطاتك.': ['Type while the page is open: the typing effects react to your key presses.', 'Tapez pendant que la page est ouverte : les effets de frappe réagissent à vos touches.'],
  'المعاينة تعرض الألوان اللي يرسلها البرنامج للأجهزة فعلاً. تقدر تقفل الصفحة والإضاءة تكمل.': ['The preview shows the colors the app actually sends. You can close this page and the lighting keeps running.', 'L’aperçu montre les couleurs réellement envoyées. Vous pouvez fermer la page, l’éclairage continue.'],
  'اللغة': ['Language', 'Langue'],

  // ---- devices ----
  'الأجهزة': ['Devices', 'Appareils'],
  'تجريبي': ['beta', 'bêta'],
  'غير متصل. اقفل برنامج G HUB قبل التوصيل.': ['Not connected. Close G HUB before connecting.', 'Non connecté. Fermez G HUB avant de connecter.'],
  'غير متصل. اقفل موقع درايفر AULA قبل التوصيل.': ['Not connected. Close the AULA web driver before connecting.', 'Non connecté. Fermez le pilote web AULA avant de connecter.'],
  'توصيل الماوس': ['Connect mouse', 'Connecter la souris'],
  'توصيل الكيبورد': ['Connect keyboard', 'Connecter le clavier'],
  'فصل': ['Disconnect', 'Déconnecter'],
  'تبديل المنطقتين (لو اللوقو والـDPI معكوسين)': ['Swap zones (if logo and DPI are reversed)', 'Inverser les zones (si logo et DPI sont inversés)'],
  'حفظ لون ثابت': ['Save static color', 'Enregistrer une couleur fixe'],
  'يوقف البث ويحفظ لون ثابت في ذاكرة الكيبورد': ['Stops streaming and saves a static color in the keyboard', 'Arrête la diffusion et enregistre une couleur fixe dans le clavier'],
  'بث الأنماط المتحركة للكيبورد': ['Stream animated effects to the keyboard', 'Diffuser les effets animés vers le clavier'],
  'اختبار:': ['Test:', 'Test :'],
  'أحمر': ['Red', 'Rouge'],
  'أخضر': ['Green', 'Vert'],
  'أزرق': ['Blue', 'Bleu'],
  'Esc فقط': ['Esc only', 'Échap seule'],
  'الصف الأول': ['Top row', 'Première rangée'],
  'إيقاف الاختبار': ['Stop test', 'Arrêter le test'],
  'تحديثات في الثانية': ['Updates per second', 'Mises à jour par seconde'],
  'الشريط الخلفي': ['Side light strip', 'Bande lumineuse latérale'],
  'مطفي': ['Off', 'Éteint'],
  'قوس قزح': ['Rainbow', 'Arc-en-ciel'],
  'دورة ألوان': ['Color cycle', 'Cycle de couleurs'],
  'ثابت': ['Static', 'Fixe'],
  'تنفّس': ['Breathing', 'Respiration'],
  'ارتداد': ['Bounce', 'Rebond'],
  'متعدد الألوان': ['Multicolor', 'Multicolore'],
  'السطوع': ['Brightness', 'Luminosité'],
  'يتبع نمط الكيبورد تلقائياً': ['Follow the keyboard effect automatically', 'Suivre automatiquement l’effet du clavier'],
  'مزامنة الشريط من الكيبورد نفسه (تجريبي)': ['Let the keyboard sync the strip itself (experimental)', 'Laisser le clavier synchroniser la bande (expérimental)'],
  'تطبيق على الشريط': ['Apply to strip', 'Appliquer à la bande'],
  'مستكشف HID (للهندسة العكسية)': ['HID explorer (reverse engineering)', 'Explorateur HID (rétro-ingénierie)'],
  'السجل': ['Log', 'Journal'],
  'إرسال خام': ['Raw send', 'Envoi brut'],
  'توصيل أي جهاز': ['Connect any device', 'Connecter un appareil'],
  'إرسال': ['Send', 'Envoyer'],
  'عرض الـCollections': ['Show collections', 'Afficher les collections'],
  '📋 نسخ السجل': ['📋 Copy log', '📋 Copier le journal'],
  'تم النسخ ✓': ['Copied ✓', 'Copié ✓'],
  'ما قدرت أنسخ، حدد السجل وانسخه يدوياً': ['Could not copy — select the log and copy it manually', 'Copie impossible — sélectionnez le journal et copiez-le'],
  'مسح السجل': ['Clear log', 'Effacer le journal'],
  'سجّل إطارات الإضاءة': ['Log lighting frames', 'Journaliser les trames'],
  'خيارات': ['Options', 'Options'],
  'تشغيل الإضاءة': ['Lighting on', 'Éclairage activé'],
  'التشغيل مع ويندوز': ['Start with Windows', 'Démarrer avec Windows'],
  'أنماط الكتابة تتفاعل في كل البرامج': ['Typing effects react in every app', 'Les effets de frappe réagissent dans toutes les applis'],

  // ---- device status (app) ----
  'متصل: {0}': ['Connected: {0}', 'Connecté : {0}'],
  'غير موصول': ['Not plugged in', 'Non branché'],
  'انفصل': ['Disconnected', 'Déconnecté'],
  'مشغول: {0}': ['Busy (another program is using it): {0}', 'Occupé (un autre programme l’utilise) : {0}'],
  'خطأ: {0} (اقفل G HUB)': ['Error: {0} (close G HUB)', 'Erreur : {0} (fermez G HUB)'],
  'غير متصل': ['Not connected', 'Non connecté'],
  'خطأ في effects.js (البرنامج يكمل بالنسخة القديمة): {0}': ['Error in effects.js (the app keeps using the previous version): {0}', 'Erreur dans effects.js (l’application garde la version précédente) : {0}'],

  // ---- log messages (web version) ----
  'جاهز. اختر نمط، ثم وصّل الماوس.': ['Ready. Pick an effect, then connect your devices.', 'Prêt. Choisissez un effet, puis connectez vos appareils.'],
  'لا يوجد صوت في المصدر المختار. في Chrome فعّل "مشاركة صوت النظام".': ['The chosen source has no audio. In Chrome, enable "Share system audio".', 'La source choisie n’a pas de son. Dans Chrome, activez « Partager l’audio du système ».'],
  'تم تشغيل مصدر الصوت ✓': ['Audio source started ✓', 'Source audio démarrée ✓'],
  'فشل الصوت: {0}': ['Audio failed: {0}', 'Échec audio : {0}'],
  'تم التقاط الشاشة ✓': ['Screen captured ✓', 'Écran capturé ✓'],
  'فشل التقاط الشاشة: {0}': ['Screen capture failed: {0}', 'Échec de la capture d’écran : {0}'],
  'جهاز: {0}': ['Device: {0}', 'Appareil : {0}'],
  'ما رد الجهاز على ping. جرّب تختار واجهة ثانية للماوس، أو اقفل G HUB. ({0})': ['No reply to ping. Try another mouse interface, or close G HUB. ({0})', 'Pas de réponse au ping. Essayez une autre interface de la souris, ou fermez G HUB. ({0})'],
  'Onboard profiles → وضع التحكم من الكمبيوتر ✓': ['Onboard profiles → host mode ✓', 'Profils embarqués → mode hôte ✓'],
  '0x8100 غير متاحة: {0}': ['0x8100 not available: {0}', '0x8100 indisponible : {0}'],
  'الماوس ما يدعم ميزة 0x8070. ارسل لي هذا السجل.': ['This mouse does not support feature 0x8070. Please share this log.', 'Cette souris ne prend pas en charge 0x8070. Merci de partager ce journal.'],
  'ميزة الإضاءة 0x8070 في index {0} ✓': ['Lighting feature 0x8070 at index {0} ✓', 'Fonction d’éclairage 0x8070 à l’index {0} ✓'],
  'عدد مناطق الإضاءة: {0}': ['Lighting zones: {0}', 'Zones d’éclairage : {0}'],
  'فشل التوصيل: {0}': ['Connection failed: {0}', 'Échec de connexion : {0}'],
  'خطأ إرسال للماوس: {0}': ['Mouse send error: {0}', 'Erreur d’envoi à la souris : {0}'],
  'الجهاز المختار ما فيه report 9. تأكد إنك اخترت كيبورد AULA.': ['The selected device has no report 9. Make sure you picked the AULA keyboard.', 'L’appareil choisi n’a pas de report 9. Vérifiez que vous avez choisi le clavier AULA.'],
  'الكيبورد جاهز ✓ (بث مباشر بدون حفظ في الذاكرة)': ['Keyboard ready ✓ (live streaming, nothing saved to memory)', 'Clavier prêt ✓ (diffusion en direct, rien n’est enregistré)'],
  'فشل توصيل الكيبورد: {0}': ['Keyboard connection failed: {0}', 'Échec de connexion du clavier : {0}'],
  'حُفظ لون ثابت في الكيبورد ✓': ['Static color saved to the keyboard ✓', 'Couleur fixe enregistrée dans le clavier ✓'],
  'وصّل الكيبورد أول': ['Connect the keyboard first', 'Connectez d’abord le clavier'],
  'رجعنا للبث': ['Back to streaming', 'Retour à la diffusion'],
  'اختبار: {0}': ['Test: {0}', 'Test : {0}'],
  'خطأ إرسال للكيبورد: {0}': ['Keyboard send error: {0}', 'Erreur d’envoi au clavier : {0}'],
  'الشريط الخلفي: {0} ✓': ['Side strip: {0} ✓', 'Bande latérale : {0} ✓'],
  'خطأ الشريط: {0}': ['Side strip error: {0}', 'Erreur de la bande : {0}'],
  'تم توصيل {0} واجهة': ['Connected {0} interface(s)', '{0} interface(s) connectée(s)'],
  'وصّل جهاز أول': ['Connect a device first', 'Connectez d’abord un appareil'],
  'فشل الإرسال: {0}': ['Send failed: {0}', 'Échec de l’envoi : {0}'],

  // ---- supported devices list ----
  'الأجهزة المدعومة': ['Supported devices', 'Appareils compatibles'],
  'ابحث عن جهازك...': ['Search your device...', 'Rechercher votre appareil...'],
  'الكل': ['All', 'Tous'],
  'كيبورد': ['Keyboard', 'Clavier'],
  'ماوس': ['Mouse', 'Souris'],
  'شغال الآن': ['Working now', 'Fonctionne'],
  'شغال': ['Working', 'Compatible'],
  'قريباً': ['Coming soon', 'Bientôt'],
  'جهازك مش موجود؟ افتح Issue على GitHub واكتب اسم الجهاز.': ['Device not listed? Open an issue on GitHub with its name.', 'Appareil absent ? Ouvrez une issue sur GitHub avec son nom.'],

  // ---- effect categories ----
  'أساسي': ['Basic', 'Base'],
  'ألوان': ['Colors', 'Couleurs'],
  'طبيعة': ['Nature', 'Nature'],
  'تقني': ['Tech', 'Tech'],
  'تأثيرات': ['FX', 'Effets'],
  'تفاعلي': ['Reactive', 'Réactif'],
  'صوت': ['Audio', 'Audio'],
  'شاشة': ['Screen', 'Écran'],

  // ---- effect names ----
  'تنفّس لونين': ['Dual breathing', 'Respiration bicolore'],
  'دورة الطيف': ['Spectrum cycle', 'Cycle spectral'],
  'موجة قوس قزح': ['Rainbow wave', 'Vague arc-en-ciel'],
  'قوس قزح مائل': ['Diagonal rainbow', 'Arc-en-ciel diagonal'],
  'دوامة': ['Spiral', 'Spirale'],
  'حلقات': ['Rings', 'Anneaux'],
  'تدرج متحرك': ['Moving gradient', 'Dégradé mouvant'],
  'بلازما': ['Plasma', 'Plasma'],
  'شفق قطبي': ['Aurora', 'Aurore boréale'],
  'محيط': ['Ocean', 'Océan'],
  'حمم': ['Lava', 'Lave'],
  'نار': ['Fire', 'Feu'],
  'ماتريكس': ['Matrix', 'Matrix'],
  'نجوم': ['Stars', 'Étoiles'],
  'ماسح (KITT)': ['Scanner (KITT)', 'Scanner (KITT)'],
  'مذنّب': ['Comet', 'Comète'],
  'مطر': ['Rain', 'Pluie'],
  'نبض القلب': ['Heartbeat', 'Battement de cœur'],
  'شرطة': ['Police', 'Police'],
  'ستروب': ['Strobe', 'Stroboscope'],
  'حلوى': ['Candy', 'Bonbon'],
  'تموّج عند الكتابة': ['Typing ripple', 'Onde à la frappe'],
  'خريطة الكتابة': ['Typing heatmap', 'Carte de chaleur de frappe'],
  'موسيقى: أعمدة': ['Music: bars', 'Musique : barres'],
  'موسيقى: نبض البيس': ['Music: bass pulse', 'Musique : pulsation des basses'],
  'تنفّس قوس قزح': ['Rainbow breathing', 'Respiration arc-en-ciel'],
  'مسح لوني': ['Color wipe', 'Balayage de couleur'],
  'غروب': ['Sunset', 'Coucher de soleil'],
  'سينثويف': ['Synthwave', 'Synthwave'],
  'نيون': ['Neon', 'Néon'],
  'إعصار': ['Vortex', 'Vortex'],
  'حمض نووي DNA': ['DNA helix', 'Hélice d’ADN'],
  'ثعبان': ['Snake', 'Serpent'],
  'كرة نطاطة': ['Bouncing ball', 'Balle rebondissante'],
  'شطرنج': ['Checkerboard', 'Damier'],
  'جلتش': ['Glitch', 'Glitch'],
  'برق': ['Lightning', 'Éclair'],
  'ثلج': ['Snow', 'Neige'],
  'ساكورا': ['Sakura', 'Sakura'],
  'ألعاب نارية': ['Fireworks', 'Feux d’artifice'],
  'نبضة ملونة عند الكتابة': ['Typing color pulse', 'Impulsion colorée à la frappe'],
  'موسيقى: مرآة': ['Music: mirror', 'Musique : miroir'],
  'موسيقى: ومضات': ['Music: flashes', 'Musique : flashs'],
  'فايزر': ['Visor', 'Visière'],
  'تنويم': ['Hypnotoad', 'Hypnose'],
  'شعاع دوّار': ['Rotating beam', 'Faisceau rotatif'],
  'قوس قزح مزدوج': ['Double rainbow', 'Double arc-en-ciel'],
  'دوائر دوّارة': ['Swirl circles', 'Cercles tournants'],
  'فقاعات': ['Bubbles', 'Bulles'],
  'ماركي': ['Marquee', 'Chenillard'],
  'متعرج': ['Zigzag', 'Zigzag'],
  'فسيفساء': ['Mosaic', 'Mosaïque'],
  'تقاطع': ['Crossing', 'Croisement'],
  'تموجات': ['Wavy', 'Ondulations'],
  'زهرة': ['Bloom', 'Fleur'],
  'خريطة ضوضاء': ['Noise map', 'Carte de bruit'],
  'حركة كسورية': ['Fractal motion', 'Mouvement fractal'],
  'مشكال': ['Kaleidoscope', 'Kaléidoscope'],
  'نفق': ['Tunnel', 'Tunnel'],
  'مصباح الحمم': ['Lava lamp', 'Lampe à lave'],
  'شروق': ['Sunrise', 'Lever de soleil'],
  'قفزة ضوئية': ['Star warp', 'Saut hyperspatial'],
  'قطرات ملونة': ['Jellybean drops', 'Gouttes colorées'],
  'مطر بكسل': ['Pixel rain', 'Pluie de pixels'],
  'نهر': ['River flow', 'Rivière'],
  'موجة عمودية': ['Vertical wave', 'Vague verticale'],
  'كشاف': ['Spotlight', 'Projecteur'],
  'تقاطع عند الكتابة': ['Typing cross', 'Croix à la frappe'],
  'رشّة عند الكتابة': ['Typing splash', 'Éclaboussure à la frappe'],
};

// longer notes that contain markup
const HTML = {
  nohid: [
    'متصفحك لا يدعم <b>WebHID</b>. المعاينة والأنماط تعمل، لكن التحكم بالأجهزة الحقيقية يحتاج <b>Chrome</b> أو <b>Edge</b> على الكمبيوتر، والموقع لازم يكون على https أو localhost.',
    'Your browser does not support <b>WebHID</b>. The preview and effects work, but controlling real devices needs <b>Chrome</b> or <b>Edge</b> on a computer, and the page must be served over https or localhost.',
    'Votre navigateur ne prend pas en charge <b>WebHID</b>. L’aperçu et les effets fonctionnent, mais le contrôle des appareils nécessite <b>Chrome</b> ou <b>Edge</b> sur ordinateur, et la page doit être servie en https ou localhost.'],
  webNotes: [
    '<b>ملاحظات مهمة:</b><br>• الأنماط المتحركة تشتغل <b>والصفحة مفتوحة فقط</b>، لأن الصفحة هي اللي ترسل الألوان. للتشغيل في الخلفية استخدم برنامج Windows.<br>• الماوس: بروتوكول Logitech HID++ (ميزة 0x8070).<br>• الكيبورد: البث يستخدم أمر الإضاءة المباشرة (ما ينحفظ في ذاكرة الكيبورد). لما تقفل الصفحة يرجع الكيبورد لإضاءته المحفوظة. بروتوكول الكيبورد مأخوذ من مشروع OpenAula.',
    '<b>Good to know:</b><br>• Animated effects run <b>only while this page is open</b>, because the page sends the colors. Use the Windows app to keep lighting running in the background.<br>• Mouse: Logitech HID++ protocol (feature 0x8070).<br>• Keyboard: uses the live lighting command (nothing is saved to the keyboard). When you close the page it returns to its saved lighting. Keyboard protocol thanks to the OpenAula project.',
    '<b>À savoir :</b><br>• Les effets animés fonctionnent <b>uniquement tant que la page est ouverte</b>, car c’est elle qui envoie les couleurs. Utilisez l’application Windows pour un fonctionnement en arrière-plan.<br>• Souris : protocole Logitech HID++ (fonction 0x8070).<br>• Clavier : commande d’éclairage en direct (rien n’est enregistré dans le clavier). À la fermeture de la page, il revient à son éclairage enregistré. Protocole du clavier grâce au projet OpenAula.'],
  offline: [
    'البرنامج مو شغال. شغّل <b>PulseRGB.exe</b> وبعدها حدّث الصفحة.',
    'The app is not running. Start <b>PulseRGB.exe</b>, then refresh this page.',
    'L’application ne tourne pas. Lancez <b>PulseRGB.exe</b>, puis actualisez la page.'],
  typingNote: [
    'خيار الكتابة يخلي البرنامج يعرف <b>أي زر انضغط</b> عشان يرسم التموّج، وما يحفظ أو يرسل أي شيء. بعض برامج الحماية ممكن تشك فيه، عشان كذا هو مطفي افتراضياً.',
    'This option lets the app see <b>which key was pressed</b> to draw the ripple. Nothing is stored or sent anywhere. Some antivirus tools may flag it, so it is off by default.',
    'Cette option permet à l’application de savoir <b>quelle touche est pressée</b> pour dessiner l’onde. Rien n’est enregistré ni envoyé. Certains antivirus peuvent la signaler, elle est donc désactivée par défaut.'],
  appNotes: [
    '• ملف الأنماط <b>effects.js</b> جنب البرنامج. عدّله والبرنامج يحمّله تلقائياً خلال ثانيتين.<br>• اقفل G HUB وموقع/برنامج AULA وOpenAula، لأن ما يقدر برنامجين يتحكمون بنفس الجهاز.<br>• بروتوكول الكيبورد مأخوذ من مشروع OpenAula (Apache-2.0).',
    '• The effects file <b>effects.js</b> sits next to the app. Edit it and the app reloads it within ~2 seconds.<br>• Close G HUB, the AULA driver and OpenAula: two programs cannot drive the same device.<br>• Keyboard protocol thanks to the OpenAula project (Apache-2.0).',
    '• Le fichier d’effets <b>effects.js</b> est à côté de l’application. Modifiez-le, il est rechargé en ~2 secondes.<br>• Fermez G HUB, le pilote AULA et OpenAula : deux programmes ne peuvent pas piloter le même appareil.<br>• Protocole du clavier grâce au projet OpenAula (Apache-2.0).'],
};

let LANG = (() => {
  try { const s = localStorage.getItem('pulse-lang'); if (s && LANGS[s]) return s; } catch (e) { }
  const n = (navigator.language || 'en').slice(0, 2);
  return LANGS[n] ? n : 'en';
})();

function T(s, ...args) {
  let out = s;
  if (LANG !== 'ar') { const e = DICT[s]; if (e) out = e[LANG === 'en' ? 0 : 1] || e[0]; }
  return args.reduce((a, v, i) => a.split('{' + i + '}').join(v), out);
}

// translate the static page: text nodes, placeholders/titles, and [data-i18n-html] blocks
function translatePage() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  if (!document.__title) document.__title = document.title;
  document.title = T(document.__title);
  const idx = LANG === 'ar' ? 0 : LANG === 'en' ? 1 : 2;
  document.querySelectorAll('[data-i18n-html]').forEach(el => { const e = HTML[el.dataset.i18nHtml]; if (e) el.innerHTML = e[idx]; });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,[data-i18n-html],[data-no-i18n]')) continue;
    if (n.__src === undefined) n.__src = n.nodeValue;
    const key = n.__src.trim();
    if (!key) continue;
    n.nodeValue = n.__src.replace(key, T(key));
  }
  document.querySelectorAll('[placeholder],[title]').forEach(el => {
    for (const a of ['placeholder', 'title']) {
      if (!el.hasAttribute(a)) continue;
      const k = '__' + a;
      if (el[k] === undefined) el[k] = el.getAttribute(a);
      el.setAttribute(a, T(el[k]));
    }
  });
}

// <select> with the languages; onChange is called after switching
function languagePicker(onChange) {
  const sel = document.createElement('select');
  sel.setAttribute('data-no-i18n', '');
  sel.title = 'Language';
  for (const [code, name] of Object.entries(LANGS)) { const o = document.createElement('option'); o.value = code; o.textContent = name; sel.append(o); }
  sel.value = LANG;
  sel.onchange = () => { LANG = sel.value; try { localStorage.setItem('pulse-lang', LANG); } catch (e) { } translatePage(); onChange && onChange(); };
  return sel;
}
