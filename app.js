/* Personal details live here. Leave optional fields blank until the real details are ready. */
const APP_CONFIG = {
  secretCode: '0508',
  recipientName: 'My Shadow',
  senderName: 'Lou',
  sharedMemory: '',
  photoLeft: 'assets/photo-bike.webp',
  photoRight: 'assets/photo-my-shadow.webp',
  photoMemory: 'assets/photo-memory.webp',
  photoLeftAlt: 'Lou out cycling on a sunny day',
  photoRightAlt: 'My Shadow smiling in the evening',
  spotifyTrackId: '6QKpHmO41jkd9pTp0FfmHs',
  spotifyUrl: 'https://open.spotify.com/track/6QKpHmO41jkd9pTp0FfmHs',
  trackTitle: 'A SONG FOR US',
  artistName: 'PICKED FOR YOU'
};

const pages = ['code', 'unlocked', 'tulips', 'playlist', 'letter', 'end'];
let enteredCode = '';
let currentPage = 'code';
let toastTimer;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function showPage(name) {
  if (!pages.includes(name)) return;
  currentPage = name;
  $$('.page').forEach(page => page.classList.toggle('active', page.id === 'page-' + name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const heading = $('#page-' + name + ' h1, #page-' + name + ' h2');
  if (heading) heading.focus({ preventScroll: true });
}

function renderCode() {
  $$('#code-slots .slot').forEach((slot, index) => {
    const filled = index < enteredCode.length;
    slot.textContent = filled ? '♥' : '♡';
    slot.classList.toggle('filled', filled);
  });
  $('#code-slots').setAttribute('aria-label', 'Four-digit secret code, ' + enteredCode.length + ' of 4 numbers entered');
}

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => element.classList.remove('show'), 2600);
}

function pressKey(key) {
  const feedback = $('#code-feedback');
  if (key === 'back') {
    enteredCode = enteredCode.slice(0, -1);
    feedback.textContent = '';
  } else if (key === 'enter') {
    if (enteredCode.length !== 4) {
      feedback.textContent = 'Just four numbers first, love. ♡';
      return;
    }
    if (enteredCode === String(APP_CONFIG.secretCode)) {
      feedback.textContent = 'There you are. Come on in. ♡';
      window.setTimeout(() => showPage('unlocked'), 180);
    } else {
      feedback.textContent = 'Not that one, love. Give it another try. ♡';
      enteredCode = '';
    }
  } else if (/^\d$/.test(key) && enteredCode.length < 4) {
    enteredCode += key;
    feedback.textContent = '';
  }
  renderCode();
}

$$('.key').forEach(button => button.addEventListener('click', () => pressKey(button.dataset.key)));
document.addEventListener('keydown', event => {
  if (currentPage !== 'code') return;
  if (/^\d$/.test(event.key)) { event.preventDefault(); pressKey(event.key); }
  else if (event.key === 'Backspace') { event.preventDefault(); pressKey('back'); }
  else if (event.key === 'Enter') { event.preventDefault(); pressKey('enter'); }
});
$$('[data-next]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.next)));
$$('[data-back]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.back)));
$$('[data-goto]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.goto)));
$('#restart').addEventListener('click', () => {
  enteredCode = '';
  renderCode();
  $('#code-feedback').textContent = '';
  showPage('code');
});

function addPhoto(targetId, source, altText) {
  if (!source) return;
  const image = document.createElement('img');
  image.src = source;
  image.alt = altText;
  image.loading = 'lazy';
  $(targetId).replaceChildren(image);
}
addPhoto('#photo-left', APP_CONFIG.photoLeft, APP_CONFIG.photoLeftAlt);
addPhoto('#photo-right', APP_CONFIG.photoRight, APP_CONFIG.photoRightAlt);
addPhoto('#photo-memory', APP_CONFIG.photoMemory, 'A little memory to keep close.');

if (APP_CONFIG.recipientName.trim()) {
  $('#unlock-subtitle').textContent = 'I tucked a few little things in here for you, ' + APP_CONFIG.recipientName.trim() + '.';
  $('#letter-greeting').textContent = APP_CONFIG.recipientName.trim() + ',';
}
if (APP_CONFIG.sharedMemory.trim()) {
  const memory = $('#letter-memory');
  memory.textContent = APP_CONFIG.sharedMemory.trim();
  memory.hidden = false;
}
if (APP_CONFIG.senderName.trim()) {
  $('#letter-sign').textContent = 'All my love, ' + APP_CONFIG.senderName.trim() + ' ♡';
}
$('#track-title').textContent = APP_CONFIG.trackTitle;
$('#artist-name').textContent = APP_CONFIG.artistName;
$('#track-caption').textContent = APP_CONFIG.trackTitle;
$('#artist-caption').textContent = APP_CONFIG.artistName;

const spotifyPlayer = $('#spotify-player');
const spotifyOpen = $('#spotify-open');
if (spotifyPlayer && /^[A-Za-z0-9]+$/.test(APP_CONFIG.spotifyTrackId)) {
  spotifyPlayer.src = 'https://open.spotify.com/embed/track/' + APP_CONFIG.spotifyTrackId + '?utm_source=generator';
}
if (spotifyOpen) spotifyOpen.href = APP_CONFIG.spotifyUrl;

renderCode();