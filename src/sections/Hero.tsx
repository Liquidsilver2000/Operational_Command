import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Landmark, Briefcase, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const tagline = taglineRef.current;
    const card = cardRef.current;
    const grid = gridRef.current;

    if (!section || !title || !subtitle || !tagline || !card || !grid) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([title, subtitle, tagline, card], { opacity: 0, y: 40 });
      gsap.set(grid, { opacity: 0 });

      // Entrance animation timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(grid, {
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
      })
        .to(
          title,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=1'
        )
        .to(
          subtitle,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .to(
          tagline,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          card,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.4'
        );

      // Scroll-triggered exit animation
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.5) {
            const exitProgress = (progress - 0.5) * 2;
            gsap.to([title, subtitle, tagline, card], {
              opacity: 1 - exitProgress,
              y: -30 * exitProgress,
              duration: 0.1,
            });
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden z-10"
    >
      {/* Background Grid */}
      <div
        ref={gridRef}
        className="absolute inset-0 grid-background animate-grid-move opacity-30"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy" />

      {/* Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-institutional-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-cyan/5 rounded-full blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan/20 rounded-full blur-xl" />
            <div className="relative w-16 h-16 rounded-full bg-glass-bg border border-glass-border flex items-center justify-center">
              <Landmark className="w-8 h-8 text-cyan" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-white">Union Bank of </span>
          <span className="text-gradient">Zambia</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl lg:text-3xl text-white/90 font-light mb-4"
        >
          Customer Service Representative{' '}
          <span className="text-cyan font-medium">(Internship)</span>
        </p>

        {/* Year Badge */}
        <div className="mb-8 flex justify-center">
          <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-glass-bg border border-glass-border text-cyan font-mono text-lg">
            <Briefcase className="w-4 h-4" />
            1997
          </span>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-lg md:text-xl text-white/60 italic mb-12"
        >
          &ldquo;Where financial discipline began.&rdquo;
        </p>

        {/* Info Card */}
        <div
          ref={cardRef}
          className="glass-card p-8 max-w-2xl mx-auto metallic-border"
        >
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-institutional-blue/20 to-cyan/20 flex items-center justify-center border border-cyan/30">
                <Building2 className="w-7 h-7 text-cyan" />
              </div>
            </div>
            <div className="text-left">
              <h3 className="text-xl font-semibold text-white mb-2">
                The Foundation Layer
              </h3>
              <p className="text-white/60 leading-relaxed">
                The origin point of a financial systems architect. This
                internship established the operational discipline, accuracy, and
                compliance awareness that would define an entire career in
                banking excellence.
              </p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-6 pt-6 border-t border-glass-border grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-cyan" />
                <span className="text-2xl font-bold text-white">100%</span>
              </div>
              <span className="text-xs text-white/50 uppercase tracking-wider">
                Accuracy
              </span>
            </div>
            <div className="text-center border-x border-glass-border">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Briefcase className="w-4 h-4 text-cyan" />
                <span className="text-2xl font-bold text-white">1st</span>
              </div>
              <span className="text-xs text-white/50 uppercase tracking-wider">
                Career Node
              </span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Landmark className="w-4 h-4 text-cyan" />
                <span className="text-2xl font-bold text-white">∞</span>
              </div>
              <span className="text-xs text-white/50 uppercase tracking-wider">
                Foundation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent" />
    </section>
  );
};

export default Hero;
