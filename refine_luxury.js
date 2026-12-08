const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

// 1. إزالة زر الواتساب الضخم البارز من الشريط العلوي ليعود الشريط متناسقاً وراقياً
html = html.replace(/<a href="https:\/\/wa\.me\/970593055156[^>]*class="gold-wa-glow[^"]*"[\s\S]*?<\/a>/g, '');

// 2. تهدئة الزر العائم في الزاوية ليكون أنيقاً (أسود زجاجي بإطار ذهبي رفيع بدون بروز مبالغ فيه)
html = html.replace(
  /class="fixed bottom-5 left-5 z-40 px-4 py-3 rounded-full btn-luxury text-xs flex items-center gap-2 shadow-2xl"/,
  'class="fixed bottom-5 left-5 z-40 px-3.5 py-2 rounded-full bg-[#07090f]/90 backdrop-blur-md border border-[#d4af37]/35 text-[#f3e5ab] hover:border-[#d4af37] hover:bg-[#d4af37]/10 text-[11px] font-semibold flex items-center gap-2 transition"'
);

// 3. إضافة أنيميشن سينمائي فائق الفخامة للخلفية (4 مشاهد كاميرات استوديو + شعاع عدسة ذهبي Anamorphic)
const ultraCinemaCss = `<style>
  @keyframes cineShot1 {
    0% { opacity: 0.72; transform: scale(1.02) translate(0%, 0%); }
    23% { opacity: 0.72; transform: scale(1.13) translate(-1.5%, -1%); }
    28%, 95% { opacity: 0; transform: scale(1.15); }
    100% { opacity: 0.72; transform: scale(1.02) translate(0%, 0%); }
  }
  @keyframes cineShot2 {
    0%, 23% { opacity: 0; transform: scale(1.14); }
    28% { opacity: 0.72; transform: scale(1.12) translate(1.5%, 1%); }
    48% { opacity: 0.72; transform: scale(1.03) translate(-1%, 0%); }
    53%, 100% { opacity: 0; transform: scale(1.14); }
  }
  @keyframes cineShot3 {
    0%, 48% { opacity: 0; transform: scale(1.14); }
    53% { opacity: 0.72; transform: scale(1.03) translate(-1%, 1%); }
    73% { opacity: 0.72; transform: scale(1.14) translate(1%, -1%); }
    78%, 100% { opacity: 0; transform: scale(1.14); }
  }
  @keyframes cineShot4 {
    0%, 73% { opacity: 0; transform: scale(1.14); }
    78% { opacity: 0.72; transform: scale(1.13) translate(0%, -1%); }
    96% { opacity: 0.72; transform: scale(1.03) translate(0%, 1%); }
    100% { opacity: 0; transform: scale(1.14); }
  }
  @keyframes anamorphicStreak {
    0%, 100% { transform: translateX(-35%) scaleX(0.8); opacity: 0.25; }
    50% { transform: translateX(35%) scaleX(1.2); opacity: 0.55; }
  }
</style></head>`;

html = html.replace('</head>', ultraCinemaCss);

// 4. استبدال الخلفية السابقة بعرض الكاميرات السينمائي الحي المتعدد اللقطات
const ultraCinemaHero = `<div class="absolute inset-0 pointer-events-none overflow-hidden bg-[#020305]">
      <img src="https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:cineShot1 24s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:cineShot2 24s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:cineShot3 24s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover" style="animation:cineShot4 24s infinite ease-in-out">
      <div class="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#f3e5ab]/60 to-transparent blur-[2px]" style="animation:anamorphicStreak 10s infinite ease-in-out"></div>
      <div class="absolute -inset-24 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,rgba(2,3,6,0.86)_76%)]"></div>
      <div class="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-black/65 border border-[#d4af37]/25 text-[10px] sm:text-xs tracking-[0.25em] text-[#f3e5ab]/90">
        LAMA NASER AL-DARAWISH • لمى ناصر الدراويش
      </div>
    </div>`;

html = html.replace(/<div class="absolute inset-0 pointer-events-none overflow-hidden bg-black">[\s\S]*?<\/div>\s*<\/div>/, ultraCinemaHero);

fs.writeFileSync('public/index.html', html);
console.log('ULTRA_LUXURY_REFINED');
