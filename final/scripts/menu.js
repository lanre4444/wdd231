const menuButton = document.querySelector('#menu-btn');
const mainNav = document.querySelector('#nav');

menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? '✕' : '☰';
});

// highlight the current page
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#nav a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
        link.setAttribute('aria-current', 'page');
    }
});