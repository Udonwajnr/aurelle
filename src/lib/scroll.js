// The one Lenis instance. It is null when the visitor prefers reduced motion,
// in which case the browser's own scrolling is used.
let lenis = null;

// One token per open overlay, so closing one never unlocks the page while
// another is still open.
const locks = new Set();

function applyLock() {
  const locked = locks.size > 0;
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function setLenis(instance) {
  lenis = instance;
}

/** Stops page scrolling. Returns a function that releases it. */
export function lockScroll() {
  const token = Symbol("scroll lock");
  locks.add(token);
  applyLock();

  return () => {
    if (locks.delete(token)) applyLock();
  };
}

/** Scrolls to an element on the current page, smoothly where that is wanted. */
export function scrollToId(id) {
  // Waits a frame so that an overlay closing on the same click has let go.
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView();
  });
}
