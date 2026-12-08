const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

// 1. إضافة تنسيقات الشاشة السوداء الافتتاحية وخلفية الفيديو السينمائي
const luxuryCss = `<style>
  @keyframes pureBlackIntro {
    0%, 72% { opacity: 1; visibility: visible; }
    100% { opacity: 0; visibility: hidden; pointer-events: none; }
  }
  @keyframes goldShimmerLine {
    0% { width: 0px; opacity: 0.3; }
    60% { width: 240px; opacity: 1; }
    100% { width: 280px; opacity: 0.9; }
  }
  @keyframes goldPulseBtn {
    0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.35); }
    50% { box-shadow: 0 0 35px rgba(243, 229, 171, 0.7); }
  }
  .black-royal-intro {
    animation: pureBlackIntro 2.8s cubic-bezier(0.77, 0, 0.175, 1) forwards;
  }
  .gold-wa-glow {
    background: linear-gradient(135deg, #f3e5ab 0%, #d4af37 50%, #aa7c11 100%);
    color: #050505 !important;
    font-weight: 800;
    animation: goldPulseBtn 3s infinite ease-in-out;
  }
</style></head>`;

html = html.replace('</head>', luxuryCss);

// 2. استبدال الستارة السابقة بشاشة سوداء خالصة فخمة باسم لمى ناصر الدراويش
const blackScreenHtml = `<div class="black-royal-intro fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center text-center px-6">
    <div class="w-16 h-16 rounded-2xl gold-wa-glow flex items-center justify-center font-brand text-3xl mb-5">L</div>
    <span class="font-brand text-3xl sm:text-5xl font-bold tracking-[0.42em] luxury-gold">LUMENIIX</span>
    <div class="h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent my-4" style="animation: goldShimmerLine 2.2s ease forwards"></div>
    <p class="text-[#f3e5ab] text-base sm:text-xl font-bold tracking-wide">لمى ناصر الدراويش</p>
    <p class="text-[#d4af37]/75 text-[11px] sm:text-xs font-brand tracking-[0.35em] uppercase mt-1.5">LAMA NASER AL-DARAWISH</p>
  </div>`;

if (html.includes('royal-intro')) {
  html = html.replace(/<div class="royal-intro[\s\S]*?<\/div>\s*<\/div>/, blackScreenHtml);
} else if (html.includes('vip-curtain')) {
  html = html.replace(/<div class="vip-curtain[\s\S]*?<\/div>/, blackScreenHtml);
} else {
  html = html.replace(/<body[^>]*>/, match => match + '\n' + blackScreenHtml);
}

// 3. ترقية خلفية الواجهة الرئيسية إلى فيديو كاميرات سينمائية فخم (بدون لمس الكتالوج)
const cinemaVideoBg = `<div class="absolute inset-0 pointer-events-none overflow-hidden bg-black">
      <video autoplay muted loop playsinline poster="https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=2000&q=90" class="absolute inset-0 w-full h-full object-cover opacity-55 scale-105">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-cameraman-filming-with-a-professional-camera-34423-large.mp4" type="video/mp4">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-cinema-camera-lens-close-up-34425-large.mp4" type="video/mp4">
      </video>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14)_0%,rgba(0,0,0,0.86)_80%)]"></div>
      <div class="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-black/60 border border-[#d4af37]/30 text-[10px] sm:text-xs tracking-[0.25em] text-[#f3e5ab]">
        LAMA NASER AL-DARAWISH • لمى ناصر الدراويش
      </div>
    </div>`;

html = html.replace(/<div class="absolute inset-0 pointer-events-none overflow-hidden bg-\[#020306\]">[\s\S]*?<\/div>/, cinemaVideoBg);

// 4. إضافة زر واتساب ذهبي بارز في الواجهة الرئيسية وتحديث الزر العائم
const heroWaButton = `<a href="https://wa.me/970593055156?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20LUMENIIX%20(%D9%84%D9%85%D9%89%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A7%D9%88%D9%8A%D8%B4)%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D9%85%D8%B9%D9%83%D9%85" target="_blank" class="gold-wa-glow px-6 py-3.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 hover:scale-105 transition">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
          <span>واتساب VIP مباشر</span>
        </a>`;

if (!html.includes('واتساب VIP مباشر')) {
  html = html.replace('href="#catalog"', 'href="#catalog"');
  html = html.replace(/(<a href="#catalog"[\s\S]*?<\/a>)/, '$1\n        ' + heroWaButton);
}

// ترقية الزر العائم في الزاوية ليكون باللون الذهبي مع أيقونة واتساب
html = html.replace(
  /<span>VIP Concierge<\/span>/,
  '<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg><span>واتساب VIP</span>'
);

fs.writeFileSync('public/index.html', html);
console.log('LUXURY_BLACK_INTRO_AND_GOLD_WA_READY');
