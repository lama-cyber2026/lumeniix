const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const DB_FILE = path.join(__dirname, 'database.json');

const initialData = {
  products: [
    {
      id: 1,
      category: 'cameras',
      nameEn: 'RED V-RAPTOR 8K VV Cinema Camera',
      nameAr: 'كاميرا سينمائية RED V-RAPTOR 8K VV',
      price: 24500,
      rentPerDay: 350,
      badgeEn: 'FLAGSHIP 8K',
      badgeAr: 'الأكثر طلباً 8K',
      specsEn: '8K VV Sensor • 17+ Stops Dynamic Range • 120fps at 8K',
      specsAr: 'حساس 8K كامل • 17 وقفة ديناميكية • تصوير 120 إطار/ثانية',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-man-filming-with-a-professional-camera-34487-large.mp4',
      stock: 4
    },
    {
      id: 2,
      category: 'cameras',
      nameEn: 'Sony FX6 Full-Frame Cinema Line',
      nameAr: 'كاميرا سوني FX6 السينمائية الاحترافية',
      price: 5999,
      rentPerDay: 110,
      badgeEn: 'BEST SELLER',
      badgeAr: 'الأكثر مبيعاً',
      specsEn: '4K 120p • Dual Base ISO 800/12800 • Fast Hybrid AF',
      specsAr: 'دقة 4K 120 إطار • حساسية مزدوجة للضوء • تركيز تلقائي فائق',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-cameraman-filming-in-a-studio-34485-large.mp4',
      stock: 7
    },
    {
      id: 3,
      category: 'cameras',
      nameEn: 'ARRI Alexa Mini LF Production Pack',
      nameAr: 'باقة كاميرا ARRI Alexa Mini LF للإنتاج السينمائي',
      price: 58000,
      rentPerDay: 650,
      badgeEn: 'HOLLYWOOD STD',
      badgeAr: 'معيار هوليوود',
      specsEn: 'Large Format 4.5K • ARRI Color Science • ARRIRAW',
      specsAr: 'حساس كبير 4.5K • ألوان ARRI الأسطورية • خام سينمائي',
      image: 'https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-film-crew-working-on-set-34489-large.mp4',
      stock: 2
    },
    {
      id: 4,
      category: 'lenses',
      nameEn: 'Cooke Anamorphic /i SF 50mm T2.3',
      nameAr: 'عدسة سينمائية Cooke Anamorphic 50mm T2.3',
      price: 18900,
      rentPerDay: 220,
      badgeEn: 'ANAMORPHIC',
      badgeAr: 'توهج سينمائي',
      specsEn: '2x Anamorphic Squeeze • Classic Oval Bokeh • PL Mount',
      specsAr: 'ضغط أنامورفيك 2x • عزل بيضاوي كلاسيكي • مخرج PL',
      image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-camera-lens-focusing-34486-large.mp4',
      stock: 5
    },
    {
      id: 5,
      category: 'lenses',
      nameEn: 'Sony FE 24-70mm f/2.8 GM II',
      nameAr: 'عدسة سوني ماستر 24-70mm f/2.8 الجيل الثاني',
      price: 2299,
      rentPerDay: 45,
      badgeEn: 'G-MASTER',
      badgeAr: 'فئة G-Master',
      specsEn: 'Constant f/2.8 • 4 XD Linear Motors • Ultra-Light 695g',
      specsAr: 'فتحة عدسة ثابتة 2.8 • محركات تركيز فائقة السرعة • وزن خفيف',
      image: 'https://images.unsplash.com/photo-1519638831568-d9897f54ed69?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-photographer-adjusting-camera-lens-34490-large.mp4',
      stock: 12
    },
    {
      id: 6,
      category: 'drones',
      nameEn: 'DJI Inspire 3 8K Cinema Drone',
      nameAr: 'طائرة تصوير سينمائي DJI Inspire 3 بدقة 8K',
      price: 16499,
      rentPerDay: 290,
      badgeEn: '8K AERIAL',
      badgeAr: 'تصوير جوي 8K',
      specsEn: 'Zenmuse X9-8K Air • Dual-Operator • RTK Centimeter Positioning',
      specsAr: 'كاميرا X9-8K • تحكم مزدوج للطيار والمصور • دقة RTK فائقة',
      image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4',
      stock: 3
    },
    {
      id: 7,
      category: 'drones',
      nameEn: 'DJI Mavic 3 Pro Cine Triple-Camera',
      nameAr: 'درون DJI Mavic 3 Pro Cine ثلاثي الكاميرات',
      price: 4799,
      rentPerDay: 95,
      badgeEn: 'APPLE PRORES',
      badgeAr: 'دعم ProRes',
      specsEn: '4/3 CMOS Hasselblad • 1TB Built-in SSD • 43-Min Flight',
      specsAr: 'حساس هاسيلبلاد • ذاكرة داخلية 1 تيرابايت • طيران 43 دقيقة',
      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-flying-over-a-mountain-ridge-at-sunset-34491-large.mp4',
      stock: 6
    },
    {
      id: 8,
      category: 'lighting',
      nameEn: 'Aputure LS 600c Pro RGBWW LED',
      nameAr: 'إضاءة استوديو Aputure LS 600c Pro RGBWW',
      price: 2490,
      rentPerDay: 65,
      badgeEn: '600W RGBWW',
      badgeAr: 'قوة 600 واط',
      specsEn: '2300K-10000K CCT • Full Color RGB • Weather-Resistant',
      specsAr: 'تحكم كامل بالألوان ودرجة الحرارة • مقاومة للطقس • تحكم لاسلكي',
      image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-studio-lighting-setup-for-a-shoot-34488-large.mp4',
      stock: 9
    },
    {
      id: 9,
      category: 'stabilizers',
      nameEn: 'DJI Ronin 4D-6K Cinema Gimbal Rig',
      nameAr: 'نظام تثبيت وكاميرا DJI Ronin 4D-6K المتكامل',
      price: 6799,
      rentPerDay: 140,
      badgeEn: '4-AXIS GIMBAL',
      badgeAr: 'تثبيت رباعي المحاور',
      specsEn: 'Active Z-Axis Stabilization • LiDAR Focusing • Wireless Video',
      specsAr: 'تثبيت نشط للمحور الرابع • تركيز بالليزر LiDAR • بث لاسلكي',
      image: 'https://images.unsplash.com/photo-1579547945413-497e1b99dac0?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-man-filming-with-a-gimbal-stabilizer-34492-large.mp4',
      stock: 4
    },
    {
      id: 10,
      category: 'audio',
      nameEn: 'Sennheiser MKH 416 + Sound Devices MixPre-6 II',
      nameAr: 'باقة الصوت السينمائي Sennheiser MKH 416 + MixPre-6',
      price: 2150,
      rentPerDay: 55,
      badgeEn: '32-BIT FLOAT',
      badgeAr: 'صوت 32-Bit نقي',
      specsEn: 'Broadcast Shotgun Mic • 32-Bit Float Recording • Timecode',
      specsAr: 'مايكروفون سينمائي احترافي • تسجيل 32-Bit بدون تشويش',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-audio-engineer-working-at-a-mixing-console-34493-large.mp4',
      stock: 8
    }
  ],
  orders: [
    {
      id: 'LMX-1001',
      customerName: 'أحمد منصور',
      phone: '0599123456',
      type: 'RENT',
      items: 'Sony FX6 + Sony FE 24-70mm GM II',
      dates: '2026-12-10 -> 2026-12-13 (3 Days)',
      total: 465,
      status: 'Confirmed'
    }
  ],
  messages: [
    {
      id: 1,
      name: 'سارة العملة',
      phone: '0598765432',
      subject: 'استفسار عن باقة تصوير وثائقي',
      message: 'مرحباً لمى، نحتاج استئجار كاميرا FX6 مع إضاءة Aputure لمدة أسبوع في الخليل.',
      date: '2026-12-07'
    }
  ]
};

