import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './sections/Hero';
import Responsibilities from './sections/Responsibilities';
import Timeline from './sections/Timeline';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const progressRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Scroll Progress Indicator
    const progress = progressRef.current;
    if (!progress) return;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      progress.style.width = `${scrollPercent}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Initialize smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  useEffect(() => {
    // Global scroll snap for pinned sections
    const setupScrollSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    };

    // Delay to ensure all ScrollTriggers are created
    const timer = setTimeout(setupScrollSnap, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div ref={progressRef} className="scroll-progress" />

      {/* Main Content */}
      <main ref={mainRef} className="relative bg-navy min-h-screen">
        {/* Global Background */}
        <div className="fixed inset-0 gradient-background -z-10" />
        <div className="fixed inset-0 grid-background opacity-30 -z-10" />

        {/* Sections */}
        <Hero />
        <Responsibilities />
        <Timeline />

        {/* Footer */}
        <footer className="relative w-full py-12 border-t border-glass-border z-40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h4 className="text-xl font-semibold text-white mb-2">
                  The Foundation Layer
                </h4>
                <p className="text-sm text-white/50">
                  A tribute to where financial discipline began.
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-white/40">Union Bank of Zambia</p>
                  <p className="text-xs text-cyan/60">1997</p>
                </div>
                <div className="w-px h-10 bg-glass-border" />
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan to-institutional-blue flex items-center justify-center">
                  <span className="text-white font-bold text-sm">FL</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-glass-border text-center">
              <p className="text-xs text-white/30">
                Crafted with precision. Built on discipline. Designed for
                excellence.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
