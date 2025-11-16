// Function to request fullscreen
function goFullScreen() {
  const element = document.documentElement; // Target the entire page
  if (element.requestFullscreen) {
    element.requestFullscreen().catch(err => {
      console.error(`Error entering fullscreen: ${err.message}`);
    });
  } else if (element.mozRequestFullScreen) { // Firefox
    element.mozRequestFullScreen();
  } else if (element.webkitRequestFullscreen) { // Chrome, Safari, Opera
    element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) { // IE/Edge
    element.msRequestFullscreen();
  }
}

// Function to hide the mouse cursor
function hideCursor() {
  document.body.style.cursor = 'none';
}

// Trigger fullscreen and hide cursor on page load
window.onload = function() {
  goFullScreen();
  hideCursor();
};

// Optional: Re-hide cursor on mouse move (in case browser shows it)
document.addEventListener('mousemove', hideCursor);

// Optional: Prevent exiting fullscreen with ESC key (works in some browsers)
document.addEventListener('fullscreenchange', function() {
  if (!document.fullscreenElement) {
    goFullScreen(); // Re-enter fullscreen if user tries to exit
  }
});