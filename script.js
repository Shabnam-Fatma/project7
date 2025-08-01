// Navbar Dropdowns (Desktop)
document.querySelectorAll('.dropdown').forEach(drop => {
  drop.addEventListener('mouseenter', function() {
    this.classList.add('open');
  });
  drop.addEventListener('mouseleave', function() {
    this.classList.remove('open');
  });
});

// Sidebar Toggle (Mobile)
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');

menuToggle.addEventListener('click', () => {
  sidebar.classList.add('open');
  document.body.style.overflow = 'hidden';
});
closeSidebar.addEventListener('click', () => {
  sidebar.classList.remove('open');
  document.body.style.overflow = '';
});

// Sidebar Dropdowns (all working)
document.querySelectorAll('.sidebar-link').forEach(btn => {
  btn.addEventListener('click', function() {
    const toggle = this.getAttribute('data-toggle');
    if (!toggle) return;
    const menu = document.getElementById(toggle + 'Menu');
    if (menu) {
      const icon = this.querySelector('.toggle-icon');
      if (menu.style.display === 'block') {
        menu.style.display = 'none';
        if (icon) icon.innerHTML = '&#43;';
      } else {
        menu.style.display = 'block';
        if (icon) icon.innerHTML = '&#8722;';
      }
    }
    // Optionally, close other menus for accordion effect
    document.querySelectorAll('.sidebar-dropdown-menu').forEach(otherMenu => {
      if (otherMenu !== menu && otherMenu.style.display === 'block') {
        otherMenu.style.display = 'none';
        const otherBtn = otherMenu.parentElement.querySelector('.sidebar-link .toggle-icon');
        if (otherBtn) otherBtn.innerHTML = '&#43;';
      }
    });
  });
});

// Search Overlay
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearch = document.getElementById('closeSearch');

searchBtn.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
});
closeSearch.addEventListener('click', () => {
  searchOverlay.classList.remove('open');
  document.body.style.overflow = '';
});

// Close overlays with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    sidebar.classList.remove('open');
    searchOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Smart Sticky Navbar: visible from start, style changes on scroll
const navbar = document.querySelector('.navbar');
function showNavbarOnScroll() {
  if (!navbar) return;
  if (window.scrollY > 0) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  navbar.style.transform = 'translateY(0)';
  navbar.style.position = 'fixed';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.zIndex = '1000';
}
window.addEventListener('scroll', showNavbarOnScroll);
// Initial state: visible at top
if (navbar) {
  navbar.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
  navbar.style.transform = 'translateY(0)';
  navbar.style.position = 'fixed';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.zIndex = '1000';
}
// Show on load
showNavbarOnScroll();



















// https://preview.themeforest.net/item/techwix-technology-it-solutions-drupal-theme/full_screen_preview/53156609?_ga=2.257040395.1083223327.1752911003-1247416972.1751518046