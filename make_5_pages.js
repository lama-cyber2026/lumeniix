const fs = require('fs');

const headTpl = (title) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | LUMENIIX</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Cinzel:wght@700;800&display=swap" rel="stylesheet">
  <style>
    body { background:#040508; color:#f5f5f4; font-family:'Cairo',sans-serif; }
    .gold { background:linear-gradient(135deg,#f3e5ab,#d4af37,#aa7c11); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
    .btn-gold { background:linear-gradient(135deg,#f3e5ab,#d4af37); color:#050505; font-weight:800; }
  </style>
</head>
<body class="min-h-screen flex flex-col justify-between">
  <nav class="border-b border-[#d4af37]/20 bg-black/80 backdrop-blur-md sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5">
        <span class="w-9 h-9 rounded-xl btn-gold flex items-center justify-center font-bold text-lg">L</span>
        <span class="text-xl font-bold tracking-[0.25em] gold" style="font-family:'Cinzel',serif">LUMENIIX</span>
      </a>
      <div class="flex flex-wrap gap-4 text-xs sm:text-sm font-semibold text-stone-300">
        <a href="/" class="hover:text-[#d4af37]">الرئيسية والكتالوج</a>
        <a href="/about.html" class="hover:text-[#d4af37]">عن الدار</a>
        <a href="/guide.html" class="hover:text-[#d4af37]">دليل التجهيز السينمائي</a>
        <a href="/policies.html" class="hover:text-[#d4af37]">شروط التأجير والضمان</a>
        <a href="/contact.html" class="hover:text-[#d4af37]">تواصل معنا</a>
      </div>
    </div>
  </nav>`;

const footTpl = `
  <footer class="border-t border-[#d4af37]/20 bg-black py-6 text-center text-xs text-stone-400">
    <p class="text-[#f3e5ab] font-bold mb-1">LUMENIIX • بإدارة وتأسيس: لمى ناصر الدراويش (Dura, Hebron, Palestine)</p>
    <p>هاتف وواتساب: 0593055156 | البريد الإلكتروني: 22510033@sume.edu.ps</p>
  </footer>
</body></html>`;

// الصفحة 2: من نحن
fs.writeFileSync('public/about.html', headTpl('عن الدار السينمائية') + `
  <main class="max-w-4xl mx-auto px-4 py-16 space-y-6">
    <span class="text-[#d4af37] text-xs tracking-[0.3em] uppercase">ABOUT LUMENIIX</span>
    <h1 class="text-3xl sm:text-4xl font-extrabold gold">الدار الملكية للمعدات السينمائية في فلسطين</h1>
    <p class="text-stone-300 leading-relaxed">تأسست <strong>LUMENIIX</strong> بإدارة <strong>لمى ناصر الدراويش</strong> في مدينة دورا – الخليل، لتكون الوجهة الأولى لصنّاع الأفلام، المخرجين، وشركات الإنتاج في فلسطين، عبر توفير أحدث كاميرات السينما العالمية مثل ARRI ALEXA و RED V-RAPTOR و Sony VENICE للبيع أو التأجير اليومي.</p>
    <div class="grid sm:grid-cols-3 gap-4 pt-4">
      <div class="p-5 rounded-2xl bg-white/5 border border-[#d4af37]/25"><h3 class="font-bold text-[#f3e5ab] mb-1">16 منظومة احترافية</h3><p class="text-xs text-stone-400">كاميرات وعدسات وإضاءة ومثبتات جاهزة للتصوير الفوري.</p></div>
      <div class="p-5 rounded-2xl bg-white/5 border border-[#d4af37]/25"><h3 class="font-bold text-[#f3e5ab] mb-1">فحص هندسي دقيق</h3><p class="text-xs text-stone-400">معايرة كاملة للمستشعرات والعدسات قبل كل تسليم.</p></div>
      <div class="p-5 rounded-2xl bg-white/5 border border-[#d4af37]/25"><h3 class="font-bold text-[#f3e5ab] mb-1">توصيل ودعم فني</h3><p class="text-xs text-stone-400">توصيل لكافة محافظات الضفة الغربية واستشارات فنية مستمرة.</p></div>
    </div>
  </main>` + footTpl);

// الصفحة 3: دليل التجهيز السينمائي
fs.writeFileSync('public/guide.html', headTpl('دليل التجهيز السينمائي') + `
  <main class="max-w-4xl mx-auto px-4 py-16 space-y-6">
    <span class="text-[#d4af37] text-xs tracking-[0.3em] uppercase">CINEMA RIG GUIDE</span>
    <h1 class="text-3xl sm:text-4xl font-extrabold gold">دليل اختيار وتركيب الكاميرا السينمائية</h1>
    <div class="space-y-4 text-sm text-stone-300">
      <div class="p-5 rounded-2xl bg-white/5 border border-white/10"><h3 class="font-bold text-[#f3e5ab] text-base mb-1">1. اختيار المستشعر والعدسة (Sensor & Mount)</h3><p>تأكد من توافق قاعدة العدسة (PL Mount أو E-Mount) مع الكاميرا المختارة للحصول على أفضل حدة بصرية دون فقدان الإضاءة.</p></div>
      <div class="p-5 rounded-2xl bg-white/5 border border-white/10"><h3 class="font-bold text-[#f3e5ab] text-base mb-1">2. توزيع الطاقة والبطاريات (V-Mount Power)</h3><p>الكاميرات السينمائية تتطلب بطاريات V-Mount عالية السعة لتشغيل الكاميرا والشاشة الخارجية وجهاز الإرسال اللاسلكي في وقت واحد.</p></div>
      <div class="p-5 rounded-2xl bg-white/5 border border-white/10"><h3 class="font-bold text-[#f3e5ab] text-base mb-1">3. الموازنة على المثبتات (Gimbal Balancing)</h3><p>قم بموازنة الكاميرا مع العدسة والبطارية على محاور المثبت الثلاثة قبل تشغيل المحركات لضمان لقطات انسيابية خالية من الاهتزاز.</p></div>
    </div>
  </main>` + footTpl);

// الصفحة 4: شروط التأجير والضمان
fs.writeFileSync('public/policies.html', headTpl('شروط التأجير والضمان') + `
  <main class="max-w-4xl mx-auto px-4 py-16 space-y-6">
    <span class="text-[#d4af37] text-xs tracking-[0.3em] uppercase">RENTAL & WARRANTY</span>
    <h1 class="text-3xl sm:text-4xl font-extrabold gold">سياسة الاقتناء والتأجير اليومي</h1>
    <ul class="space-y-3 text-sm text-stone-300 list-disc pr-5">
      <li>يشمل التأجير اليومي الكاميرا الأساسية مع حقيبة الحماية الصلبة وشاحن البطاريات المعتمد.</li>
      <li>يتوفر خصم خاص لحجوزات التصوير الأسبوعية والشهرية لشركات الإنتاج وطلبة السينما والإعلام.</li>
      <li>جميع المعدات المباعة مشمولة بضمان مصنعي معتمد وصيانة دورية في مركز LUMENIIX.</li>
      <li>يتم تأكيد الحجز مباشرة عبر الموقع أو عبر التواصل المباشر مع الإدارة على الرقم 0593055156.</li>
    </ul>
  </main>` + footTpl);

// الصفحة 5: تواصل معنا
fs.writeFileSync('public/contact.html', headTpl('تواصل معنا') + `
  <main class="max-w-3xl mx-auto px-4 py-16 space-y-6">
    <span class="text-[#d4af37] text-xs tracking-[0.3em] uppercase">CONTACT & BOOKING</span>
    <h1 class="text-3xl sm:text-4xl font-extrabold gold">تواصل مباشر مع إدارة LUMENIIX</h1>
    <p class="text-stone-300 text-sm">المقر الرئيسي: فلسطين – الخليل – دورا | الإدارة العامة: لمى ناصر الدراويش</p>
    <form onsubmit="event.preventDefault(); alert('تم استلام رسالتك بنجاح! ستتواصل معكِ إدارة LUMENIIX قريباً.'); this.reset();" class="space-y-4 bg-white/5 p-6 rounded-2xl border border-[#d4af37]/25">
      <input type="text" required placeholder="الاسم الكامل أو اسم شركة الإنتاج" class="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white">
      <input type="text" required placeholder="رقم الهاتف أو البريد الإلكتروني" class="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white">
      <textarea rows="4" required placeholder="تفاصيل المعدات المطلوبة أو الاستفسار..." class="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white"></textarea>
      <button type="submit" class="btn-gold px-6 py-3 rounded-xl text-sm">إرسال الطلب</button>
    </form>
  </main>` + footTpl);

// صفحة خطأ 404 المخصصة بهوية LUMENIIX
fs.writeFileSync('public/404.html', headTpl('404 - الصفحة غير موجودة') + `
  <main class="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
    <div class="text-7xl font-extrabold gold" style="font-family:'Cinzel',serif">404</div>
    <h1 class="text-2xl font-bold text-white">عذراً، هذه اللقطة خارج نطاق العدسة!</h1>
    <p class="text-stone-400 text-sm">الصفحة التي تبحث عنها غير متوفرة أو تم نقلها في أرشيف LUMENIIX.</p>
    <div class="pt-4"><a href="/" class="btn-gold px-6 py-3 rounded-xl text-sm inline-block">العودة إلى الواجهة الرئيسية</a></div>
  </main>` + footTpl);

// إضافة روابط الصفحات الجديدة في شريط التنقل بالصفحة الرئيسية
let indexHtml = fs.readFileSync('public/index.html', 'utf8');
if (!indexHtml.includes('/about.html')) {
  indexHtml = indexHtml.replace(
    'href="#catalog"',
    'href="/about.html" class="hover:text-[#d4af37] transition">عن الدار</a><a href="/guide.html" class="hover:text-[#d4af37] transition">دليل التجهيز</a><a href="/policies.html" class="hover:text-[#d4af37] transition">الضمان</a><a href="/contact.html" class="hover:text-[#d4af37] transition">تواصل</a><a href="#catalog"'
  );
  fs.writeFileSync('public/index.html', indexHtml);
}

console.log('5_PAGES_AND_404_CREATED');
