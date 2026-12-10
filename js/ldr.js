// 1. Target the video element
const video = document.querySelector('video');

// 2. Function to restart and play the video from the start
function restartVideo() {
  video.currentTime = 0; // Rewinds to 0 seconds
  video.play();           // Starts playback
}