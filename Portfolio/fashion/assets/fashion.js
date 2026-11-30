const video = document.querySelector('.hero__video');
const videoButton = document.querySelector('.video-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let pausedByUser = false;

function updateVideoButton() {
  videoButton.textContent = video.paused ? 'Play video' : 'Pause video';
}

function syncVideo() {
  video.autoplay = !reducedMotion.matches && !pausedByUser;
  if (reducedMotion.matches) {
    video.pause();
    video.hidden = true;
    videoButton.hidden = true;
    return;
  }
  video.hidden = false;
  if (!video.getAttribute('src')) video.src = video.dataset.src;
  videoButton.hidden = video.error !== null;
  if (!pausedByUser) video.play().catch(updateVideoButton);
  updateVideoButton();
}

videoButton.addEventListener('click', () => {
  pausedByUser = !video.paused;
  if (pausedByUser) video.pause();
  else video.play().catch(updateVideoButton);
});
video.addEventListener('play', updateVideoButton);
video.addEventListener('pause', updateVideoButton);
video.addEventListener('error', () => {
  video.hidden = true;
  videoButton.hidden = true;
});
reducedMotion.addEventListener('change', syncVideo);
syncVideo();
