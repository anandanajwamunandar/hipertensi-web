// small interactivity: theme toggle and dynamic year
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') root.classList.add('dark'), btn.textContent = '☀️', btn.setAttribute('aria-pressed','true');

  btn.addEventListener('click', function(){
    const isDark = root.classList.toggle('dark');
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', String(isDark));
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });
});