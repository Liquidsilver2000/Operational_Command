import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Landmark,
  Building2,
  Users,
  GraduationCap,
  ArrowRight,
  TrendingUp,
  Target,
  Award,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CareerNode {
  id: number;
  organization: string;
  role: string;
  period: string;
  type: 'operational' | 'analytical' | 'executive' | 'academic';
  icon: React.ElementType;
  description: string;
}

const careerNodes: CareerNode[] = [
  {
    id: 1,
    organization: 'Union Bank of Zambia',
    role: 'Customer Service Representative',
    period: '1997',
    type: 'operational',
    icon: Landmark,
    description: 'The Foundation - Where discipline began',
  },
  {
    id: 2,
    organization: 'Meridian Bank',
    role: 'Customer Service Representative',
    period: '1998 - 2000',
    type: 'analytical',
    icon: Building2,
    description: 'Expanded operational expertise',
  },
  {
    id: 3,
    organization: 'UCF FCU',
    role: 'Member Service Representative',
    period: '2000 - 2002',
    type: 'executive',
    icon: Users,
    description: 'Credit union specialization',
  },
  {
    id: 4,
    organization: 'CFE FCU',
    role: 'Teller',
    period: '2002 - 2003',
    type: 'academic',
    icon: GraduationCap,
    description: 'Advanced financial services',
  },
  {
    id: 5,
    organization: 'Addition Financial',
    role: 'Senior Banking Professional',
    period: '2003 - Present',
    type: 'executive',
    icon: Award,
    description: 'Leadership & excellence',
  },
];

const typeColors = {
  operational: 'from-blue-500 to-cyan-400',
  analytical: 'from-purple-500 to-pink-400',
  executive: 'from-amber-500 to-orange-400',
  academic: 'from-emerald-500 to-teal-400',
};

const typeLabels = {
  operational: 'Operational',
  analytical: 'Analytical',
  executive: 'Executive',
  academic: 'Academic',
};

const Timeline = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement>(null);
  const evolutionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const timeline = timelineRef.current;
    const nodes = nodesRef.current;
    const evolution = evolutionRef.current;

    if (!section || !header || !timeline || !nodes || !evolution) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        header.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
          },
        }
      );

      // Timeline line animation
      const timelineLine = timeline.querySelector('.timeline-progress');
      if (timelineLine) {
        gsap.fromTo(
          timelineLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 70%',
            },
          }
        );
      }

      // Node animations
      const nodeElements = nodes.querySelectorAll('.career-node');
      nodeElements.forEach((node, index) => {
        gsap.fromTo(
          node,
          {
            opacity: 0,
            y: 40,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 85%',
            },
          }
        );
      });

      // Evolution section animation
      gsap.fromTo(
        evolution.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: evolution,
            start: 'top 80%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 z-30"
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-background" />
      <div className="absolute inset-0 grid-background opacity-20" />

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-institutional-blue/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-cyan/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass-bg border border-glass-border mb-6">
            <TrendingUp className="w-4 h-4 text-cyan" />
            <span className="text-sm text-white/60 uppercase tracking-wider">
              Career Evolution
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Professional <span className="text-gradient">Trajectory</span>
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            From the foundation layer to executive excellence — a journey of
            continuous growth and mastery.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative mb-20">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block relative h-2 bg-glass-bg rounded-full overflow-hidden">
            <div className="timeline-progress absolute inset-0 timeline-line origin-left" />
          </div>

          {/* Career Nodes */}
          <div
            ref={nodesRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 lg:-mt-6"
          >
            {careerNodes.map((node, index) => {
              const Icon = node.icon;
              const isFirst = index === 0;

              return (
                <div
                  key={node.id}
                  className={`career-node relative ${
                    isFirst ? 'lg:order-first' : ''
                  }`}
                >
                  {/* Node Connector - Desktop */}
                  <div className="hidden lg:flex absolute -top-6 left-1/2 -translate-x-1/2 flex-col items-center">
                    <div
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${typeColors[node.type]} ring-4 ring-navy`}
                    />
                    <div className="w-px h-6 bg-glass-border" />
                  </div>

                  {/* Card */}
                  <div
                    className={`glass-card p-5 h-full transition-all duration-500 hover:scale-105 ${
                      isFirst
                        ? 'border-cyan/40 shadow-[0_0_30px_rgba(0,240,255,0.15)]'
                        : ''
                    }`}
                  >
                    {/* Type Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${typeColors[node.type]} text-white`}
                      >
                        {typeLabels[node.type]}
                      </span>
                      {isFirst && (
                        <span className="text-xs text-cyan font-medium">
                          ORIGIN
                        </span>
                      )}
                    </div>

                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${typeColors[node.type]} bg-opacity-10 flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {node.organization}
                    </h3>
                    <p className="text-sm text-white/70 mb-2">{node.role}</p>
                    <p className="text-xs text-cyan font-mono mb-3">
                      {node.period}
                    </p>
                    <p className="text-xs text-white/50 leading-relaxed">
                      {node.description}
                    </p>

                    {/* Arrow for non-last items */}
                    {index < careerNodes.length - 1 && (
                      <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                        <ArrowRight className="w-5 h-5 text-cyan/40" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Evolution Summary */}
        <div
          ref={evolutionRef}
          className="glass-card p-8 md:p-12 metallic-border"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left - Visual */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 to-institutional-blue/20 rounded-2xl blur-2xl" />
              <div className="relative glass-card p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan to-institutional-blue flex items-center justify-center">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white">
                      Career Arc
                    </h4>
                    <p className="text-sm text-white/60">
                      1997 — Present
                    </p>
                  </div>
                </div>

                {/* Progress Bars */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/60">Operational</span>
                      <span className="text-cyan">100%</span>
                    </div>
                    <div className="h-2 bg-glass-bg rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/60">Analytical</span>
                      <span className="text-purple-400">95%</span>
                    </div>
                    <div className="h-2 bg-glass-bg rounded-full overflow-hidden">
                      <div className="h-full w-[95%] bg-gradient-to-r from-purple-500 to-pink-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/60">Executive</span>
                      <span className="text-amber-400">90%</span>
                    </div>
                    <div className="h-2 bg-glass-bg rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-gradient-to-r from-amber-500 to-orange-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/60">Academic</span>
                      <span className="text-emerald-400">85%</span>
                    </div>
                    <div className="h-2 bg-glass-bg rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Text */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                From <span className="text-cyan">Foundation</span> to{' '}
                <span className="text-gradient">Excellence</span>
              </h3>
              <p className="text-white/60 leading-relaxed mb-6">
                The Union Bank of Zambia internship was not merely a starting
                point—it was the first anchor in a professional evolution that
                would span decades. Each subsequent role built upon this
                foundation, transforming operational discipline into analytical
                prowess, and analytical prowess into executive leadership.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  'Operational Excellence',
                  'Systems Thinking',
                  'Financial Discipline',
                  'Leadership',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-glass-bg border border-glass-border text-sm text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-16 text-center">
          <p className="text-2xl md:text-3xl text-white/40 font-light italic">
            &ldquo;The first brick in a financial empire.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
