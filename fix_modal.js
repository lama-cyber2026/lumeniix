const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

// استبدال دالة openProduct بالكامل باستخدام تعبير نمطي دقيق
const cleanOpenProduct = `function openProduct(id) {
      activeProd = products.find(p => p.id === id);
      if (!activeProd) return;
      const box = document.getElementById('modalMediaBox');
      const url = activeProd.video || '';
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        let embedUrl = url;
        if (url.includes('watch?v=')) {
          embedUrl = 'https://www.youtube.com/embed/' + url.split('watch?v=')[1].split('&')[0] + '?autoplay=1&mute=1';
        }
        box.innerHTML = '<iframe src="' + embedUrl + '" class="w-full h-full border-0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      } else {
        box.innerHTML = '<video src="' + url + '" controls autoplay loop muted playsinline class="w-full h-full object-cover"></video>';
      }
      document.getElementById('modalBadge').innerText = lang === 'ar' ? (activeProd.badgeAr || '') : (activeProd.badgeEn || '');
      document.getElementById('modalTitle').innerText = lang === 'ar' ? activeProd.nameAr : activeProd.nameEn;
      document.getElementById('modalSpecs').innerText = lang === 'ar' ? (activeProd.specsAr || '') : (activeProd.specsEn || '');
      document.getElementById('modalBuyPrice').innerText = '$' + activeProd.price.toLocaleString();
      document.getElementById('modalRentPrice').innerText = '$' + activeProd.rentPerDay + (lang === 'ar' ? '/يوم' : '/day');
      const waText = encodeURIComponent('مرحباً LUMENIIX، أستفسر عن: ' + activeProd.nameAr + ' ($' + activeProd.price + ')');
      document.getElementById('modalWaBtn').href = 'https://wa.me/970593055156?text=' + waText;
      setOrderMode('BUY');
      document.getElementById('productModal').classList.remove('hidden');
    }`;

html = html.replace(/function openProduct\(id\)[\s\S]*?function setOrderMode\(mode\)/, cleanOpenProduct + '\n\n    function setOrderMode(mode)');

// التأكد من وجود modalMediaBox داخل نافذة المنتج
if (!html.includes('id="modalMediaBox"')) {
  html = html.replace(/<video id="modalVideo"[\s\S]*?<\/video>/, '<div id="modalMediaBox" class="w-full h-64 sm:h-80 bg-black"></div>');
}

fs.writeFileSync('public/index.html', html);
console.log('MODAL_FIXED_SUCCESS');
