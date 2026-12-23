/* Personal details live here. Leave optional fields blank until the real details are ready. */
const APP_CONFIG = {
  secretCode: '1234',
  recipientName: '',
  senderName: '',
  sharedMemory: '',
  photoLeft: '',
  photoRight: '',
  photoLeftAlt: 'A favourite photo together',
  photoRightAlt: 'Another favourite photo together',
  audioUrl: '',
  trackTitle: 'OUR SONG',
  artistName: 'JUST FOR YOU'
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

if (APP_CONFIG.recipientName.trim()) {
  $('#unlock-subtitle').textContent = 'I tucked a few little things in here for you, ' + APP_CONFIG.recipientName.trim() + '.';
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

const audio = $('#audio-track');
const playButton = $('#play-toggle');
const vinyl = $('#vinyl');
const musicHint = $('#music-hint');
let playing = false;
if (APP_CONFIG.audioUrl) {
  audio.src = APP_CONFIG.audioUrl;
  musicHint.textContent = 'A little song, picked just for you. ♡';
} else {
  playButton.disabled = true;
  musicHint.textContent = 'Your song will go here when it is ready. ♡';
  playButton.setAttribute('aria-label', 'Add an audio file to enable playback');
}
playButton.addEventListener('click', async () => {
  if (!APP_CONFIG.audioUrl) {
    toast('Add your song file in APP_CONFIG.audioUrl first. ♡');
    return;
  }
  try {
    if (audio.paused) await audio.play();
    else audio.pause();
  } catch (error) {
    toast('That song did not play. Have a quick look at the audio file.');
  }
});
audio.addEventListener('play', () => {
  playing = true;
  vinyl.classList.add('playing');
  playButton.textContent = 'Ⅱ';
  playButton.setAttribute('aria-label', 'Pause song');
});
audio.addEventListener('pause', () => {
  playing = false;
  vinyl.classList.remove('playing');
  playButton.textContent = '▶';
  playButton.setAttribute('aria-label', 'Play song');
});
audio.addEventListener('ended', () => {
  playing = false;
  vinyl.classList.remove('playing');
  playButton.textContent = '▶';
  playButton.setAttribute('aria-label', 'Play song');
});
renderCode();