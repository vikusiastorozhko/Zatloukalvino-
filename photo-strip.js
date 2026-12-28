document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.photo-strip').forEach(strip => {
  const track = strip.querySelector('.photo-strip__track');
  const copies = strip.querySelector('.photo-strip__copies');
  track.querySelectorAll(':scope > img').forEach(image => {
    const copy = image.cloneNode();
    copy.alt = '';
    copies.appendChild(copy);
  });
  const toggle = strip.querySelector('.photo-strip__toggle');
  toggle.addEventListener('click', () => {
    const paused = strip.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Spustit fotografie' : 'Zastavit fotografie';
  });
  });
});
