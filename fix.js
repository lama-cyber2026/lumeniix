const fs = require('fs');

// 1. تنظيف الواجهة وإصلاح أي خطأ في السكربت
let html = fs.readFileSync('public/index.html', 'utf8');
html = html.replace(/WhatsApp (?=كاميرات|عدسات|طائرات|إضاءة|مثبتات|أنظمة|ابحث)/g, '');
fs.writeFileSync('public/index.html', html);

// 2. التأكد من سلامة قاعدة البيانات وربط الفيديوهات العاملة
const videos = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
];

if (fs.existsSync('database.json')) {
  const db = JSON.parse(fs.readFileSync('database.json', 'utf8'));
  db.products.forEach((p, i) => p.video = videos[i % videos.length]);
  fs.writeFileSync('database.json', JSON.stringify(db, null, 2));
  console.log('ALL_RESTORED_COUNT:', db.products.length);
}
