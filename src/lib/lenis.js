import Lenis from '@studio-freight/lenis'

export const lenis = new Lenis({
  duration: 1.2,        // how smooth the scroll feels
  easing: (t) => t,     // linear, you can customize later
  smoothWheel: true,    // enable mouse wheel smoothing
  smoothTouch: false,   // touch devices optional
})
