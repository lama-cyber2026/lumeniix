const fs = require('fs');

// ضمان الانطلاق من النسخة النظيفة المستقرة
if (fs.existsSync('public/index.html.vip_bak')) {
  fs.copyFileSync('public/index.html.vip_bak', 'public/index.html');
}

let html = fs.readFileSync('public/index.html', 'utf8');

// 1. ترقية أنيميشن الخلفية السينمائية وشاشة الدخول الملكية
const royalStyles = `<style>
  @keyframes royalCurtain {
    0%, 72% { opacity: 1; transform: scale(1); visibility: visible; }
    100% { opacity: 0; transform: scale(1.06); visibility: hidden; pointer-events: none; }
  }
  @keyframes sceneFade1 {
    0%, 30% { opacity: 0.62; transform: scale(1.03); }
    35%, 95% { opacity: 0; transform: scale(1.14); }
    100% { opacity: 0.62; transform: scale(1.03); }
  }
  @keyframes sceneFade2 {
    0%, 30% { opacity: 0; transform: scale(1.14); }
    35%, 63% { opacity: 0.62; transform: scale(1.04); }
    68%, 100% { opacity: 0; transform: scale(1.14); }
  }
  @keyframes sceneFade3 {
    0%, 63% { opacity: 0; transform: scale(1.14); }
    68%, 95% { opacity: 0.62; transform: scale(1.03); }
    100% { opacity: 0; transform: scale(1.14); }
  }
  @keyframes goldenBeam {
    0%, 100% { transform: translateX(-25%) rotate(-15deg); opacity: 0.22; }
    50% { transform: translateX(25%) rotate(-15deg); opacity: 0.45; }
  }
  .royal-intro { animation: royalCurtain 2.8s cubic-bezier(0.77, 0, 0.175, 1) forwards; }
</style></head>`;

html = html.replace('</head>', royalStyles);

// 2. ترقية الستارة الافتتاحية باسم لمى الدراويش بتصميم عدسة سينمائية فاخرة
const newCurtain = `<div class="royal-intro fixed inset-0 z-[100] bg-[#020306] flex flex-col items-center justify-center text-center px-6">
    <div class="relative flex items-center justify-center mb-5">
      <div class="w-24 h-24 rounded-full border border-[#d4af37]/40 animate-spin" style="animation-duration:10s"></div>
      <div class="w-16 h-16 rounded-2xl btn-luxury flex items-center justify-center font-brand font-extrabold text-3xl absolute shadow-[0_0_40px_rgba(212,175,55,0.5)]">L</div>
    </div>
    <span class="font-brand text-3xl sm:text-5xl font-bold tracking-[0.4em] luxury-gold">LUMENIIX</span>
    <div class="w-48 sm:w-64 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent my-4"></div>
    <p class="text-[#f3e5ab] text-sm sm:text-lg font-bold tracking-wide">بإشراف وتأسيس: لمى ناصر الدراويش</p>
    <p class="text-[#d4af37]/80 text-[11px] sm:text-xs font-brand tracking-[0.3em] uppercase mt-1.5">LAMA NASER AL-DARAWISH • HAUTE CINEMA HOUSE</p>
  </div>`;

html = html.replace(/<div class="vip-curtain[\s\S]*?<\/div>/, newCurtain);

// 3. ترقية الخلفية المتحركة إلى 3 مشاهد استوديو كاميرات سينمائية + شعاع ذهبي + توقيع لمى الدراويش
const newHeroBg = `<div class="absolute inset-0 pointer-events-none overflow-hidden bg-[#020306]">
      <img src="https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:sceneFade1 18s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:sceneFade2 18s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:sceneFade3 18s infinite ease-in-out">
      <div class="absolute -inset-24 bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent blur-3xl" style="animation:goldenBeam 9s infinite ease-in-out"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,rgba(3,4,7,0.88)_78%)]"></div>
      <span class="gold-dust" style="top:75%;left:18%;animation-delay:0s"></span>
      <span class="gold-dust" style="top:82%;left:35%;animation-delay:1.5s"></span>
      <span class="gold-dust" style="top:70%;left:62%;animation-delay:0.8s"></span>
      <span class="gold-dust" style="top:85%;left:80%;animation-delay:2.2s"></span>
      <div class="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-black/50 border border-[#d4af37]/25 text-[10px] sm:text-xs tracking-[0.25em] text-[#f3e5ab]/90">
        LAMA NASER AL-DARAWISH • لمى ناصر الدراويش
      </div>
    </div>`;

html = html.replace(/<div class="absolute inset-0 pointer-events-none overflow-hidden bg-\[#030407\]">[\s\S]*?<\/div>\s*<\/div>/, newHeroBg);

fs.writeFileSync('public/index.html', html);
console.log('ROYAL_CINEMA_HERO_UPDATED');
