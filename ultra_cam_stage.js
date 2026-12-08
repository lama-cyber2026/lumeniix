const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

// 1. أنيميشن حركة الكاميرات السينمائية في الخلفية (تروح وتيجي بنعومة 3D مع إضاءة استوديو ذهبية)
const camStageCss = `<style>
  @keyframes royalCam1 {
    0%   { opacity: 0; transform: scale(1.16) translateX(2%) rotate(0.5deg); }
    6%   { opacity: 0.85; }
    24%  { opacity: 0.85; transform: scale(1.03) translateX(-2%) rotate(0deg); }
    30%  { opacity: 0; transform: scale(1.0) translateX(-3%); }
    100% { opacity: 0; }
  }
  @keyframes royalCam2 {
    0%, 24% { opacity: 0; transform: scale(1.03) translateX(-2%); }
    30%  { opacity: 0.85; }
    49%  { opacity: 0.85; transform: scale(1.15) translateX(2%) rotate(-0.5deg); }
    55%  { opacity: 0; transform: scale(1.18) translateX(3%); }
    100% { opacity: 0; }
  }
  @keyframes royalCam3 {
    0%, 49% { opacity: 0; transform: scale(1.16) translateY(2%); }
    55%  { opacity: 0.85; }
    74%  { opacity: 0.85; transform: scale(1.04) translateY(-2%); }
    80%  { opacity: 0; transform: scale(1.01) translateY(-3%); }
    100% { opacity: 0; }
  }
  @keyframes royalCam4 {
    0%, 74% { opacity: 0; transform: scale(1.04) translateX(2%); }
    80%  { opacity: 0.85; }
    95%  { opacity: 0.85; transform: scale(1.15) translateX(-2%); }
    100% { opacity: 0; transform: scale(1.17); }
  }
  @keyframes studioGoldSweep {
    0%, 100% { transform: translateX(-40%) rotate(-12deg); opacity: 0.25; }
    50%      { transform: translateX(40%) rotate(-12deg); opacity: 0.6; }
  }
</style></head>`;

html = html.replace('</head>', camStageCss);

// 2. استبدال الخلفية القديمة بعرض الكاميرات السينمائي الفاخر
const ultraHeroBg = `<div class="absolute inset-0 pointer-events-none overflow-hidden bg-[#020306]">
      <img src="https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=2000&q=95" class="absolute inset-0 w-full h-full object-cover" style="animation:royalCam1 28s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=95" class="absolute inset-0 w-full h-full object-cover" style="animation:royalCam2 28s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2000&q=95" class="absolute inset-0 w-full h-full object-cover" style="animation:royalCam3 28s infinite ease-in-out">
      <img src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=2000&q=95" class="absolute inset-0 w-full h-full object-cover" style="animation:royalCam4 28s infinite ease-in-out">
      <div class="absolute -inset-32 bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent blur-3xl" style="animation:studioGoldSweep 12s infinite ease-in-out"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,rgba(2,3,6,0.72)_82%)]"></div>
      <div class="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-black/65 border border-[#d4af37]/35 text-[10px] sm:text-xs tracking-[0.25em] text-[#f3e5ab]">
        LAMA NASER AL-DARAWISH • لمى ناصر الدراويش
      </div>
    </div>`;

html = html.replace(/<div class="absolute inset-0 pointer-events-none overflow-hidden bg-black">[\s\S]*?<\/div>\s*<\/div>/, ultraHeroBg);

fs.writeFileSync('public/index.html', html);
console.log('ULTRA_LUXURY_CAMERA_REEL_ACTIVE');
