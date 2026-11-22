const toggle = document.querySelector('[data-lang-toggle]');
const nodes = document.querySelectorAll('[data-zh][data-en]');
let language = 'zh';

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  nodes.forEach((node) => { node.textContent = node.dataset[next]; });
  toggle.textContent = next === 'zh' ? 'EN' : '中';
  toggle.setAttribute('aria-label', next === 'zh' ? 'Switch to English' : '切换到中文');
  document.title = next === 'zh' ? '李珉 | 个人主页' : 'Min Li | Portfolio';
}

toggle.addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
document.querySelector('#year').textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const sections = document.querySelectorAll(
    '.section-heading, .project, .timeline article, .education-grid article'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('motion-pending');
      entry.target.classList.add('motion-enter');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.05 });

  sections.forEach((section) => {
    section.classList.add('motion-pending');
    observer.observe(section);
  });
}
