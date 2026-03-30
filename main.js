document.addEventListener('DOMContentLoaded', function() {
  const body = document.body;
  const overlay = document.getElementById('prompt');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');

  // Start paused
  // body.classList.add('container'); // commented to prevent lag

  if (yesBtn) {
    yesBtn.onclick = function() {
      overlay.style.display = 'none';
      body.classList.remove('container');
    };
  }

  if (noBtn) {
    noBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };
    noBtn.ontouchstart = function(e) {
      e.preventDefault();
      return false;
    };
  }
});
