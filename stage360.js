const fs = require('fs');

// استعادة النسخة النظيفة قبل أي تعديل لضمان سلامة المتجر
if (fs.existsSync('public/index.html.360_bak')) {
  fs.copyFileSync('public/index.html.360_bak', 'public/index.html');
}

let html = fs.readFileSync('public/index.html', 'utf8');

// 1. إضافة أنيميشن دوران 3D سينمائي للكاميرا في الاستوديو
const css360 = `<style>
  @keyframes camSpin360 {
    0% { transform: perspective(1100px) rotateY(-18deg) rotateX(4deg) translateY(0px) scale(1.02); }
    25% { transform: perspective(1100px) rotateY(0deg) rotateX(-2deg) translateY(-8px) scale(1.06); }
    50% { transform: perspective(1100px) rotateY(18deg) rotateX(4deg) translateY(0px) scale(1.02); }
    75% { transform: perspective(1100px) rotateY(0deg) rotateX(2deg) translateY(-6px) scale(1.05); }
    100% { transform: perspective(1100px) rotateY(-18deg) rotateX(4deg) translateY(0px) scale(1.02); }
  }
  .cam-orbit-360 {
    animation: camSpin360 9s infinite ease-in-out;
    transform-style: preserve-3d;
    filter: drop-shadow(0 25px 35px rgba(212, 175, 55, 0.25));
  }
  .cam-orbit-360.paused { animation-play-state: paused; }
</style></head>`;
html = html.replace('</head>', css360);

// 2. استبدال قسم rig-builder بمنصة الاستعراض الدوّارة 360° + الأجزاء السفلية
const studio360Section = `<section id="rig-builder" class="max-w-7xl mx-auto px-4 py-14 border-b border-[#d4af37]/15">
    <div class="velvet-glass rounded-3xl p-6 sm:p-10 border border-[#d4af37]/30 relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(212,175,55,0.14)_0%,transparent_65%)] pointer-events-none"></div>

      <div class="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/10">
        <div>
          <span class="text-[#d4af37] text-[10px] font-bold tracking-[0.25em] uppercase block">360° INTERACTIVE CAMERA STAGE</span>
          <h2 class="text-lg sm:text-xl font-bold text-[#f3e5ab]" data-ar="منصة استعراض الكاميرا وأجزائها" data-en="360° Camera & Modular Parts Stage">منصة استعراض الكاميرا وأجزائها</h2>
        </div>
        <div id="stageCamTabs" class="flex flex-wrap gap-2"></div>
      </div>

      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
        <div class="lg:col-span-5 space-y-4">
          <span id="stageBadge" class="inline-block px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#f3e5ab] text-[11px] font-bold">HOLLYWOOD STD</span>
          <h3 id="stageTitle" class="text-2xl sm:text-3xl font-extrabold text-white leading-snug">ARRI ALEXA Mini LF</h3>
          <p id="stageSpecs" class="text-stone-300 text-xs sm:text-sm leading-relaxed">مستشعر Large Format • مدى ديناميكي 14+ وقفة • تسجيل ARRIRAW</p>

          <div class="flex items-baseline gap-4 pt-1">
            <div>
              <span class="text-[10px] text-stone-400 block">سعر الاقتناء</span>
              <span id="stageBuyPrice" class="text-2xl font-extrabold luxury-gold">$18,500</span>
            </div>
            <span class="text-stone-600">|</span>
            <div>
              <span class="text-[10px] text-stone-400 block">التأجير اليومي</span>
              <span id="stageRentPrice" class="text-lg font-bold text-emerald-400">$350 / يوم</span>
            </div>
          </div>

          <div class="flex flex-wrap gap-3 pt-2">
            <button onclick="openProduct(activeStageCam.id)" class="btn-luxury px-5 py-2.5 rounded-xl text-xs">اقتناء أو حجز الكاميرا</button>
            <button onclick="toggleStageSpin()" id="spinToggleBtn" class="px-4 py-2.5 rounded-xl bg-white/5 border border-[#d4af37]/30 text-[#f3e5ab] text-xs font-semibold hover:bg-[#d4af37]/15 transition">⏸ إيقاف/تشغيل الدوران</button>
          </div>
        </div>

        <div class="lg:col-span-7 flex flex-col items-center justify-center relative py-4">
          <div class="w-full max-w-md aspect-[16/10] rounded-2xl bg-[#05070c] border border-[#d4af37]/25 p-4 flex items-center justify-center relative overflow-hidden">
            <img id="stageCamImg" src="" alt="Cinema Camera 360" class="w-full h-full object-cover rounded-xl cam-orbit-360">
            <div class="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/80 border border-[#d4af37]/40 text-[#f3e5ab] text-[10px] font-mono flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-[#d4af37] animate-ping"></span>
              <span>AUTO 360° ORBIT</span>
            </div>
          </div>
          <div class="w-64 h-3 rounded-full bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent blur-sm mt-3"></div>
        </div>
      </div>

      <div class="relative z-10 pt-6 border-t border-[#d4af37]/20">
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-bold text-[#f3e5ab]" data-ar="شقف وأجزاء المنظومة المتوافقة مع هذه الكاميرا (انقر لإضافتها لحقيبتك):" data-en="Compatible Rig Modules & Parts (Click to Add):">شقف وأجزاء المنظومة المتوافقة مع هذه الكاميرا (انقر لإضافتها لحقيبتك):</span>
          <span class="text-[11px] text-emerald-400 font-semibold">✓ توافق هندسي 100%</span>
        </div>
        <div id="stagePartsGrid" class="grid grid-cols-1 md:grid-cols-3 gap-4"></div>
      </div>
    </div>
  </section>`;

