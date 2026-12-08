
const fs = require('fs');

const pages = ['public/about.html', 'public/guide.html', 'public/policies.html', 'public/contact.html', 'public/404.html'];

const responsiveCss = `

    html { font-size: clamp(14px, 1.1vw, 18px); scroll-behavior: smooth; }

    img, video { max-width: 100%; height: auto; }

    @media (max-width: 640px) {

      nav .max-w-6xl { flex-direction: column; align-items: center; text-align: center; gap: 0.75rem; }

      main { padding-top: 2.5rem !important; padding-bottom: 2.5rem !important; }

    }

    @media (min-width: 641px) and (max-width: 1024px) { main { max-width: 90% !important; } }

    @media (min-width: 1440px) { main { max-width: 1200px !important; } }

  </style>`;



pages.forEach(file => {

  if (fs.existsSync(file)) {

    let content = fs.readFileSync(file, 'utf8');

    if (!content.includes('clamp(14px')) {

      fs.writeFileSync(file, content.replace('</style>', responsiveCss));

    }

  }

});



if (fs.existsSync('server.js')) {

  let srv = fs.readFileSync('server.js', 'utf8');

  if (!srv.includes('404.html')) {

    srv = srv.replace(/app\.listen\(/, `app.use((req, res) => res.status(404).sendFile(__dirname + '/public/404.html'));\n\napp.listen(`);

    fs.writeFileSync('server.js', srv);

  }

}

console.log('5_PAGES_AND_404_READY_100');

