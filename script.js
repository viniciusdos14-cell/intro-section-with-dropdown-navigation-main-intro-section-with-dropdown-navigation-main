// Seleção de elementos
const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');
const overlay = document.querySelector('.overlay');
const dropdowns = document.querySelectorAll('.dropdown');

// Abrir/Fechar Menu Mobile
menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
  overlay.classList.toggle('active');
  
  // Troca o ícone de hamburger para close
  const img = menuToggle.querySelector('img');
  if (navbar.classList.contains('active')) {
    img.src = 'icon-close-menu.svg';
  } else {
    img.src = 'icon-menu.svg';
  }
});

// Fechar menu ao clicar no overlay
overlay.addEventListener('click', () => {
  navbar.classList.remove('active');
  overlay.classList.remove('active');
  menuToggle.querySelector('img').src = 'icon-menu.svg';
});

// Lógica de Dropdowns
dropdowns.forEach(dropdown => {
  const btn = dropdown.querySelector('.dropdown-btn');
  
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    // Fecha outros dropdowns abertos
    dropdowns.forEach(d => {
      if (d !== dropdown) d.classList.remove('active');
    });
    // Alterna o atual
    dropdown.classList.toggle('active');
  });
});

// Fecha dropdowns se clicar fora
window.addEventListener('click', () => {
  dropdowns.forEach(d => d.classList.remove('active'));
});