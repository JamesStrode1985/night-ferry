const shots = [...document.querySelectorAll('.shot')];
const gallery = document.querySelector('dialog');
let active = 0;
function showPhoto(index) {
  active = (index + shots.length) % shots.length;
  const link = shots[active];
  const image = gallery.querySelector('img');
  image.src = link.href;
  image.alt = link.querySelector('img').alt;
  gallery.querySelector('span').textContent = link.closest('article').querySelector('h3').textContent;
}
if (typeof gallery.showModal === 'function') {
  shots.forEach((shot, i) => {
    shot.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(i);
      gallery.showModal();
    });
  });
  const [back, forward] = gallery.querySelectorAll('.gallery button');
  back.addEventListener('click', () => showPhoto(active - 1));
  forward.addEventListener('click', () => showPhoto(active + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(active - 1);
    if (event.key === 'ArrowRight') showPhoto(active + 1);
  });
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });
}
function openSection(hash) {
  if (hash === '#verify' || hash === '#update') document.getElementById(hash.slice(1)).open = true;
}
document.querySelectorAll('a[href="#verify"], a[href="#update"]').forEach(link => {
  link.addEventListener('click', () => openSection(link.hash));
});
window.addEventListener('hashchange', () => openSection(location.hash));
openSection(location.hash);
