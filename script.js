// ===== Mobile Menu Toggle =====
const nav = document.querySelector('nav ul');
const header = document.querySelector('header');

// Create a toggle button dynamically
const menuBtn = document.createElement('div');
menuBtn.classList.add('menu-btn');
menuBtn.innerHTML = '☰';
header.insertBefore(menuBtn, nav);

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// ===== Smooth Scroll for older browsers =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
    nav.classList.remove('show'); // Close menu after click (mobile)
  });
});
