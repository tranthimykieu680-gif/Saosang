/**
 * MAGAZINE - Nắng Nóng Kỷ Lục Tại TP.HCM
 * Interactive JavaScript for animations and charts
 */

// =============================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// =============================================

function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Animate bars when chart comes into view
        if (entry.target.closest('#heat-chart')) {
          animateHeatChart();
        }
        if (entry.target.closest('#green-chart')) {
          animateGreenChart();
        }
      }
    });
  }, observerOptions);

  // Observe all elements with animate-on-scroll class
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// =============================================
// HEAT CHART ANIMATION (Vertical bars growing from bottom)
// =============================================

let heatChartAnimated = false;

function animateHeatChart() {
  if (heatChartAnimated) return;
  heatChartAnimated = true;

  const bars = document.querySelectorAll('#heatBars .bar');
  const maxHeight = 280; // Maximum height in pixels
  
  bars.forEach((bar, index) => {
    const value = parseFloat(bar.dataset.value);
    const height = (value / 100) * maxHeight;
    
    setTimeout(() => {
      bar.style.height = height + 'px';
    }, index * 150);
  });
}

// =============================================
// GREEN SPACE CHART ANIMATION (Vertical bars growing from bottom)
// =============================================

let greenChartAnimated = false;

function animateGreenChart() {
  if (greenChartAnimated) return;
  greenChartAnimated = true;

  const bars = document.querySelectorAll('#greenBars .bar');
  const maxValue = 70; // Maximum value for scaling
  const maxHeight = 320; // Maximum height in pixels
  
  bars.forEach((bar, index) => {
    const value = parseFloat(bar.dataset.value);
    const height = (value / maxValue) * maxHeight;
    
    setTimeout(() => {
      bar.style.height = Math.max(height, 20) + 'px'; // Minimum 20px for visibility
    }, index * 100);
  });
}

// =============================================
// PARALLAX EFFECT FOR HERO
// =============================================

function initParallax() {
  const hero = document.querySelector('.hero');
  const heroContent = document.querySelector('.hero__content');
  const circles = document.querySelectorAll('.hero__circle');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroHeight = hero.offsetHeight;
    
    if (scrolled < heroHeight) {
      const opacity = 1 - (scrolled / heroHeight);
      const scale = 1 - (scrolled / heroHeight) * 0.05;
      const translateY = scrolled * 0.3;
      
      heroContent.style.opacity = opacity;
      heroContent.style.transform = `translateY(${translateY}px) scale(${scale})`;
      
      circles.forEach((circle, index) => {
        const speed = 0.1 + (index * 0.05);
        circle.style.transform = `translateY(${scrolled * speed}px)`;
      });
    }
  });
}

// =============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// =============================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// =============================================
// TIMELINE ANIMATION
// =============================================

function initTimelineAnimation() {
  const timelineItems = document.querySelectorAll('.timeline__item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.5 });

  timelineItems.forEach(item => {
    observer.observe(item);
  });
}

// =============================================
// QUOTE CARD HOVER EFFECTS
// =============================================

function initQuoteEffects() {
  const quoteCards = document.querySelectorAll('.quote__card');
  
  quoteCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'scale(1.02)';
      card.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'scale(1)';
    });
  });
}

// =============================================
// SOLUTION CARDS STAGGER ANIMATION
// =============================================

function initSolutionCards() {
  const cards = document.querySelectorAll('.solution-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// =============================================
// TIP CARDS INTERACTION
// =============================================

function initTipCards() {
  const tipCards = document.querySelectorAll('.tip-card');
  
  tipCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
      card.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
    });
  });
}

// =============================================
// BAR HOVER TOOLTIP
// =============================================

function initBarTooltips() {
  const greenBars = document.querySelectorAll('#greenBars .bar');
  
  greenBars.forEach(bar => {
    bar.addEventListener('mouseenter', () => {
      bar.style.filter = 'brightness(1.15)';
      bar.style.transform = 'scaleX(1.1)';
    });
    
    bar.addEventListener('mouseleave', () => {
      bar.style.filter = 'brightness(1)';
      bar.style.transform = 'scaleX(1)';
    });
  });
}

// =============================================
// COUNTER ANIMATION FOR GOALS
// =============================================

function animateCounter(element, target, suffix = '') {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    
    const current = start + (target - start) * easeOutQuart;
    element.textContent = Math.round(current * 10) / 10 + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target + suffix;
    }
  }
  
  requestAnimationFrame(update);
}

function initGoalCounters() {
  const goals = document.querySelector('.solutions__goals');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const greenValue = document.querySelector('.goal-value--green');
        const blueValue = document.querySelector('.goal-value--blue');
        const orangeValue = document.querySelector('.goal-value--orange');
        
        if (greenValue && !greenValue.dataset.animated) {
          greenValue.dataset.animated = 'true';
          animateCounter(greenValue, 10, ' m²');
        }
        if (blueValue && !blueValue.dataset.animated) {
          blueValue.dataset.animated = 'true';
          animateCounter(blueValue, -2, '°C');
        }
        if (orangeValue && !orangeValue.dataset.animated) {
          orangeValue.dataset.animated = 'true';
          animateCounter(orangeValue, 50, '%');
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (goals) {
    observer.observe(goals);
  }
}

// =============================================
// INITIALIZE ALL FUNCTIONS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initParallax();
  initSmoothScroll();
  initTimelineAnimation();
  initQuoteEffects();
  initSolutionCards();
  initTipCards();
  initBarTooltips();
  initGoalCounters();
 
  // Add loaded class to body for any initial animations
  document.body.classList.add('loaded');
});

// =============================================
// RESIZE HANDLER
// =============================================

let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Reset chart animations on resize for responsive behavior
    heatChartAnimated = false;
    greenChartAnimated = false;
    
    // Reset bar heights
    document.querySelectorAll('.bar').forEach(bar => {
      bar.style.height = '0';
    });
  }, 250);
});
