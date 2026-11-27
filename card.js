const car = document.getElementById('vehicle');
const paints = Array.from(document.querySelectorAll('[data-paint]'));
const layers = new Map([[paints[0], car]]);
let selectedPaint = paints[0];

async function selectPaint(button) {
  selectedPaint = button;
  let layer = layers.get(button);
  if (!layer) {
    layer = new Image(car.width, car.height);
    layer.className = 'paint-layer';
    layer.alt = '';
    layer.setAttribute('aria-hidden', 'true');
    layer.src = button.dataset.paint + '.webp';
    car.after(layer);
    layers.set(button, layer);
  }

  try {
    await layer.decode();
  } catch {
    return;
  }
  if (selectedPaint !== button) return;
  for (const [paint, image] of layers) {
    image.classList.toggle('paint-visible', paint === button);
  }
  car.alt = 'Deepal S07 in ' + button.getAttribute('aria-label');
  for (const paint of paints) {
    paint.setAttribute('aria-pressed', String(paint === button));
  }
}

car.classList.add('paint-layer', 'paint-visible');
for (const button of paints) {
  button.addEventListener('click', () => selectPaint(button));
}
const dialog = document.querySelector('dialog');
document.getElementById('openqr').addEventListener('click', () => dialog.showModal());
dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
