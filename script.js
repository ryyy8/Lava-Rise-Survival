// Smooth scroll for navbar links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // Only apply to internal links
    if (href && href.startsWith('#')) {
      e.preventDefault();

      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

const gif = document.getElementById("previewGif");

let isPlaying = true;

gif.addEventListener("click", () => {
  if (isPlaying) {
    gif.src = "./images/Preview-still.png";
  } else {
    gif.src = "./images/Game Preview.gif";
  }

  isPlaying = !isPlaying;
});

  // fallback if image missing
  gif.onerror = () => {
    gif.src = "./images/lava-preview.gif";
  };
