import type { Formation, FormationName } from '../lib/formations';

type Shapes = Partial<Record<FormationName, Formation>>;

const REACH = 70; // How far, in pixels, the pointer's magnifying effect extends.

export function setupField(field: HTMLElement): void {
  const area = field.querySelector<HTMLElement>('.field-area');
  const notes = field.querySelector<HTMLElement>('.field-notes');
  const tip = field.querySelector<HTMLElement>('[data-tip]');
  const dots = [...field.querySelectorAll<HTMLElement>('i')];
  if (!area || !notes || !tip) return;

  const source = document.getElementById('shapes');
  const shapes: Shapes = source?.textContent ? (JSON.parse(source.textContent) as Shapes) : {};
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const current = dots.map((d) => ({ x: Number(d.style.getPropertyValue('--x')), y: Number(d.style.getPropertyValue('--y')), s: Number(d.style.getPropertyValue('--s')) }));
  let labels: (string | undefined)[] = [];
  let noteTimer: ReturnType<typeof setTimeout> | undefined;
  let moveTimer: ReturnType<typeof setTimeout> | undefined;

  function drawNotes(shape: Formation): void {
    notes?.replaceChildren(
      ...shape.rules.map((y) => {
        const el = document.createElement('span');
        el.className = 'rule';
        el.style.setProperty('--y', String(y));
        return el;
      }),
      ...shape.marks.map((m) => {
        const el = document.createElement('span');
        el.className = ['note', m.kind, m.align, m.tone].filter(Boolean).join(' ');
        el.style.setProperty('--x', String(m.x));
        el.style.setProperty('--y', String(m.y));
        el.textContent = m.text;
        return el;
      }),
    );
  }

  function draw(name: FormationName): void {
    const shape = shapes[name];
    if (!shape) return;
    clearLens();
    field.dataset['shape'] = name;
    field.classList.add('moving');
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => field.classList.remove('moving'), 1200);
    labels = shape.dots.map((d) => d.label);
    // Send each dot to the nearest-in-order place, left to right, so paths cross less.
    const order = current.map((c, i) => ({ i, k: c.x * 3 + c.y })).sort((a, b) => a.k - b.k);
    const target = shape.dots.map((d, i) => ({ d, i, k: d.x * 3 + d.y })).sort((a, b) => a.k - b.k);
    const nextLabels: (string | undefined)[] = [];
    order.forEach(({ i }, rank) => {
      const dot = dots[i];
      const to = target[rank]?.d;
      if (!dot || !to) return;
      dot.className = to.tone;
      dot.style.setProperty('--x', String(to.x));
      dot.style.setProperty('--y', String(to.y));
      dot.style.setProperty('--s', String(to.scale));
      dot.style.setProperty('--wait', `${Math.round(rank * 1.4)}ms`);
      current[i] = { x: to.x, y: to.y, s: to.scale };
      nextLabels[i] = to.label;
    });
    labels = nextLabels;
    notes?.classList.add('away');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => {
      drawNotes(shape);
      notes?.classList.remove('away');
    }, still.matches ? 0 : 520);
  }

  // Magnify dots near the pointer and name the closest one.
  let frame = 0;
  let touched: HTMLElement[] = [];
  function clearLens(): void {
    cancelAnimationFrame(frame);
    touched.forEach((d) => d.style.removeProperty('--lens'));
    touched = [];
    tip?.classList.remove('show');
  }
  function lens(event: PointerEvent): void {
    const box = area?.getBoundingClientRect();
    if (!box) return;
    const px = event.clientX - box.left;
    const py = event.clientY - box.top;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      let nearest = -1;
      let best = 26;
      const now: HTMLElement[] = [];
      current.forEach((c, i) => {
        const dot = dots[i];
        if (!dot || c.s === 0) return;
        const distance = Math.hypot((c.x / 100) * box.width - px, (c.y / 100) * box.height - py);
        if (distance < REACH) {
          dot.style.setProperty('--lens', (1 + 0.75 * (1 - distance / REACH) ** 2).toFixed(2));
          now.push(dot);
        }
        if (distance < best) {
          best = distance;
          nearest = i;
        }
      });
      touched.filter((d) => !now.includes(d)).forEach((d) => d.style.removeProperty('--lens'));
      touched = now;
      const text = nearest >= 0 ? labels[nearest] : undefined;
      const at = current[nearest];
      if (!tip || !text || !at) {
        tip?.classList.remove('show');
        return;
      }
      tip.textContent = text;
      const x = Math.min(Math.max((at.x / 100) * box.width - tip.offsetWidth / 2, 0), box.width - tip.offsetWidth);
      const above = (at.y / 100) * box.height - tip.offsetHeight - 16;
      tip.style.translate = `${x}px ${above < 0 ? above + tip.offsetHeight + 34 : above}px`;
      tip.classList.add('show');
    });
  }
  area.addEventListener('pointermove', lens);
  area.addEventListener('pointerdown', lens);
  area.addEventListener('pointerleave', clearLens);
  area.addEventListener('pointercancel', clearLens);

  const shape = shapes[field.dataset['shape'] as FormationName];
  if (shape) labels = shape.dots.map((d) => d.label);

  const explorer = field.closest<HTMLElement>('[data-explorer]');
  if (!explorer) return;
  const tabs = [...explorer.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  function choose(tab: HTMLButtonElement): void {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !on;
    });
    draw(tab.dataset['shape'] as FormationName);
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(tab));
    tab.addEventListener('keydown', (event) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      const next = to === undefined ? undefined : tabs[(to + tabs.length) % tabs.length];
      if (!next) return;
      event.preventDefault();
      next.focus();
      choose(next);
    });
  });

  // For the curious: type "ab" on the homepage and the dots spell the monogram.
  let typed = '';
  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || (event.target instanceof HTMLElement && event.target.closest('input, dialog'))) return;
    typed = (typed + event.key.toLowerCase()).slice(-2);
    if (typed === 'ab') draw('initials');
  });
}