html = html.replace(/<section id="rig-builder"[\s\S]*?<\/section>/, studio360Section);

// 3. تحديث دوال الجافاسكربت لتشغيل المنصة الدوّارة وربطها بالنقر على الكاميرات
const newStageJs = `let activeStageCam = null;

    function initRigBuilder() {
      const cams = products.filter(p => p.category === 'cameras');
      if (!cams.length) return;
      if (!activeStageCam) activeStageCam = cams[0];

      document.getElementById('stageCamTabs').innerHTML = cams.map(c =>
        '<button type="button" onclick="focusCameraOnStage(' + c.id + ', false)" class="px-3 py-1.5 rounded-lg text-[11px] font-bold transition ' +
        (activeStageCam.id === c.id ? 'bg-[#d4af37] text-black shadow-lg' : 'bg-[#040508] border border-white/10 text-stone-300 hover:border-[#d4af37]/50') +
        '">' + c.nameEn.replace(' Cinema Camera','').replace(' Cinema Line','').replace(' Cinema','') + '</button>'
      ).join('');

      updateStageView();
    }

    function focusCameraOnStage(id, scrollToStage) {
      const found = products.find(p => p.id === id);
      if (!found) return;
      activeStageCam = found;
      initRigBuilder();
      if (scrollToStage) {
        document.getElementById('rig-builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function toggleStageSpin() {
      document.getElementById('stageCamImg').classList.toggle('paused');
    }

    function updateStageView() {
      if (!activeStageCam) return;
      document.getElementById('stageBadge').innerText = lang === 'ar' ? (activeStageCam.badgeAr || 'CINEMA PRO') : (activeStageCam.badgeEn || 'CINEMA PRO');
      document.getElementById('stageTitle').innerText = lang === 'ar' ? activeStageCam.nameAr : activeStageCam.nameEn;
      document.getElementById('stageSpecs').innerText = lang === 'ar' ? (activeStageCam.specsAr || '') : (activeStageCam.specsEn || '');
      document.getElementById('stageBuyPrice').innerText = '$' + activeStageCam.price.toLocaleString();
      document.getElementById('stageRentPrice').innerText = '$' + activeStageCam.rentPerDay + (lang === 'ar' ? ' / يوم' : ' / day');
      document.getElementById('stageCamImg').src = activeStageCam.image;

      const lenses = products.filter(p => p.category === 'lenses');
      const lights = products.filter(p => p.category === 'lighting');
      const rigs = products.filter(p => ['stabilizers', 'audio', 'drones'].includes(p.category));
      const idx = activeStageCam.id;

      const modules = [
        { labelAr: 'العدسة البصرية (Lens)', labelEn: 'Cinema Lens', item: lenses[idx % lenses.length] },
        { labelAr: 'وحدة الإضاءة (Lighting)', labelEn: 'Studio Lighting', item: lights[idx % lights.length] },
        { labelAr: 'المثبت والإكسسوارات (Rig & Audio)', labelEn: 'Stabilizer & Accessories', item: rigs[idx % rigs.length] }
      ].filter(m => m.item);

      document.getElementById('stagePartsGrid').innerHTML = modules.map(m =>
        '<div class="bg-[#05070c] rounded-2xl p-4 border border-white/10 hover:border-[#d4af37]/50 transition flex items-center gap-3.5">' +
          '<img src="' + m.item.image + '" class="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0">' +
          '<div class="min-w-0 flex-1">' +
            '<span class="text-[10px] text-[#d4af37] font-bold block">' + (lang === 'ar' ? m.labelAr : m.labelEn) + '</span>' +
            '<h4 class="text-xs font-bold text-white truncate mt-0.5">' + (lang === 'ar' ? m.item.nameAr : m.item.nameEn) + '</h4>' +
            '<div class="flex items-center justify-between mt-2">' +
              '<span class="text-xs font-bold text-[#f3e5ab]">$' + m.item.price.toLocaleString() + ' <span class="text-[10px] text-emerald-400">($' + m.item.rentPerDay + '/d)</span></span>' +
              '<button type="button" onclick="quickAddPart(' + m.item.id + ')" class="px-2.5 py-1 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#f3e5ab] hover:bg-[#d4af37] hover:text-black text-[10px] font-bold transition">+ أضف للباقة</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      ).join('');
    }

    function quickAddPart(id) {
      const part = products.find(p => p.id === id);
      if (!part) return;
      cart.push({ title: part.nameAr, mode: 'قطعة منظومة', total: part.price, dates: '-' });
      updateCartUI();
      alert('تمت إضافة (' + part.nameAr + ') إلى حقيبتك!');
    }

    function updateCartUI()`;

