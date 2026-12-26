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

const pages = ['code', 'unlocked', 'gift-opening', 'tulips', 'playlist', 'letter', 'wishes', 'end'];
const giftDetails = {
  tulips: {
    title: 'Some flowers',
    eyebrow: 'A little colour, just for you',
    subtitle: 'I wish I could hand these to you right now.',
    status: 'A little bouquet, picked with you in mind.'
  },
  playlist: {
    title: 'A song for us',
    eyebrow: 'Something to listen to together',
    subtitle: 'Some songs just make me think of you.',
    status: 'Turn the volume up a little. ♡'
  },
  letter: {
    title: 'A letter from my heart',
    eyebrow: 'A few words I wanted you to have',
    subtitle: 'Some things are easier to put into a letter.',
    status: 'This one comes straight from my heart.'
  },
  wishes: {
    title: 'Our wishes',
    eyebrow: 'A little space for your dreams',
    subtitle: 'I want to hear what you are wishing for.',
    status: 'This gift is all about the things you dream of.'
  }
};

let enteredCode = '';
let currentPage = 'code';
let selectedGift = 'tulips';
let giftOpenTimer;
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

function startGiftOpening(target) {
  if (!giftDetails[target]) return;
  selectedGift = target;
  const gift = giftDetails[target];
  $('#opening-title').textContent = gift.title;
  $('#opening-eyebrow').textContent = gift.eyebrow;
  $('#opening-subtitle').textContent = gift.subtitle;
  $('#opening-status').textContent = gift.status;
  $('#open-gift-button').disabled = false;
  $('#open-gift-button').textContent = 'Open your gift  ♡';
  $('#opening-gift').classList.remove('is-opening');
  window.clearTimeout(giftOpenTimer);
  showPage('gift-opening');
}

function openSelectedGift() {
  const button = $('#open-gift-button');
  const box = $('#opening-gift');
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = 'A little surprise…';
  $('#opening-status').textContent = 'Here it comes. ♡';
  box.classList.remove('is-opening');
  void box.offsetWidth;
  box.classList.add('is-opening');
  giftOpenTimer = window.setTimeout(() => {
    showPage(selectedGift);
    button.disabled = false;
    box.classList.remove('is-opening');
  }, 850);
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
  toastTimer = window.setTimeout(() => element.classList.remove('show'), 2800);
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
$$('[data-gift]').forEach(button => button.addEventListener('click', () => startGiftOpening(button.dataset.gift)));
$('#open-gift-button').addEventListener('click', openSelectedGift);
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
  const target = $(targetId);
  if (target) target.replaceChildren(image);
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
  $('#letter-sign').textContent = 'Always, forever. 💗 — ' + APP_CONFIG.senderName.trim();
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

function buildWishNote() {
  const coupleWishes = $('#couple-wishes').value.trim();
  const birthdayWishlist = $('#birthday-wishlist').value.trim();
  const extraWish = $('#extra-wish').value.trim();
  if (!coupleWishes && !birthdayWishlist && !extraWish) {
    toast('Add a few words first. I would love to hear them. ♡');
    return '';
  }
  const recipient = APP_CONFIG.recipientName || 'you';
  const lines = [
    'A few wishes from ' + recipient,
    '',
    'FOR US',
    coupleWishes || 'Not filled in yet.',
    '',
    'BIRTHDAY WISHLIST',
    birthdayWishlist || 'Not filled in yet.',
    '',
    'ONE MORE THING',
    extraWish || 'Not filled in yet.',
    '',
    'Sent with love to ' + APP_CONFIG.senderName + '.'
  ];
  return lines.join('\n');
}

function downloadWishNote(note) {
  const file = new Blob([note], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'my-wishes-for-Lou.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Your note is ready to keep or send. ♡');
}

$('#download-wishes').addEventListener('click', () => {
  const note = buildWishNote();
  if (note) downloadWishNote(note);
});

const wishesForm = $('#wishes-form');
const wishesSubmitButton = $('#share-wishes');
const wishesStatus = $('#wishes-status');

wishesForm.addEventListener('submit', async event => {
  event.preventDefault();

  const note = buildWishNote();
  if (!note) return;

  const originalButtonText = wishesSubmitButton.textContent;
  wishesSubmitButton.disabled = true;
  wishesSubmitButton.textContent = 'Sending…';
  wishesStatus.textContent = 'Sending your wishes… ♡';

  try {
    const formData = new FormData(wishesForm);
    formData.append('recipient', APP_CONFIG.recipientName);
    formData.append('sender', APP_CONFIG.senderName);

    const response = await fetch(wishesForm.action, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });

    let result = {};
    try {
      result = await response.json();
    } catch (error) {
      result = {};
    }

    if (!response.ok) {
      const details = Array.isArray(result.errors)
        ? result.errors.map(item => item.message).filter(Boolean).join(' ')
        : '';
      throw new Error(details || 'The form could not be sent right now.');
    }

    wishesForm.reset();
    wishesStatus.textContent = 'Sent with love. Your answers are on their way to Lou. ♡';
    toast('Your wishes are on their way to Lou. ♡');
  } catch (error) {
    wishesStatus.textContent = 'I could not send your wishes just now. Please try again, or save them as a note. ♡';
    toast('Your wishes could not be sent. Please try again. ♡');
  } finally {
    wishesSubmitButton.disabled = false;
    wishesSubmitButton.textContent = originalButtonText;
  }
});
renderCode();