if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
}

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// API Endpoints
app.get('/api/products', (req, res) => {
  res.json(readDB().products);
});

app.post('/api/products', (req, res) => {
  const db = readDB();
  const newProd = { id: Date.now(), ...req.body, stock: Number(req.body.stock) || 5 };
  db.products.unshift(newProd);
  writeDB(db);
  res.json(newProd);
});

app.delete('/api/products/:id', (req, res) => {
  const db = readDB();
  db.products = db.products.filter(p => p.id !== Number(req.params.id));
  writeDB(db);
  res.json({ success: true });
});

app.get('/api/orders', (req, res) => {
  res.json(readDB().orders);
});

app.post('/api/orders', (req, res) => {
  const db = readDB();
  const order = {
    id: 'LMX-' + Math.floor(1000 + Math.random() * 9000),
    ...req.body,
    status: 'Pending Verification',
    createdAt: new Date().toISOString().split('T')[0]
  };
  db.orders.unshift(order);
  writeDB(db);
  res.json(order);
});

app.get('/api/messages', (req, res) => {
  res.json(readDB().messages);
});

app.post('/api/messages', (req, res) => {
  const db = readDB();
  const msg = {
    id: Date.now(),
    ...req.body,
    date: new Date().toISOString().split('T')[0]
  };
  db.messages.unshift(msg);
  writeDB(db);
  res.json({ success: true, msg });
});

app.use((req, res) => res.status(404).sendFile(__dirname + '/public/404.html'));

app.listen(3000, () => console.log('LUMENIIX Backend running on port 3000'));
