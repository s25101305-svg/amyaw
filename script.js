const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// Mobile menu
const nav = $('nav'), menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); };

// Fade in while scrolling
const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
}), { threshold: 0.1 });
$$('.reveal').forEach(el => reveal.observe(el));

// Progress bar, back-to-top and active menu link
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${scrollY / max})`;
  $('#top').classList.toggle('show', scrollY > 600);
  let current = '';
  $$('section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) current = s.id; });
  $$('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}, { passive: true });
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

// Filter: places, foods, souvenirs
$$('.filters button').forEach(btn => btn.onclick = () => {
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', b === btn));
  $$('.card').forEach(c => c.hidden = btn.dataset.f !== 'all' && c.dataset.type !== btn.dataset.f);
});

// Click a picture to enlarge it
const box = $('#box');
$$('.photo').forEach(p => p.onclick = () => {
  const img = p.querySelector('img');
  box.querySelector('img').src = img.src;
  box.querySelector('img').alt = img.alt;
  box.showModal();
});
box.onclick = e => { if (e.target === box || e.target.tagName === 'BUTTON') box.close(); };
