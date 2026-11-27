const car = document.getElementById('vehicle');
const paints = Array.from(document.querySelectorAll('[data-paint]'));
for (const button of paints) {
  button.addEventListener('click', () => {
    car.src = button.dataset.paint + '.webp';
    car.alt = 'Deepal S07 in ' + button.getAttribute('aria-label');
    for (const paint of paints) paint.setAttribute('aria-pressed', String(paint === button));
  });
}
const dialog = document.querySelector('dialog');
document.getElementById('openqr').addEventListener('click', () => dialog.showModal());
dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
