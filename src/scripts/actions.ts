import { profile } from '../data/profile';

let timer: ReturnType<typeof setTimeout> | undefined;

export function toast(message: string): void {
  const el = document.querySelector<HTMLElement>('[data-toast]');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => {
    el.classList.remove('show');
    el.textContent = '';
  }, 2600);
}

export async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast('Email address copied');
  } catch {
    toast(`Copying was blocked. The address is ${profile.email}`);
  }
}

export function toggleTheme(): void {
  const root = document.documentElement;
  const dark = root.dataset['theme'] ? root.dataset['theme'] === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const next = dark ? 'light' : 'dark';
  root.dataset['theme'] = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked. The theme still changes for this page.
  }
  toast(`${next === 'dark' ? 'Dark' : 'Light'} theme on`);
}
