// DOM Elements
const navbar = document.getElementById('navbar');
const reveals = document.querySelectorAll('.reveal');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Intersection Observer for Reveal Animations
const revealOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const revealCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Optional: unobserve if you only want it to animate once
      // observer.unobserve(entry.target);
    }
  });
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

reveals.forEach(reveal => {
  revealObserver.observe(reveal);
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    // Close mobile menu if open
    navLinks.classList.remove('active');
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      const navHeight = navbar.offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Mobile Menu Toggle (Optional enhancement for future if nav-links css is updated for mobile)
hamburger.addEventListener('click', () => {
  // Toggle a basic active class (would need CSS updates to fully slide out)
  navLinks.classList.toggle('active');
});

// Run once on load to catch elements already in viewport
window.dispatchEvent(new Event('scroll'));
