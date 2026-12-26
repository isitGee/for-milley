/* ---- SONG SETTINGS ----
   By default the official lyric video is embedded from YouTube.
   To use your own legally obtained file instead, put it in assets/audio/
   and set SONG_FILE = 'assets/audio/wewe.mp3'                          */
const SONG_FILE = 'assets/audio/wewe.mp3';
const YOUTUBE_ID = 'aKBR5GsPaUU';

const $ = s => document.querySelector(s);
const screens = [...document.querySelectorAll('.screen')];
let current = 'envelope';

/* reveal things as they scroll into view */
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: .15 });

/* word-by-word writing effect */
document.querySelectorAll('[data-type]').forEach((p, n) => {
  const words = p.textContent.trim().split(/\s+/);
  p.textContent = '';
  words.forEach((w, i) => {
    const s = document.createElement('span');
    s.textContent = w;
    s.style.transitionDelay = (.5 + (n % 3) * .9 + i * .045) + 's';
    p.append(s, ' ');
  });
});

function show(id) {
  if (!document.getElementById(id)) id = 'envelope';
  current = id;
  screens.forEach(s => {
    const on = s.id === id;
    s.classList.toggle('active', on);
    s.inert = !on;
    if (!on) return;
    s.scrollTop = 0;
    s.querySelectorAll('.sr, [data-type]').forEach(el => setTimeout(() => seen.observe(el), 450));
  });
  if (id === 'song') loadSong();
  updateFab();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  if (b.classList.contains('envelope')) { loadSong(); audio?.play().catch(() => {}); }
  history.pushState({ s: b.dataset.go }, '');
  show(b.dataset.go);
});
addEventListener('popstate', e => show(e.state?.s || 'envelope'));  // phone back button works

/* ---- dashed trail + aeroplane ---- */
const board = $('.board'), plane = $('.plane');
function placePlane() {
  const path = $(matchMedia('(max-aspect-ratio:1/1)').matches ? '#tt' : '#tw');
  const vb = path.ownerSVGElement.viewBox.baseVal;
  const sx = board.clientWidth / vb.width, sy = board.clientHeight / vb.height;
  const d = path.getAttribute('d').replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${(x * sx).toFixed(1)} ${(y * sy).toFixed(1)}`);
  plane.style.offsetPath = `path('${d}')`;
}
new ResizeObserver(placePlane).observe(board);

/* ---- music ---- */
let audio, frame, playing = false, started = false;

function setPlaying(on) {
  playing = on;
  if (on) started = true;
  document.body.classList.toggle('playing', on);
  $('#play').setAttribute('aria-label', on ? 'Pause song' : 'Play song');
  updateFab();
}
function updateFab() { $('#fab').hidden = !started || current === 'song'; }

const tell = (func) => frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');

function loadSong() {
  const box = $('#video');
  if (frame || audio) return;
  $('#ytlink').href = 'https://www.youtube.com/watch?v=' + YOUTUBE_ID;
  if (SONG_FILE) {
    audio = new Audio(SONG_FILE);
    audio.loop = true;
    audio.onplay = () => setPlaying(true);
    audio.onpause = () => setPlaying(false);
    audio.onerror = () => { box.firstElementChild.textContent = 'The song file could not be loaded. Use the YouTube link below.'; };
    box.innerHTML = '<p class="fallback" style="font-size:1.6rem">♪ Wewe ♪<br>press play</p>';
    return;
  }
  frame = document.createElement('iframe');
  frame.title = 'Wewe by D Voice ft. Diamond Platnumz';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = `https://www.youtube.com/embed/${YOUTUBE_ID}?enablejsapi=1&playsinline=1&rel=0`;
  frame.onload = () => frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*');
  box.replaceChildren(frame);
}

addEventListener('message', e => {
  if (!frame || e.source !== frame.contentWindow) return;
  try {
    const state = JSON.parse(e.data).info?.playerState;
    if (state !== undefined) setPlaying(state === 1 || state === 3);
  } catch { /* not a player message */ }
});

function toggle() {
  if (audio) audio.paused ? audio.play().catch(() => {}) : audio.pause();
  else tell(playing ? 'pauseVideo' : 'playVideo');
}
$('#play').onclick = toggle;
$('#fab').onclick = toggle;

history.replaceState({ s: 'envelope' }, '');
