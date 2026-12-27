/** Moves the dot and fills the line to match how far down the list the reader is. */
export function setupTimeline(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('.timeline-track');
  const fill = root.querySelector<HTMLElement>('[data-fill]');
  const ball = root.querySelector<HTMLElement>('[data-ball]');
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-node]')];
  if (!track || !fill || !ball || nodes.length === 0) return;

  let stops: number[] = [];
  let length = 0;
  let frame = 0;

  function update(): void {
    frame = 0;
    if (!track || !fill || !ball) return;
    // The dot sits 60% of the way down the window, where people tend to read.
    const reading = innerHeight * 0.6 - track.getBoundingClientRect().top;
    const reach = Math.min(Math.max(reading, 0), length);
    ball.style.transform = `translateY(${reach}px)`;
    fill.style.transform = `scaleY(${length ? reach / length : 0})`;
    nodes.forEach((node, i) => node.closest('li')?.classList.toggle('reached', reading >= (stops[i] ?? 0)));
  }

  function measure(): void {
    if (!track) return;
    const top = root.getBoundingClientRect().top;
    const centres = nodes.map((n) => { const b = n.getBoundingClientRect(); return b.top + b.height / 2 - top; });
    const first = centres[0] ?? 0;
    stops = centres.map((c) => c - first);
    length = stops.at(-1) ?? 0;
    track.style.top = `${first}px`;
    track.style.height = `${length}px`;
    update();
  }

  addEventListener('scroll', () => { frame ||= requestAnimationFrame(update); }, { passive: true });
  new ResizeObserver(measure).observe(root);
}