html = html.replace(/function initRigBuilder\(\)[\s\S]*?function updateCartUI\(\)/, newStageJs);

// 4. إضافة زر 360° على بطاقات الكاميرات في الكتالوج
html = html.replace(
  `'<button onclick="openProduct(' + p.id + ')" class="px-3.5 py-1.5 rounded-lg bg-white/5 border border-[#d4af37]/30 hover:bg-[#d4af37] hover:text-black text-[11px] font-bold transition">' + (lang === 'ar' ? 'التفاصيل' : 'Inspect') + '</button>'`,
  `'<div class="flex gap-1.5">' + (p.category === 'cameras' ? '<button onclick="focusCameraOnStage(' + p.id + ', true)" class="px-2.5 py-1.5 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#f3e5ab] hover:bg-[#d4af37] hover:text-black text-[10px] font-bold transition">360°</button>' : '') + '<button onclick="openProduct(' + p.id + ')" class="px-3 py-1.5 rounded-lg bg-white/5 border border-[#d4af37]/30 hover:bg-[#d4af37] hover:text-black text-[11px] font-bold transition">' + (lang === 'ar' ? 'التفاصيل' : 'Inspect') + '</button></div>'`
);

fs.writeFileSync('public/index.html', html);
console.log('STAGE_360_CAMERA_DEPLOYED');
