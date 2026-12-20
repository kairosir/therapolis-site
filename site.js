// Language: the visitor's choice, else the browser's language.
const root = document.documentElement;
root.classList.add('js');
for (const e of document.querySelectorAll('[hidden]')) e.hidden = false;
const pictures = [...document.querySelectorAll('[data-ru]')].map(i => [i, { en: i.alt, ru: i.dataset.ru }]);
const titles = { en: 'Therapolis: life and business by the sea', ru: 'Therapolis: жизнь и бизнес у моря' };
function speak(l) {
  root.dataset.l = root.lang = l;
  document.title = titles[l];
  for (const [i, words] of pictures) i.alt = words[l];
  for (const b of document.querySelectorAll('[data-set]')) b.setAttribute('aria-pressed', String(b.dataset.set === l));
}
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
speak(saved === 'ru' || saved === 'en' ? saved : (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
for (const b of document.querySelectorAll('[data-set]')) b.addEventListener('click', () => {
  speak(b.dataset.set);
  try { localStorage.setItem('lang', b.dataset.set); } catch {}
});

// The clock runs from morning to midnight as the page scrolls.
const face = document.getElementById('time');
const parts = [...document.querySelectorAll('[data-time]')];
let waiting = false;
function tick() {
  waiting = false;
  const at = innerHeight * .25;
  let now = +parts[0].dataset.time;
  parts.forEach((p, i) => {
    const r = p.getBoundingClientRect();
    if (r.top > at) return;
    const from = +p.dataset.time, to = i + 1 < parts.length ? +parts[i + 1].dataset.time : 1439;
    // the hour of the heading stays while it is being read, then time runs on
    now = from + (to - from) * Math.min(1, Math.max(0, (at - r.top) / r.height - .6) / .4);
  });
  const m = Math.round(now);
  face.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  root.classList.toggle('late', m >= 1110);
}
addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(tick); } }, { passive: true });
addEventListener('resize', tick);
tick();
