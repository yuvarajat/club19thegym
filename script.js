const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const headerInner = document.querySelector('.header-inner');
const mobileLayout = window.matchMedia('(max-width: 780px)');

function setMenuOpen(open) {
  navigation.hidden = mobileLayout.matches && !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function syncMenuLayout() {
  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(false);
}

headerInner.classList.add('has-menu');
syncMenuLayout();
mobileLayout.addEventListener('change', syncMenuLayout);
menuButton.addEventListener('click', () => setMenuOpen(navigation.hidden));
navigation.addEventListener('click', (event) => {
  if (mobileLayout.matches && event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (mobileLayout.matches && !headerInner.contains(event.target)) setMenuOpen(false);
});

const video = document.querySelector('.hero-media video');
const videoButton = document.querySelector('.video-toggle');
const videoIcon = videoButton.querySelector('use');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const useSmallVideo = window.matchMedia('(max-width: 650px)');

function setVideoButton(playing) {
  videoButton.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
  videoIcon.setAttribute('href', playing ? '#icon-pause' : '#icon-play');
}

function playVideo() {
  if (!video.hasAttribute('src')) {
    video.src = useSmallVideo.matches ? video.dataset.srcMobile : video.dataset.src;
  }
  video.muted = true;
  video.play().catch(() => setVideoButton(!video.paused));
}

videoButton.hidden = false;
videoButton.addEventListener('click', () => {
  if (video.paused) playVideo();
  else video.pause();
});
video.addEventListener('playing', () => {
  video.hidden = false;
  setVideoButton(true);
});
video.addEventListener('pause', () => setVideoButton(false));
video.addEventListener('error', () => {
  video.hidden = true;
  videoButton.hidden = true;
});

reducedMotion.addEventListener('change', (event) => {
  if (event.matches) {
    video.pause();
    video.hidden = true;
  }
});

if (!reducedMotion.matches && !navigator.connection?.saveData) {
  const startBackground = () => {
    if (!reducedMotion.matches && !video.hasAttribute('src')) playVideo();
  };
  if (document.readyState === 'complete') startBackground();
  else window.addEventListener('load', startBackground, { once: true });
}

const enquiryForm = document.querySelector('.enquiry-form');
const topic = document.querySelector('#topic');
const name = document.querySelector('#name');
const message = document.querySelector('#enquiry-text');

enquiryForm.hidden = false;
document.querySelectorAll('[data-topic]').forEach((link) => {
  link.addEventListener('click', () => { topic.value = link.dataset.topic; });
});
enquiryForm.addEventListener('submit', () => {
  const memberName = name.value.trim();
  const introduction = memberName ? ' My name is ' + memberName + '.' : '';
  message.value = 'Hi Club19!' + introduction + ' I’d like to ask about ' + topic.value.toLowerCase() + '.';
});
