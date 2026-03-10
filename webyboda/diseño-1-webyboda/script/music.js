const audio = document.getElementById("miAudio");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");


const isMobile = /Mobi|Android/i.test(navigator.userAgent);


window.addEventListener('DOMContentLoaded', () => {
  
  if (isMobile) {
    playIcon.style.display = "block";
    pauseIcon.style.display = "none";
  } else {
    
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          
          playIcon.style.display = "none";
          pauseIcon.style.display = "block";
        })
        .catch(() => {
          
          playIcon.style.display = "block";
          pauseIcon.style.display = "none";
        });
    }
  }
});


document.getElementById("audio-button").addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playIcon.style.display = "none";
    pauseIcon.style.display = "block";
  } else {
    audio.pause();
    playIcon.style.display = "block";
    pauseIcon.style.display = "none";
  }
});