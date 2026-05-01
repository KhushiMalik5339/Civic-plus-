/* global scripts.js — Student Political Blog */

/* ============================================================
   1. NAVIGATION — Mobile hamburger
   ============================================================ */
(function () {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
})();

/* ============================================================
   2. ACTIVE NAV LINK (based on current page)
   ============================================================ */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ============================================================
   3. BLOG ARTICLE FILTER
   ============================================================ */
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const articleCards = document.querySelectorAll('.article-card[data-category]');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      articleCards.forEach(card => {
        const cardCat = card.dataset.category;
        const show = cat === 'all' || cardCat === cat;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'fadeIn 0.4s ease';
        }
      });
    });
  });
})();

/* ============================================================
   4. READ MORE TOGGLE
   ============================================================ */
(function () {
  document.querySelectorAll('.read-more-btn').forEach(btn => {
    const excerpt = btn.closest('.article-card')?.querySelector('.card-excerpt');
    if (!excerpt) return;
    excerpt.classList.add('collapsed');
    btn.innerHTML = 'Read More &#x2192;';
    let expanded = false;
    btn.addEventListener('click', () => {
      expanded = !expanded;
      excerpt.classList.toggle('collapsed', !expanded);
      btn.innerHTML = expanded ? 'Read Less &#x2191;' : 'Read More &#x2192;';
    });
  });
})();

/* ============================================================
   5. ACCORDION (Constitution Page)
   ============================================================ */
(function () {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const isOpen = header.classList.contains('active');
      // Close all
      document.querySelectorAll('.accordion-header').forEach(h => {
        h.classList.remove('active');
        h.nextElementSibling.classList.remove('open');
      });
      // Open clicked (if it was closed)
      if (!isOpen) {
        header.classList.add('active');
        body.classList.add('open');
      }
    });
  });
})();

/* ============================================================
   6. POLL VOTING (Debate Page)
   ============================================================ */
(function () {
  const polls = document.querySelectorAll('.poll-box');
  polls.forEach(poll => {
    const votes = [];
    const options = poll.querySelectorAll('.poll-option');
    const totalEl = poll.querySelector('.poll-total');

    // Init vote counts from data attributes
    options.forEach((opt, i) => {
      votes.push(parseInt(opt.dataset.votes || 50, 10));
    });

    function updateBars() {
      const total = votes.reduce((a, b) => a + b, 0);
      options.forEach((opt, i) => {
        const pct = total ? Math.round((votes[i] / total) * 100) : 0;
        const bar = opt.querySelector('.poll-bar');
        const pctEl = opt.querySelector('.poll-pct');
        if (bar) bar.style.width = pct + '%';
        if (pctEl) pctEl.textContent = pct + '%';
      });
      if (totalEl) totalEl.textContent = total.toLocaleString() + ' votes cast';
    }

    updateBars(); // show initial bars

    options.forEach((opt, i) => {
      const voteBtn = opt.querySelector('.poll-vote-btn');
      if (!voteBtn) return;
      voteBtn.addEventListener('click', () => {
        if (poll.dataset.voted) return; // once per session
        votes[i] += 1;
        poll.dataset.voted = '1';
        updateBars();
        voteBtn.classList.add('voted');
        // Show result bars (if hidden)
        poll.querySelectorAll('.poll-bar-bg').forEach(b => b.style.display = 'block');
      });
    });

    // Show bars on load
    setTimeout(updateBars, 150);
  });
})();

/* ============================================================
   7. CONTACT FORM VALIDATION
   ============================================================ */
(function () {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  function showError(inputId, msg) {
    const input = form.querySelector(`#${inputId}`);
    const err   = form.querySelector(`#${inputId}-error`);
    if (input) input.classList.add('error');
    if (err) { err.textContent = msg; err.classList.add('visible'); }
  }

  function clearErrors() {
    form.querySelectorAll('.form-input, .form-textarea').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.form-error').forEach(el => el.classList.remove('visible'));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();
    let valid = true;

    const name  = form.querySelector('#name');
    const email = form.querySelector('#email');
    const msg   = form.querySelector('#message');

    if (!name || !name.value.trim()) { showError('name', 'Name is required.'); valid = false; }
    if (!email || !email.value.trim()) { showError('email', 'Email is required.'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { showError('email', 'Enter a valid email address.'); valid = false; }
    if (!msg || !msg.value.trim()) { showError('message', 'Message cannot be empty.'); valid = false; }

    if (valid) {
      const banner = document.querySelector('.success-banner');
      if (banner) banner.classList.add('visible');
      form.reset();
      setTimeout(() => banner && banner.classList.remove('visible'), 6000);
    }
  });
})();

/* ============================================================
   8. SMOOTH SCROLL  for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   9. SCROLL-REVEAL — subtle entrance animation
   ============================================================ */
(function () {
  if (!('IntersectionObserver' in window)) return;
  const revealEls = document.querySelectorAll('.article-card, .policy-card, .team-card, .duty-card, .comment-card');
  if (!revealEls.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeSlideUp 0.5s ease forwards';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => {
    el.style.opacity = '0';
    obs.observe(el);
  });
})();
