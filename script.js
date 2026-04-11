document.addEventListener('DOMContentLoaded', () => {
  const currentPage = document.body.dataset.page;
  document.querySelectorAll('.nav a').forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.classList.add('active');
    }
  });

  const partnersWrap = document.querySelector('[data-partners-rotate]');
  if (!partnersWrap) {
    return;
  }

  const boxes = () => Array.from(partnersWrap.querySelectorAll('.partner-box'));
  if (boxes().length < 2) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  let isAnimating = false;
  setInterval(() => {
    if (isAnimating) {
      return;
    }

    const currentBoxes = boxes();
    const moving = currentBoxes[currentBoxes.length - 1];
    if (!moving) {
      return;
    }

    isAnimating = true;
    moving.classList.add('is-exit-right');

    const onExitEnd = () => {
      moving.classList.remove('is-exit-right');
      partnersWrap.prepend(moving);
      moving.classList.add('is-enter-left');

      const onEnterEnd = () => {
        moving.classList.remove('is-enter-left');
        moving.removeEventListener('animationend', onEnterEnd);
        isAnimating = false;
      };

      moving.addEventListener('animationend', onEnterEnd);
      moving.removeEventListener('animationend', onExitEnd);
    };

    moving.addEventListener('animationend', onExitEnd);
  }, 2600);
});