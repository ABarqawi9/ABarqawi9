import { setupField } from './field';
import { setupTimeline } from './timeline';
import { setupPalette } from './palette';
import { copyEmail, toggleTheme } from './actions';

document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', toggleTheme));
document.querySelectorAll('[data-copy-email]').forEach((b) => b.addEventListener('click', () => void copyEmail()));
setupPalette();
document.querySelectorAll<HTMLElement>('[data-field]').forEach(setupField);
document.querySelectorAll<HTMLElement>('[data-timeline]').forEach(setupTimeline);
