import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(reducedMotion, routeKey) {
  useEffect(() => {
    window.scrollTo(0, 0);

    if (reducedMotion) {
      document.documentElement.classList.add('reduced-motion-scroll');
      ScrollTrigger.refresh();
      return () => {
        document.documentElement.classList.remove('reduced-motion-scroll');
      };
    }

    document.documentElement.classList.remove('reduced-motion-scroll');

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [reducedMotion, routeKey]);
}
