document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('.header');
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');

  // Custom Cursor - Light Effect with Trail
  const cursor = document.createElement('div');
  const cursorDot = document.createElement('div');
  
  cursor.className = 'cursor';
  cursorDot.className = 'cursor-dot';
  
  document.body.appendChild(cursor);
  document.body.appendChild(cursorDot);

  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;

  // Light trail particles - Bold
  const trailParticles = [];
  const trailLength = 12;
  
  for (let i = 0; i < trailLength; i++) {
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    const scale = 1 - (i / trailLength) * 0.85;
    const opacity = 1 - (i / trailLength) * 0.7;
    particle.style.opacity = opacity;
    particle.style.transform = `translate(-50%, -50%) scale(${scale})`;
    particle.style.width = `${14 - i * 0.8}px`;
    particle.style.height = `${14 - i * 0.8}px`;
    document.body.appendChild(particle);
    trailParticles.push({
      el: particle,
      x: 0,
      y: 0
    });
  }

  document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    document.body.style.setProperty('--mouse-x', cursorX + 'px');
    document.body.style.setProperty('--mouse-y', cursorY + 'px');
  });

  function animateCursor() {
    // Main cursor follows fast
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    // Dot follows with slight delay
    dotX += (cursorX - dotX) * 0.3;
    dotY += (cursorY - dotY) * 0.3;
    cursorDot.style.left = dotX + 'px';
    cursorDot.style.top = dotY + 'px';
    
    // Trail particles follow with increasing delay
    let prevX = cursorX;
    let prevY = cursorY;
    trailParticles.forEach((particle, index) => {
      const speed = 0.15 + (index * 0.03);
      particle.x += (prevX - particle.x) * speed;
      particle.y += (prevY - particle.y) * speed;
      particle.el.style.left = particle.x + 'px';
      particle.el.style.top = particle.y + 'px';
      prevX = particle.x;
      prevY = particle.y;
    });
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor hover effects
  const hoverElements = document.querySelectorAll('a, button, .btn, .service-card, .pricing-card, .team-card, .testimonial-card, .value-card, input, textarea, select');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      cursorDot.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      cursorDot.classList.remove('hover');
    });
  });

  document.addEventListener('mousedown', () => {
    cursor.classList.add('click');
    cursorDot.classList.add('click');
  });
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('click');
    cursorDot.classList.remove('click');
  });

  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileNav.classList.toggle('active');
      this.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-nav a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Scroll reveal animation
  const scrollRevealElements = document.querySelectorAll('.service-card, .testimonial-card, .pricing-card, .team-card, .value-card, .feature-content, .feature-image, .about-content, .contact-info, .contact-form');
  
  scrollRevealElements.forEach((el, index) => {
    el.classList.add('scroll-reveal');
    el.style.transitionDelay = `${index * 0.1}s`;
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  scrollRevealElements.forEach(el => scrollObserver.observe(el));

  // Counter animation for stats
  const animatedCounters = document.querySelectorAll('.stat-number[data-count]');
  if (animatedCounters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute('data-count'));
          const suffix = entry.target.getAttribute('data-suffix') || '';
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              entry.target.textContent = target + suffix;
              clearInterval(timer);
            } else {
              entry.target.textContent = Math.floor(current) + suffix;
            }
          }, 25);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    animatedCounters.forEach(counter => counterObserver.observe(counter));
  }

  // Form handling
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formElements = this.elements;
      
      let isValid = true;
      
      ['name', 'email', 'phone', 'service'].forEach(fieldName => {
        const field = formElements.namedItem(fieldName);
        if (field && !field.value.trim()) {
          field.style.borderColor = '#ef4444';
          isValid = false;
        } else if (field) {
          field.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }
      });

      const emailField = formElements.namedItem('email');
      if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
          emailField.style.borderColor = '#ef4444';
          isValid = false;
        }
      }

      if (isValid) {
        const formContainer = this.parentElement;
        const successMessage = formContainer.querySelector('.form-success');
        
        if (successMessage) {
          this.style.display = 'none';
          successMessage.classList.add('show');
        }
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#' && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = header.offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Parallax effect for background blobs (subtle)
  const blobs = document.querySelectorAll('.bg-blob');
  if (blobs.length > 0) {
    let blobTransforms = [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 }
    ];

    document.addEventListener('mousemove', (e) => {
      const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      
      blobs.forEach((blob, index) => {
        const speed = 15 + (index * 10);
        blobTransforms[index].x = mouseX * speed;
        blobTransforms[index].y = mouseY * speed;
        blob.style.transform = `translate(${blobTransforms[index].x}px, ${blobTransforms[index].y}px)`;
      });
    });

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      blobs.forEach((blob, index) => {
        const speed = 0.05 + (index * 0.02);
        const baseY = blobTransforms[index].y + (scrolled * speed);
        blob.style.transform = `translate(${blobTransforms[index].x}px, ${baseY}px)`;
      });
    });
  }

  // Stagger animation for grid items
  const grids = document.querySelectorAll('.services-grid, .testimonials-grid, .pricing-grid, .team-grid, .values-grid');
  grids.forEach(grid => {
    const items = grid.children;
    Array.from(items).forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.1}s`;
    });
  });
});
