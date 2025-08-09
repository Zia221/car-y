var audio = document.createElement('audio');
audio.setAttribute("src","sound.mp3") ;
audio.loop=true;
audio.play();
    const gameContainer = document.querySelector('.game-container') || document.body;
    gameContainer.addEventListener('click', function() {
        if (!isAudioPlaying) {
            toggleAudio();
        }
    });
    