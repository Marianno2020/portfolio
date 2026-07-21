/* ============================================================
   DONNÉES DES PROJETS — remplace "src" par tes propres fichiers
   (images: chemin vers ta capture d'écran / photo)
   (vidéos: chemin vers ton .mp4 ou lien direct)
   ============================================================ */
const projects = [
  {
    cat: "mobile",
    frame: "phone",
    type: "image",
    src: "https://picsum.photos/seed/mobile1/400/800",
    title: "App Mobile — Gestion de tâches",
    desc: "Application Flutter avec synchronisation temps réel.",
    tags: ["Flutter", "Firebase"]
  },
  {
    cat: "mobile",
    frame: "phone",
    type: "image",
    src: "https://picsum.photos/seed/mobile2/400/800",
    title: "App Mobile — E-commerce",
    desc: "Interface React Native, paiement intégré.",
    tags: ["React Native", "API REST"]
  },
  {
    cat: "web",
    frame: "browser",
    type: "image",
    src: "https://picsum.photos/seed/web1/700/440",
    title: "Plateforme de gestion scolaire",
    desc: "Back-office complet développé avec Laravel.",
    tags: ["Laravel", "MySQL"]
  },
  {
    cat: "web",
    frame: "browser",
    type: "image",
    src: "https://picsum.photos/seed/web2/700/440",
    title: "Site vitrine + CMS",
    desc: "Développé avec CodeIgniter et React côté front.",
    tags: ["CodeIgniter", "React"]
  },
  {
    cat: "video",
    frame: "video-thumb",
    type: "video",
    thumb: "https://picsum.photos/seed/apkdemo/700/440",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    title: "Démo MyAPK",
    desc: "Démonstration de l'application mobile en conditions réelles.",
    tags: ["Flutter", "APK"]
  },
  {
    cat: "video",
    frame: "video-thumb",
    type: "video",
    thumb: "https://picsum.photos/seed/webdemo/700/440",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    title: "Démo Web",
    desc: "Parcours utilisateur complet sur la plateforme web.",
    tags: ["Laravel", "React"]
  }
];

const grid = document.getElementById('projGrid');

projects.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'proj-card';
  card.dataset.cat = p.cat;
  card.style.animationDelay = (i * 0.06) + 's';

  const mediaHtml = p.type === 'image'
    ? `<img src="${p.src}" alt="${p.title}" loading="lazy">`
    : `<img src="${p.thumb}" alt="${p.title}" loading="lazy"><div class="play-btn"><i class="fas fa-play"></i></div>`;

  const browserBar = p.frame === 'browser' ? `<div class="browser-bar"><span></span><span></span><span></span></div>` : '';

  card.innerHTML = `
    <div class="proj-eyebrow"><span class="dot"></span> ${p.cat === 'video' ? 'Vidéo' : p.cat}</div>
    <div class="device ${p.frame}" data-index="${i}">
      ${browserBar}
      ${mediaHtml}
    </div>
    <div class="proj-body">
      <h3 class="proj-name">${p.title}</h3>
      <p class="proj-desc">${p.desc}</p>
      <div class="proj-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    </div>
  `;
  grid.appendChild(card);
});

/* Filtres */
document.querySelectorAll('.proj-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.proj-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.proj-card').forEach(card => {
      card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f);
    });
  });
});

/* Lightbox */
const lightbox = document.getElementById('lightbox');
const lbMedia = document.getElementById('lightboxMedia');
const lbTitle = document.getElementById('lightboxTitle');
const lbDesc = document.getElementById('lightboxDesc');

document.querySelectorAll('.device').forEach(dev => {
  dev.addEventListener('click', () => {
    const p = projects[dev.dataset.index];
    lbMedia.innerHTML = p.type === 'image'
      ? `<img src="${p.src}" alt="${p.title}">`
      : `<video src="${p.src}" controls autoplay></video>`;
    lbTitle.textContent = p.title;
    lbDesc.textContent = p.desc;
    lightbox.classList.add('open');
  });
});

function closeLightbox(){
  lightbox.classList.remove('open');
  lbMedia.innerHTML = '';
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });