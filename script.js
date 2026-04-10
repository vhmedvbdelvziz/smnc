document.addEventListener('DOMContentLoaded', () => {
  const currentPage = document.body.dataset.page;
  document.querySelectorAll('.nav a').forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.classList.add('active');
    }
  });
});