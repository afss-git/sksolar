document.addEventListener('DOMContentLoaded', () => {

  // 1. Navbar Scroll Behavior
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // 2. Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navDrawer = document.querySelector('.nav-drawer');
  const overlay = document.querySelector('.overlay');
  const closeBtn = document.querySelector('.close-btn');

  function toggleMenu() {
    navDrawer.classList.toggle('open');
    overlay.classList.toggle('visible');
  }

  if (hamburger) hamburger.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
  if (overlay) overlay.addEventListener('click', toggleMenu);

  // 3. Scroll Reveal Animation
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // 4. Product Category Filter (if on products page or featured section)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-item');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        
        // Update active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter cards
        productCards.forEach(card => {
          if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => { card.style.opacity = '1'; }, 50);
          } else {
            card.style.opacity = '0';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  }

  // 5. Savings Calculator (if on home page)
  const calcInputs = document.querySelectorAll('.calc-input');
  if (calcInputs.length > 0) {
    function calculateSavings() {
      const fuel = parseFloat(document.getElementById('fuel-spend').value) || 0;
      const phcn = parseFloat(document.getElementById('phcn-spend').value) || 0;
      const monthly = fuel + phcn;
      const annual = monthly * 12;
      const systemCost = 780000; // default mid-tier package cost for demo purposes
      
      const payback = annual > 0 ? (systemCost / annual).toFixed(1) : '—';
      const tenYearSavingsValue = (annual * 10 - systemCost);
      const tenYearSavings = tenYearSavingsValue > 0 ? 
        tenYearSavingsValue.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }) :
        '₦0';

      document.getElementById('monthly-spend').textContent = '₦' + monthly.toLocaleString();
      document.getElementById('annual-spend').textContent = '₦' + annual.toLocaleString();
      document.getElementById('payback-period').textContent = payback !== '—' ? payback + ' years' : '—';
      document.getElementById('ten-year-savings').textContent = tenYearSavings;
    }
    
    // Attach listener to all inputs
    calcInputs.forEach(el => el.addEventListener('input', calculateSavings));
    // Initial call
    calculateSavings();
  }

  // 6. WhatsApp Quote Form Builder (if on contact page)
  const quoteFormBtn = document.getElementById('quote-form-btn');
  if (quoteFormBtn) {
    quoteFormBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const location = document.getElementById('location').value;
      
      const propEl = document.getElementById('property-type');
      const propertyType = propEl ? propEl.value : '';
      
      const budgetEl = document.getElementById('budget');
      const budget = budgetEl ? budgetEl.value : '';
      
      const notesEl = document.getElementById('notes');
      const notes = notesEl ? notesEl.value : '';

      const appliances = [...document.querySelectorAll('input[name="appliances"]:checked')]
        .map(c => c.value).join(', ');

      if (!name || !phone) {
        alert("Please provide at least your name and phone number so we can reach you.");
        return;
      }

      const message = `Hello SK Solar! I'd like to request a solar quote:\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n📍 Location: ${location}\n🏠 Property: ${propertyType}\n⚡ Appliances: ${appliances || 'Not specified'}\n💰 Budget: ${budget}\n📝 Notes: ${notes || 'None'}`;

      window.open('https://wa.me/2348155114430?text=' + encodeURIComponent(message), '_blank');
    });
  }

  // 7. FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  if (faqQuestions.length > 0) {
    faqQuestions.forEach(q => {
      q.addEventListener('click', () => {
        const item = q.parentElement;
        const isOpen = item.classList.contains('open');
        
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  // Auto-count numbers animation (for stats)
  const stats = document.querySelectorAll('.stat-number');
  if (stats.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'));
          const duration = 2000;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          
          const counter = setInterval(() => {
            current += step;
            if (current >= target) {
              el.innerText = target + (el.getAttribute('data-suffix') || '');
              clearInterval(counter);
            } else {
              el.innerText = current + (el.getAttribute('data-suffix') || '');
            }
          }, 16);
          
          statsObserver.unobserve(el);
        }
      });
    });

    stats.forEach(stat => statsObserver.observe(stat));
  }
});

// Helper for product page WhatsApp buttons
window.openProductWhatsApp = function(productName) {
  const msg = `Hello SK Solar! I'm interested in the *${productName}*. Can you provide more details and pricing?`;
  window.open('https://wa.me/2348155114430?text=' + encodeURIComponent(msg), '_blank');
};
