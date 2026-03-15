// Minimal smooth interactions
document.addEventListener('DOMContentLoaded', () => {
  // Navbar toggle
  const hamburger = document.querySelector('.hamburger');
  const navList = document.querySelector('.nav-list');
  
  hamburger?.addEventListener('click', () => {
    navList.classList.toggle('active');
  });
  
  // Close mobile nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('active');
    });
  });
  
  // Active nav
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href="' + current + '"]').forEach(l => l.classList.add('active'));
  
  // Gallery modal
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const modal = document.querySelector('.modal');
      const img = modal.querySelector('img');
      img.src = item.querySelector('img').src;
      modal.classList.add('active');
    });
  });
  
  document.querySelector('.close')?.addEventListener('click', () => {
    document.querySelector('.modal').classList.remove('active');
  });
  
  // Fade in
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  });
  
  document.querySelectorAll('.fade').forEach(el => observer.observe(el));
});

