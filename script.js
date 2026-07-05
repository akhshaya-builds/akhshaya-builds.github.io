// =========================================================
// DARK / LIGHT MODE TOGGLE
// =========================================================
// How this works, in plain terms:
// 1. We check if the browser has a saved preference from last visit
//    (using localStorage — a tiny storage box the browser keeps per-site).
// 2. We apply that preference by setting a "data-theme" attribute
//    on the <html> tag. Our CSS file already has rules for
//    [data-theme="dark"] that swap all the color variables.
// 3. When the button is clicked, we flip the current theme,
//    save the new choice, and update the button icon.

const root = document.documentElement; // this refers to the <html> tag
const toggleBtn = document.getElementById('theme-toggle');
const toggleIcon = toggleBtn.querySelector('.toggle-icon');

// Step 1: figure out the starting theme
// Priority: saved preference > user's OS setting > default (light)
function getInitialTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) return saved;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

// Step 2: apply a theme (updates the page + button icon)
function applyTheme(theme) {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    toggleIcon.textContent = '☀️'; // show sun icon, meaning "switch to light"
  } else {
    root.removeAttribute('data-theme'); // no attribute = light mode (our default in CSS)
    toggleIcon.textContent = '🌙'; // show moon icon, meaning "switch to dark"
  }
}

// Run once on page load
applyTheme(getInitialTheme());

// Step 3: handle clicks
toggleBtn.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';

  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme); // remember choice for next visit
});

// =========================================================
// FOOTER YEAR
// Small nice-to-have: keeps the copyright year always current.
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();
