const fs = require('fs');

// استرجاع النسخة النظيفة المستقرة قبل آخر تعديل
if (fs.existsSync('public/index.html.vip_bak')) {
  fs.copyFileSync('public/index.html.vip_bak', 'public/index.html');
}

let html = fs.readFileSync('public/index.html', 'utf8');

// 1. إضافة أنيميشن الشاشة السوداء الطويلة (4.5 ثوانٍ) + ستايل زر الواتساب VIP الذهبي الأنيق
const vipCss = `<style>
  @keyframes majesticBlackIntro {
    0%, 78% { opacity: 1; visibility: visible; }
    100% { opacity: 0; visibility: hidden; pointer-events: none; }
  }
  @keyframes goldLineExpand {
    0% { width: 0px; opacity: 0; }
    35% { width: 220px; opacity: 1; }
    85% { width: 280px; opacity: 1; }
    100% { width: 300px; opacity: 0.8; }
  }
  @keyframes subtleTextRise {
    0% { opacity: 0; transform: translateY(14px); }
    30%, 85% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(-8px); }
  }
  .majestic-intro {
    animation: majesticBlackIntro 4.6s cubic-bezier(0.77, 0, 0.175, 1) forwards;
  }
  .intro-text-anim {
    animation: subtleTextRise 4.2s ease forwards;
  }
  .wa-vip-gold {
    background: linear-gradient(135deg, #f3e5ab 0%, #d4af37 55%, #b58922 100%);
    color: #050505;
    border: 1px solid rgba(255, 245, 200, 0.6);
    box-shadow: 0 8px 25px rgba(212, 175, 55, 0.3);
  }
  .wa-vip-gold:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(212, 175, 55, 0.5);
  }
</style></head>`;

html = html.replace('</head>', vipCss);

// 2. شاشة الدخول السوداء الملكية باسم لمى ناصر الدراويش (تأخذ وقتها بفخامة قبل الدخول)
const blackIntroHtml = `<div class="majestic-intro fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center text-center px-6">
    <div class="intro-text-anim flex flex-col items-center">
      <div class="w-16 h-16 rounded-2xl wa-vip-gold flex items-center justify-center font-brand font-extrabold text-3xl mb-5">L</div>
      <span class="font-brand text-3xl sm:text-5xl font-bold tracking-[0.45em] luxury-gold">LUMENIIX</span>
      <div class="h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent my-5" style="animation: goldLineExpand 3.8s ease forwards"></div>
      <p class="text-[#f3e5ab] text-lg sm:text-2xl font-bold tracking-wide">لمى ناصر الدراويش</p>
      <p class="text-[#d4af37]/80 text-xs sm:text-sm font-brand tracking-[0.35em] uppercase mt-2">LAMA NASER AL-DARAWISH • PRIVATE CINEMA HOUSE</p>
      <p class="text-stone-500 text-[11px] tracking-[0.2em] mt-4">حيث تلتقي فخامة العدسة بدقة الإخراج السينمائي</p>
    </div>
  </div>`;

html = html.replace(/<div class="vip-curtain[\s\S]*?<\/div>/, blackIntroHtml);

// 3. خلفية فيديو استوديو كاميرات سينمائية فاخرة تعمل بسلاسة ومضمونة التشغيل
const luxuryVideoHero = `<div class="absolute inset-0 pointer-events-none overflow-hidden bg-black">
      <video autoplay muted loop playsinline poster="https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover opacity-65 scale-105">
        <source src="https://videos.pexels.com/video-files/3044474/3044474-uhd_2560_1440_24fps.mp4" type="video/mp4">
        <source src="https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4" type="video/mp4">
      </video>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,rgba(0,0,0,0.84)_78%)]"></div>
      <div class="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-black/60 border border-[#d4af37]/30 text-[10px] sm:text-xs tracking-[0.25em] text-[#f3e5ab]">
        LAMA NASER AL-DARAWISH • لمى ناصر الدراويش
      </div>
    </div>`;

html = html.replace(/<div class="absolute inset-0 pointer-events-none overflow-hidden bg-\[#030407\]">[\s\S]*?<\/div>\s*<\/div>/, luxuryVideoHero);

// 4. تحديث زر الواتساب VIP العائم ليكون بلون ذهبي ملكي متناسق وأيقونة واتساب
html = html.replace(
  /<a href="https:\/\/wa\.me\/970593055156[\s\S]*?<\/a>/,
  `<a href="https://wa.me/970593055156?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20LUMENIIX%20(%D9%84%D9%85%D9%89%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A7%D9%88%D9%8A%D8%B4)%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D8%AE%D8%A7%D8%B5%D8%A9" target="_blank" title="تواصل VIP مباشر مع لمى الدراويش" class="fixed bottom-5 left-5 z-40 px-4 py-2.5 rounded-full wa-vip-gold text-xs font-extrabold flex items-center gap-2 transition">
    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
    <span>واتساب VIP</span>
  </a>`
);

fs.writeFileSync('public/index.html', html);
console.log('MAJESTIC_BLACK_INTRO_AND_VIDEO_READY');
