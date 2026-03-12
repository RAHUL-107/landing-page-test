// ── 1. MOBILE MENU TOGGLE ──────────────────────────
const menuBtn = document.getElementById('menu-btn');
const nav     = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
});


document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});


// ── 2. FAQ ACCORDION ───────────────────────────────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');

    
    document.querySelectorAll('.faq-question').forEach(b => {
      b.classList.remove('open');
      b.nextElementSibling.classList.remove('open');
    });

  
    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});


// ── 3. FORM VALIDATION ─────────────────────────────
const forms = document.querySelectorAll('.form-card, .booking');

forms.forEach(formSection => {
  const btn = formSection.querySelector('.btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const inputs = formSection.querySelectorAll('input');
    let allFilled = true;

    inputs.forEach(input => {
      if (input.value.trim() === '') {
        input.style.borderColor = '#E8610A';  
        allFilled = false;
      } else {
        input.style.borderColor = '#4CAF50';  
      }
    });

    if (allFilled) {
      alert('✅ Thank you! We will contact you shortly.');
      inputs.forEach(input => {
        input.value = '';
        input.style.borderColor = '#E0D5CC';  
      });
    } else {
      alert('⚠️ Please fill in all fields.');
    }
  });
});


// ── 4. SCROLL REVEAL ANIMATION ─────────────────────

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

// Apply to these elements
document.querySelectorAll(
  '.card, .patient-card, .safety-card, .state, .review-card, .offer-card, .faq-item'
).forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});


// ── 5. STICKY NAV SHADOW ON SCROLL ─────────────────
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.10)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
  }
});


// ── 6. CAPTCHA REFRESH ON CLICK ────────────────────
document.querySelectorAll('.captcha-code').forEach(box => {
  box.style.cursor = 'pointer';
  box.title = 'Click to refresh captcha';

  box.addEventListener('click', () => {
    const newCode = Math.floor(1000 + Math.random() * 9000);
    box.textContent = newCode;
  });
});


// ── 7. WHY CHOOSE — ACCORDION ──────────────────────
document.querySelectorAll('.why ul li').forEach(item => {
  item.addEventListener('click', () => {
  
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.why ul li').forEach(i => {
      i.classList.remove('active');
      i.style.color = '#2C1A0E';
    });

    if (!isActive) {
      item.classList.add('active');
      item.style.color = '#E8610A';
    }
  });
});