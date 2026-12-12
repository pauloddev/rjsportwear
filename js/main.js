const zap = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a => a.href = zap(a.dataset.msg || 'Olá! Vim pela sua LinkPage e gostaria de mais informações 💪'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.r').forEach(el => io.observe(el));
} else document.querySelectorAll('.r').forEach(el => el.classList.add('v'));

const VIDEOS = Array.from({length: 5}, (_, i) => `v/v${i + 1}`);
/* carrossel: vídeo da vez em destaque, laterais em blur */
(() => {
  const flow = document.querySelector('.flow'), dots = document.querySelector('.dots');
  let cur = 0, seen = false, sound = false, x = null, swiped = false;
  const S = VIDEOS.map((src, i) => {
    const d = document.createElement('div'); d.className = 'slide';
    d.innerHTML = `<video data-src="${src}.mp4" poster="${src}.jpg" playsinline loop muted preload="none"></video><span class="snd">🔇 toque para ouvir</span>`;
    d.onclick = () => {
      if (swiped) return;
      if (i !== cur) return go(i);
      sound = !sound; play();
    };
    flow.appendChild(d); dots.appendChild(document.createElement('i')); return d;
  });
  function play() {
    S.forEach((s, i) => {
      const v = s.querySelector('video');
      if (i !== cur || !seen) return v.pause();
      if (!v.src) v.src = v.dataset.src;
      v.muted = !sound;
      v.play().catch(() => {});
      s.querySelector('.snd').textContent = sound ? '🔊 som ligado' : '🔇 toque para ouvir';
    });
  }
  function go(n) {
    const t = S.length; cur = (n + t) % t;
    S.forEach((s, i) => {
      s.className = 'slide' + (i === cur ? ' on' : i === (cur + 1) % t ? ' next' : i === (cur - 1 + t) % t ? ' prev' : '');
      dots.children[i].className = i === cur ? 'on' : '';
    });
    play();
  }
  document.querySelectorAll('#vitrine .nav button').forEach(b => b.onclick = () => go(cur + +b.dataset.d));
  flow.addEventListener('pointerdown', e => { x = e.clientX; swiped = false });
  flow.addEventListener('pointerup', e => {
    if (x !== null && Math.abs(e.clientX - x) > 40) { swiped = true; go(cur + (e.clientX < x ? 1 : -1)) }
    x = null;
  });
  flow.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() }, {threshold: .4}).observe(flow);
  go(0);
})();


/* intro com o logo redondo */
(() => {
  const el = document.getElementById('intro'); if (!el) return;
  document.body.classList.add('lock');
  const end = () => { el.classList.add('out'); document.body.classList.remove('lock'); setTimeout(() => el.remove(), 900) };
  setTimeout(end, 2300); el.addEventListener('click', end);
})();

/* menu fixo só aparece depois do topo, sem cobrir os botões da capa */
(() => {
  const d = document.querySelector('.dock'), h = document.querySelector('.hero'); if (!d || !h) return;
  d.classList.add('off');
  new IntersectionObserver(([e]) => d.classList.toggle('off', e.isIntersecting), {threshold: 0}).observe(h);
})();
