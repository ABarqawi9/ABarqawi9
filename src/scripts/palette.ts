import { copyEmail, toggleTheme } from './actions';

export function setupPalette(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-palette]');
  const input = dialog?.querySelector<HTMLInputElement>('[data-palette-input]');
  const empty = dialog?.querySelector<HTMLElement>('[data-palette-empty]');
  if (!dialog || !input || !empty) return;
  const options = [...dialog.querySelectorAll<HTMLElement>('[role=option]')];
  let active = 0;

  const visible = () => options.filter((o) => !o.hidden);

  function highlight(index: number): void {
    const list = visible();
    active = list.length ? (index + list.length) % list.length : 0;
    options.forEach((o) => o.setAttribute('aria-selected', String(o === list[active])));
    const chosen = list[active];
    if (chosen) {
      input?.setAttribute('aria-activedescendant', chosen.id);
      chosen.scrollIntoView({ block: 'nearest' });
    } else input?.removeAttribute('aria-activedescendant');
  }

  function filter(): void {
    const words = (input?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    options.forEach((o) => (o.hidden = !words.every((w) => (o.textContent ?? '').toLowerCase().includes(w))));
    if (empty) empty.hidden = visible().length > 0;
    highlight(0);
  }

  function open(): void {
    if (!dialog || !input || dialog.open) return;
    input.value = '';
    filter();
    dialog.showModal();
    // On touch screens, wait for a tap so the keyboard does not cover the menu.
    if (matchMedia('(hover: hover)').matches) input.focus();
    else dialog.querySelector<HTMLElement>('[data-palette-close]')?.focus();
  }

  function run(option: HTMLElement | undefined): void {
    if (!option) return;
    dialog?.close();
    const { href, action, download } = option.dataset;
    if (action === 'copy') void copyEmail();
    else if (action === 'theme') toggleTheme();
    else if (href) {
      const link = document.createElement('a');
      link.href = href;
      if (download !== undefined) link.download = '';
      document.body.append(link);
      link.click();
      link.remove();
    }
  }

  document.querySelectorAll('[data-open-palette]').forEach((el) => {
    el.setAttribute('role', 'button');
    el.addEventListener('click', (event) => {
      event.preventDefault();
      open();
    });
    el.addEventListener('keydown', (event) => {
      if ((event as KeyboardEvent).key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
  if (/Mac|iPhone|iPad/.test(navigator.userAgent)) document.querySelectorAll('[data-shortcut]').forEach((k) => (k.textContent = '⌘K'));
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }
  });
  dialog.querySelector('[data-palette-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      highlight(active + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(visible()[active]);
    }
  });
  options.forEach((o) => {
    o.addEventListener('click', () => run(o));
    o.addEventListener('pointermove', () => {
      if (o.getAttribute('aria-selected') !== 'true') highlight(visible().indexOf(o));
    });
  });
}
