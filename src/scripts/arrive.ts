// The arrival slider: changes the sky and the lights around the floor plans.
const panel = document.querySelector<HTMLElement>('[data-arrive]')!;
const slider = panel.querySelector('input')!;
const clock = panel.querySelector('[data-clock]')!;
const note = panel.querySelector<HTMLElement>('[data-note]')!;
const rooms = document.querySelector<HTMLElement>('[data-rooms]')!;

type Rgb = [number, number, number];
const night: Rgb = [35, 25, 66];
const day: Rgb = [164, 192, 250];
const sky: [hour: number, color: Rgb][] = [
  [0, night],
  [5.5, night],
  [7, [240, 164, 150]],
  [9, day],
  [16.5, day],
  [18.5, [236, 138, 122]],
  [20.5, night],
  [24, night],
];

function skyAt(hour: number) {
  const next = Math.max(
    1,
    sky.findIndex(([h]) => h >= hour),
  );
  const [h0, from] = sky[next - 1];
  const [h1, to] = sky[next];
  const mix = (hour - h0) / (h1 - h0);
  return from.map((c, i) => Math.round(c + (to[i] - c) * mix)).join(' ');
}

function update() {
  const minutes = Number(slider.value);
  const hour = minutes / 60;
  const time = [Math.floor(hour), minutes % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  const part = hour < 6 ? 'night' : hour < 15 ? 'early' : 'ready';
  clock.textContent = time;
  slider.setAttribute('aria-valuetext', time);
  if (note.textContent !== note.dataset[part])
    note.textContent = note.dataset[part]!;
  rooms.style.setProperty('--sky', `rgb(${skyAt(hour)})`);
  rooms.classList.toggle('daylight', hour >= 7.5 && hour < 18);
}

slider.addEventListener('input', update);
panel.hidden = false;
update();
