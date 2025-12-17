// Create floating particles
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.left = Math.random() * 100 + '%';
  particle.style.top = Math.random() * 100 + '%';
  particle.style.animationDelay = Math.random() * 8 + 's';
  particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
  particlesContainer.appendChild(particle);
}

// Show section function
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Remove active class from all nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Show the selected section
  document.getElementById(sectionId).classList.add('active');
  
  // Add active class to clicked nav link
  event.target.classList.add('active');
  
  // Close mobile menu if open
  if (window.innerWidth <= 768) {
    document.getElementById('navMenu').classList.remove('open');
  }
  
  // Scroll to top smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle mobile menu
function toggleMenu() {
  document.getElementById('navMenu').classList.toggle('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
  const navMenu = document.getElementById('navMenu');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (window.innerWidth <= 768 && 
      !navMenu.contains(event.target) && 
      !mobileMenu.contains(event.target) && 
      navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
  }
});