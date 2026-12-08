const fs = require('fs');

const ytVideos = [
  "https://www.youtube.com/embed/v3u7N2E6j8w?autoplay=1&mute=1", // Sony FX6 Cinema Footage
  "https://www.youtube.com/embed/6v2L2UGZJAM?autoplay=1&mute=1", // RED Cinema 6K
  "https://www.youtube.com/embed/aqz-KE-bpKQ?autoplay=1&mute=1", // Cinema Showreel
  "https://www.youtube.com/embed/M7lc1UVf-VE?autoplay=1&mute=1", // Pro Lens Test
  "https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1&mute=1"  // Studio & Drone Footage
];

const db = JSON.parse(fs.readFileSync('database.json', 'utf8'));
db.products.forEach((p, i) => {
  p.video = ytVideos[i % ytVideos.length];
});
fs.writeFileSync('database.json', JSON.stringify(db, null, 2));

let html = fs.readFileSync('public/index.html', 'utf8');

// استبدال عنصر video في النافذة المنبثقة بـ iframe يدعم YouTube و MP4 معاً
html = html.replace(
  '<video id="modalVideo" controls autoplay loop muted playsinline class="w-full h-64 sm:h-80 object-cover"></video>',
  '<div id="modalMediaBox" class="w-full h-64 sm:h-80 bg-black"></div>'
);

// تحديث دالة openProduct لتشغل يوتيوب أو MP4 تلقائياً
const oldOpen = `const v = document.getElementById('modalVideo');
      v.src = activeProd.video || '/demo.mp4';
      v.load();
      v.play().catch(() => {});`;

const newOpen = `const box = document.getElementById('modalMediaBox');
      const url = activeProd.video || '';
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        let embedUrl = url;
        if (url.includes('watch?v=')) embedUrl = 'https://www.youtube.com/embed/' + url.split('watch?v=')[1].split('&')[0] + '?autoplay=1&mute=1';
        box.innerHTML = '<iframe src="' + embedUrl + '" class="w-full h-full border-0" allow="autoplay; encrypted-media" allowfullscreen></iframe>';
      } else {
        box.innerHTML = '<video src="' + url + '" controls autoplay loop muted playsinline class="w-full h-full object-cover"></video>';
      }`;

html = html.replace(oldOpen, newOpen);

// إيقاف الفيديو عند إغلاق النافذة
html = html.replace(
  "function closeModal(id) { document.getElementById(id).classList.add('hidden'); }",
  "function closeModal(id) { document.getElementById(id).classList.add('hidden'); if(id==='productModal') document.getElementById('modalMediaBox').innerHTML=''; }"
);

fs.writeFileSync('public/index.html', html);
console.log('YOUTUBE_CINEMA_READY');
