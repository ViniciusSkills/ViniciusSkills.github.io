const player = document.querySelector('.academy-video');

player.querySelector('button').addEventListener('click', () => {
    const video = document.createElement('iframe');
    video.src = player.dataset.videoUrl;
    video.className = 'h-full w-full';
    video.title = 'Crypto.com Review: Full Beginners Guide';
    video.allowFullscreen = true;
    player.replaceChildren(video);
    video.focus();
});
