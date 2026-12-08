const fs = require('fs');

// 1. تحديث قاعدة البيانات بالمنتجات العشرة والفيديو المحلي /demo.mp4
const db = {
  products: [
    { id: 1, nameAr: "كاميرا سوني FX6 السينمائية الاحترافية", nameEn: "Sony FX6 Full-Frame Cinema Camera", category: "cameras", price: 5999, rentPerDay: 110, badgeAr: "الأكثر مبيعاً", badgeEn: "BEST SELLER", specsAr: "دقة 4K 120 إطار • حساسية مزدوجة للضوء • تركيز تلقائي فائق", specsEn: "4K 120fps • Dual Base ISO • Fast Hybrid AF", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 2, nameAr: "كاميرا RED KOMODO 6K سينما", nameEn: "RED KOMODO 6K Cinema Camera", category: "cameras", price: 6995, rentPerDay: 145, badgeAr: "سينما 6K", badgeEn: "6K CINEMA", specsAr: "مستشعر Global Shutter • تسجيل REDCODE RAW • هيكل مدمج", specsEn: "Global Shutter • REDCODE RAW • Compact Body", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 3, nameAr: "كاميرا ARRI ALEXA Mini LF", nameEn: "ARRI ALEXA Mini LF Production Kit", category: "cameras", price: 18500, rentPerDay: 350, badgeAr: "هوليوود", badgeEn: "HOLLYWOOD STD", specsAr: "مستشعر Large Format • مدى ديناميكي 14+ وقفة", specsEn: "Large Format Sensor • 14+ Stops Dynamic Range", image: "https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 4, nameAr: "عدسة سوني G Master 24-70mm f/2.8", nameEn: "Sony FE 24-70mm f/2.8 GM II Lens", category: "lenses", price: 2298, rentPerDay: 45, badgeAr: "عدسة أساسية", badgeEn: "PRO ZOOM", specsAr: "فتحة عدسة ثابتة f/2.8 • حدة سينمائية فائقة", specsEn: "Constant f/2.8 Aperture • Ultra-Sharp Optics", image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 5, nameAr: "عدسة سينمائية Cooke Anamorphic 50mm", nameEn: "Cooke Anamorphic/i 50mm T2.3", category: "lenses", price: 8400, rentPerDay: 160, badgeAr: "أنا مورفيك", badgeEn: "ANAMORPHIC", specsAr: "تأثير سينمائي عريض 2x • توهج عدسات دافئ", specsEn: "2x Anamorphic Squeeze • Classic Cinema Flare", image: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 6, nameAr: "درون DJI Inspire 3 السينمائي 8K", nameEn: "DJI Inspire 3 Full-Frame 8K Drone", category: "drones", price: 16499, rentPerDay: 290, badgeAr: "تصوير جوي 8K", badgeEn: "8K AERIAL", specsAr: "كاميرا Zenmuse X9-8K Air • تحكم مزدوج", specsEn: "Zenmuse X9-8K Air • Dual-Operator Control", image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 7, nameAr: "درون DJI Mavic 3 Pro Cine", nameEn: "DJI Mavic 3 Pro Cine Combo", category: "drones", price: 3899, rentPerDay: 85, badgeAr: "Apple ProRes", badgeEn: "PRORES", specsAr: "3 عدسات Hasselblad • ذاكرة SSD داخلية 1TB", specsEn: "Triple Hasselblad Cameras • 1TB Internal SSD", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 8, nameAr: "إضاءة Aputure LS 600d Pro", nameEn: "Aputure Light Storm 600d Pro", category: "lighting", price: 1890, rentPerDay: 50, badgeAr: "إضاءة استوديو", badgeEn: "STUDIO KEY", specsAr: "قوة 600 واط • تحكم لاسلكي عبر تطبيق Sidus Link", specsEn: "600W Output • Sidus Link Wireless Control", image: "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 9, nameAr: "مثبت كاميرات DJI Ronin 2 Pro", nameEn: "DJI Ronin 2 Professional 3-Axis Gimbal", category: "stabilizers", price: 8399, rentPerDay: 140, badgeAr: "ثبات مطلق", badgeEn: "HEAVY DUTY", specsAr: "يتحمل حتى 13.6 كجم • ألياف كربون", specsEn: "13.6kg Payload • Carbon Fiber Monocoque", image: "https://images.unsplash.com/photo-1585670210693-e7fdd16b142e?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" },
    { id: 10, nameAr: "باقة الصوت السينمائي Sennheiser MKH 416", nameEn: "Sennheiser MKH 416 + MixPre-6 Kit", category: "audio", price: 2150, rentPerDay: 55, badgeAr: "صوت 32-Bit", badgeEn: "32-BIT AUDIO", specsAr: "مايكروفون سينمائي احترافي • تسجيل 32-Bit بدون تشويش", specsEn: "Broadcast Shotgun Mic • 32-Bit Float Recorder", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80", video: "/demo.mp4" }
  ],
  orders: [
    { id: "ORD-101", customerName: "شركة أبعاد للإنتاج", phone: "0599123456", type: "تأجير (3 أيام)", items: "Sony FX6 + 24-70mm GM", dates: "2026-12-10 -> 2026-12-13", total: 465, status: "مؤكد" }
  ],
  messages: [
    { id: 1, name: "أحمد المحتسب", phone: "0598765432", subject: "حجز معدات تصوير إعلان", message: "مرحباً، نرغب بحجز باقة إضاءة وكاميرا RED الأسبوع القادم.", date: "2026-12-07" }
  ]
};
fs.writeFileSync('database.json', JSON.stringify(db, null, 2));

// 2. إصلاح استدعاء الفيديو في index.html دون المساس ببقية الكود
let html = fs.readFileSync('public/index.html', 'utf8');
html = html.replace(/<video autoplay loop muted playsinline[^>]*>[\s\S]*?<\/video>/, '<video autoplay loop muted playsinline class="absolute inset-0 w-full h-full object-cover opacity-35"><source src="/demo.mp4" type="video/mp4"></video>');
fs.writeFileSync('public/index.html', html);
console.log('REBUILD_SUCCESS');
