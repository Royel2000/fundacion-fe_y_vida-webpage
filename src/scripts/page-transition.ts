const root = document.documentElement;
const overlay = document.querySelector<HTMLElement>('[data-page-transition]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const transitionKey = 'fyv-page-transition';
const classes = ['page-transition-enter', 'page-transition-cover', 'page-transition-reveal'];

const clearTransition = () => root.classList.remove(...classes);

if (overlay && !reducedMotion.matches) {
  let navigating = false;
  let revealed = false;

  const reveal = () => {
    if (revealed) return;
    revealed = true;
    if (!root.classList.contains('page-transition-enter')) return;

    window.setTimeout(() => {
      root.classList.add('page-transition-reveal');
      root.classList.remove('page-transition-enter');
      window.setTimeout(clearTransition, 650);
    }, 80);
  };

  if (root.classList.contains('page-transition-enter')) {
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      reveal();
    } else {
      document.addEventListener('DOMContentLoaded', reveal, { once: true });
      window.addEventListener('load', reveal, { once: true });
      // No esperar al video de YouTube ni a imágenes lentas.
      window.setTimeout(reveal, 1200);
    }
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest('a');
    if (!(link instanceof HTMLAnchorElement)) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download') || link.dataset.noTransition !== undefined) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    if (navigating || classes.some((name) => root.classList.contains(name))) return;

    event.preventDefault();
    navigating = true;
    root.classList.add('page-transition-cover');

    const navigate = () => {
      overlay.removeEventListener('animationend', onAnimationEnd);
      try {
        sessionStorage.setItem(transitionKey, '1');
      } catch {}
      window.location.href = url.href;
    };

    const onAnimationEnd = (animationEvent: AnimationEvent) => {
      if (animationEvent.target !== overlay || animationEvent.animationName !== 'page-transition-cover') return;
      navigate();
    };

    overlay.addEventListener('animationend', onAnimationEnd);
    window.setTimeout(navigate, 700);
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) navigating = false;
  });
}

if (reducedMotion.matches) clearTransition();

window.addEventListener('pageshow', (event) => {
  if (event.persisted) clearTransition();
});

export {};
