// Reveal service cards when they scroll into view. Falls back to showing
// everything immediately when IntersectionObserver or motion is unavailable.
function animateOnVisible() {
  const items = document.querySelectorAll('.animate-on-visible');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.22 }
  );
  items.forEach(el => observer.observe(el));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", animateOnVisible);
} else {
  animateOnVisible();
}

// Contact form: only claim success after the endpoint actually accepts the
// message; on failure keep the typed text and say what happened.
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  var thankMsg = document.getElementById('thankYouMsg');
  if (!form || !thankMsg) return;
  var button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (button) { button.disabled = true; button.textContent = 'Sending…'; }
    try {
      var response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      form.style.display = 'none';
      thankMsg.style.display = 'block';
      setTimeout(function () {
        form.style.display = '';
        thankMsg.style.display = 'none';
      }, 6000);
    } catch (err) {
      thankMsg.style.display = 'block';
      thankMsg.textContent = 'Sorry — your message could not be sent. Please email us directly instead.';
    } finally {
      if (button) { button.disabled = false; button.textContent = 'Send Message'; }
    }
  });
});
