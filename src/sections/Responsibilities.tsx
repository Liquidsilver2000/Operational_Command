import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Banknote,
  Calculator,
  Users,
  Shield,
  Workflow,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Responsibility {
  id: number;
  title: string;
  description: string;
  details: string[];
  image: string;
  icon: React.ElementType;
}

const responsibilities: Responsibility[] = [
  {
    id: 1,
    title: 'Customer Transaction Processing',
    description:
      'Assisted with deposits, withdrawals, and ledger balancing with precision and care.',
    details: [
      'Processed daily customer transactions',
      'Maintained accurate ledger records',
      'Balanced cash drawers at shift end',
      'Verified transaction authenticity',
    ],
    image: '/images/teller-counter.jpg',
    icon: Banknote,
  },
  {
    id: 2,
    title: 'Cash Handling & Accuracy',
    description:
      'Balanced daily cash drawers and maintained accuracy in high-volume transactions.',
    details: [
      'Managed high-volume cash transactions',
      'Ensured zero-discrepancy balancing',
      'Counted and verified currency bundles',
      'Maintained audit-ready records',
    ],
    image: '/images/cash-handling.jpg',
    icon: Calculator,
  },
  {
    id: 3,
    title: 'Customer Relationship Assistance',
    description:
      'Assisted clients with account inquiries and supported senior tellers and loan officers.',
    details: [
      'Resolved customer account inquiries',
      'Supported senior banking staff',
      'Built client trust through service',
      'Facilitated smooth banking operations',
    ],
    image: '/images/customer-relations.jpg',
    icon: Users,
  },
  {
    id: 4,
    title: 'Compliance & Security Awareness',
    description:
      'Followed established banking compliance procedures and learned fraud detection basics.',
    details: [
      'Adhered to banking regulations',
      'Learned fraud detection techniques',
      'Maintained customer confidentiality',
      'Followed security protocols',
    ],
    image: '/images/vault-security.jpg',
    icon: Shield,
  },
  {
    id: 5,
    title: 'Operational Workflow Exposure',
    description:
      'Observed end-to-end banking workflow and gained exposure to lending and branch management.',
    details: [
      'Observed complete banking workflows',
      'Gained lending process exposure',
      'Learned branch management basics',
      'Understood interdepartmental coordination',
    ],
    image: '/images/workflow.jpg',
    icon: Workflow,
  },
];

const ResponsibilityCard = ({
  responsibility,
  index,
}: {
  responsibility: Responsibility;
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = responsibility.icon;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 60,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className="glass-card overflow-hidden group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={responsibility.image}
          alt={responsibility.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
        
        {/* Icon Badge */}
        <div className="absolute top-4 left-4">
          <div className="w-12 h-12 rounded-xl bg-glass-bg backdrop-blur-md border border-glass-border flex items-center justify-center">
            <Icon className="w-6 h-6 text-cyan" />
          </div>
        </div>

        {/* Card Number */}
        <div className="absolute top-4 right-4">
          <span className="text-5xl font-bold text-white/10">
            0{responsibility.id}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan transition-colors duration-300">
          {responsibility.title}
        </h3>
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          {responsibility.description}
        </p>

        {/* Details List */}
        <ul className="space-y-2">
          {responsibility.details.map((detail, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-sm text-white/50"
            >
              <CheckCircle2 className="w-4 h-4 text-cyan/60 flex-shrink-0 mt-0.5" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>

        {/* Hover Indicator */}
        <div className="mt-4 pt-4 border-t border-glass-border flex items-center justify-between">
          <span className="text-xs text-white/40 uppercase tracking-wider">
            Core Competency
          </span>
          <ArrowRight className="w-4 h-4 text-cyan/60 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

const Responsibilities = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cardsContainer = cardsContainerRef.current;

    if (!section || !header || !cardsContainer) return;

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

      // Staggered cards animation
      const cards = cardsContainer.querySelectorAll('.glass-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            rotateX: 10,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 40%',
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 z-20"
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-background" />
      <div className="absolute inset-0 grid-background opacity-20" />

      {/* Ambient Glows */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-institutional-blue/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 left-0 w-[300px] h-[300px] bg-cyan/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass-bg border border-glass-border mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
            <span className="text-sm text-white/60 uppercase tracking-wider">
              Operational Responsibilities
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Building the{' '}
            <span className="text-gradient">Foundation</span>
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Five core competencies developed during the internship that would
            become the bedrock of a distinguished banking career.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {responsibilities.slice(0, 3).map((responsibility, index) => (
            <ResponsibilityCard
              key={responsibility.id}
              responsibility={responsibility}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Row - 2 Cards Centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {responsibilities.slice(3).map((responsibility, index) => (
            <ResponsibilityCard
              key={responsibility.id}
              responsibility={responsibility}
              index={index + 3}
            />
          ))}
        </div>

        {/* Bottom Quote */}
        <div className="mt-20 text-center">
          <div className="glass-card inline-block px-8 py-6 max-w-3xl">
            <p className="text-xl md:text-2xl text-white/80 italic leading-relaxed">
              &ldquo;Precision began here. Systems thinking started forming.
              Financial responsibility was first practiced.&rdquo;
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="w-8 h-px bg-cyan/40" />
              <span className="text-sm text-cyan/60 uppercase tracking-wider">
                The Origin Layer
              </span>
              <div className="w-8 h-px bg-cyan/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Responsibilities;
