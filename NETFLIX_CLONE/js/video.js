/* Put your videos here: 'Title name': 'file path or YouTube link' */
const VIDEOS = {
  'Stranger Nights': 'videos/1.mp4',
  'Money Vault': 'videos/2.mp4',
};

/* phones: switch off the 3D scene and smooth-scroll library */
if (matchMedia('(max-width: 900px), (pointer: coarse)').matches) {
  window.THREE = undefined;
  window.Lenis = undefined;
}

window.openPlayer = (t, notify) => {
  const src = VIDEOS[t.title];
  if (!src) return notify(`No video added for “${t.title}” yet`);

  const box = document.createElement('div');
  box.className = 'player';
  box.setAttribute('data-lenis-prevent', '');
  const yt = src.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  box.innerHTML = (yt
    ? `<iframe src="https://www.youtube.com/embed/${yt[1]}?autoplay=1&playsinline=1" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`
    : `<video src="${src}" controls autoplay playsinline preload="metadata"></video>`)
    + '<button class="player-close" aria-label="Close player">✕</button>';
  document.body.appendChild(box);
  document.body.classList.add('playing');

  const video = box.querySelector('video');
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  function close() {
    if (video) video.pause();
    box.remove();
    document.body.classList.remove('playing');
    document.removeEventListener('keydown', onKey);
  }
  box.querySelector('.player-close').onclick = close;
  document.addEventListener('keydown', onKey);
  if (video) video.onerror = () => { close(); notify(`Could not load ${src}`); };
};

/* open the player when script.js shows its "Now playing" message */
new MutationObserver((list) => {
  for (const m of list) {
    const el = m.target.classList && m.target.classList.contains('toast') ? m.target : null;
    const hit = el && el.textContent.match(/Now playing “(.+)” \(demo\)/);
    if (hit) { el.textContent = ''; el.classList.remove('show'); window.openPlayer({ title: hit[1] }, (msg) => alert(msg)); return; }
  }
}).observe(document.documentElement, { childList: true, subtree: true });