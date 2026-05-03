// ============================
//  REWEAR — script.js
// ============================

/* ── Scroll Reveal ── */
const revealEls = document.querySelectorAll(
  '.about-text, .about-imgs, .gallery-header, .g-card, .feat, .survey-content'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger siblings
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 90);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── Navbar Scroll Effect ── */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.boxShadow = '0 4px 24px rgba(26,26,26,0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

/* ── Smooth Active Nav Link ── */
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── Gallery Card Parallax Tilt ── */
document.querySelectorAll('.g-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});

/* ── Survey Button Pulse ── */
const surveyBtn = document.querySelector('.btn-survey');
if (surveyBtn) {
  let pulsing = false;
  const surveyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !pulsing) {
        pulsing = true;
        surveyBtn.style.animation = 'pulse 2s ease 0.6s 3';
      }
    });
  }, { threshold: 0.5 });
  surveyObserver.observe(surveyBtn);
}

// inject pulse keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0%   { transform: scale(1);    box-shadow: 0 8px 32px rgba(184,154,94,0.35); }
    50%  { transform: scale(1.04); box-shadow: 0 14px 48px rgba(184,154,94,0.55); }
    100% { transform: scale(1);    box-shadow: 0 8px 32px rgba(184,154,94,0.35); }
  }
`;
document.head.appendChild(style);

/* ── Newsletter ── */
const newsletterBtn = document.querySelector('.newsletter-form button');
const newsletterInput = document.querySelector('.newsletter-form input');
if (newsletterBtn && newsletterInput) {
  newsletterBtn.addEventListener('click', () => {
    const val = newsletterInput.value.trim();
    if (val && val.includes('@')) {
      newsletterBtn.textContent = '✓';
      newsletterBtn.style.background = 'var(--sage)';
      newsletterInput.value = '';
      newsletterInput.placeholder = 'You\'re in! 🎉';
      setTimeout(() => {
        newsletterBtn.textContent = '→';
        newsletterBtn.style.background = '';
        newsletterInput.placeholder = 'your@email.com';
      }, 3500);
    } else {
      newsletterInput.style.borderColor = 'rgba(255,80,80,0.6)';
      newsletterInput.placeholder = 'Enter a valid email';
      setTimeout(() => {
        newsletterInput.style.borderColor = '';
        newsletterInput.placeholder = 'your@email.com';
      }, 2000);
    }
  });
}

console.log('%cReWear 🌿', 'color:#b89a5e;font-size:1.4rem;font-family:serif;');
console.log('%cConscious fashion. Beautifully built.', 'color:#7d9b76;font-size:0.9rem;');