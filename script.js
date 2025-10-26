// Theme toggle
const root = document.documentElement;
const btn = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) root.setAttribute('data-theme', saved);
btn?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Load projects from JSON
fetch('projects.json')
  .then(r => r.json())
  .then(items => {
    const grid = document.getElementById('projectGrid');
    items.forEach(p => {
      const el = document.createElement('article');
      el.className = 'card';
      el.innerHTML = `
        <div class="thumb" aria-hidden="true"></div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="links">
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">演示</a>` : ''}
          ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">源码</a>` : ''}
        </div>
      `;
      grid.appendChild(el);
    });
  })
  .catch(() => {/* no-op if file missing */});
