const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('main section > .container-page'),
  );

  if (targets.length > 0) {
    root.classList.add('reveal-ready');
    targets.forEach((target) => target.setAttribute('data-reveal', ''));

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, position) => {
            const element = entry.target as HTMLElement;

            element.style.transitionDelay = `${Math.min(position, 5) * 70}ms`;
            element.classList.add('is-revealed');
            element.addEventListener(
              'transitionend',
              () => {
                element.style.transitionDelay = '';
              },
              { once: true },
            );
            observer.unobserve(element);
          });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    targets.forEach((target) => observer.observe(target));
  }
}

export {};
