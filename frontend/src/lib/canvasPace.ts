// Phones and tablets: background canvases rest while the page scrolls and otherwise draw about 30 times
// a second. They drift so slowly that nobody sees the difference, and scrolling gets the phone's full power.
const small = window.matchMedia('(max-width: 1023px)')
let lastScroll = -Infinity
window.addEventListener('scroll', () => (lastScroll = performance.now()), { passive: true })

/** True when a canvas should skip this frame. `last` is when it last drew. */
export const skipFrame = (now: number, last: number) =>
  small.matches && (now - lastScroll < 150 || now - last < 30)
