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
    const inputs = formSection.querySelectorAll('input[type="text"], input[type="tel"]');
    const checkbox = formSection.querySelector('input[type="checkbox"]');
    const captchaInput = formSection.querySelector('input[placeholder="Captcha"]');
    const captchaCode  = formSection.querySelector('.captcha-code');
    let allValid = true;

    inputs.forEach(input => {
      const value = input.value.trim();
      const type  = input.type;
      const name  = (input.name || input.placeholder || '').toLowerCase();
      let isValid = true;

      if (value === '') {
        isValid = false;

      } else if (
        type === 'tel' ||
        name.includes('phone') ||
        name.includes('mobile') ||
        name.includes('number')
      ) {
        isValid = /^\d+$/.test(value);

      } else if (name.includes('name')) {
        isValid = /^[a-zA-Z\s]+$/.test(value);

      } else if (type === 'email' || name.includes('email')) {
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      } else if (name.includes('captcha')) {
        isValid = value === captchaCode.textContent.trim();
      }

      input.style.borderColor = isValid ? '#4CAF50' : '#E8610A';
      if (!isValid) allValid = false;
    });

    // ── Checkbox validation ──
    if (checkbox && !checkbox.checked) {
      checkbox.style.outline = '2px solid #E8610A';
      allValid = false;
    } else if (checkbox) {
      checkbox.style.outline = 'none';
    }

    if (allValid) {
      alert('✅ Thank you! We will contact you shortly.');
      inputs.forEach(input => {
        input.value = '';
        input.style.borderColor = '#E0D5CC';
      });
      if (checkbox) { checkbox.checked = false; checkbox.style.outline = 'none'; }
      if (captchaCode) captchaCode.textContent = Math.floor(1000 + Math.random() * 9000);
    } else {
      alert('⚠️ Please check your inputs. Enter the exact captcha code shown.');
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