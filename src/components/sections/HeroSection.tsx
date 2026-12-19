import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { portfolioConfig } from '../../data/portfolio';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import type { SectionId } from '../../types/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { RevealText } from '../ui/RevealText';
import { ScrambleText } from '../ui/ScrambleText';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

/**
 * Editorial Hero section with opposing horizontal scroll-scrubbed headline lines,
 * scramble-decoded technical metadata, and clean architectural divider grid.
 */
export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { hero, student } = portfolioConfig;
  const { isReduced } = useMotionPreference();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const line0X = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const line1X = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const line2X = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const lineTransforms = [line0X, line1X, line2X];

  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative z-10 flex min-h-screen items-center pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Subtle readability gradient scrim behind left text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[color-mix(in_srgb,var(--bg-canvas)_86%,transparent)] via-[color-mix(in_srgb,var(--bg-canvas)_45%,transparent)] to-transparent lg:w-3/4"
      />

      <motion.div
        style={isReduced ? undefined : { opacity: heroOpacity, y: heroY }}
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8"
      >
        <div className="lg:col-span-7">
          {/* Editorial Status Hairline Header */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-[var(--text-primary)] uppercase">
              <span className="inline-block h-2 w-2 rounded-xs bg-[var(--accent-primary)]" />
              <span>{student.availabilityBadge}</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)] uppercase">
              {student.location}
            </span>
          </motion.div>

          {/* Cipher-Decoded Monospace Engineering Eyebrow */}
          <p className="mb-3 font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-primary)] uppercase">
            <ScrambleText text={hero.eyebrow} immediate delayMs={40} durationMs={320} />
          </p>

          {/* Opposing Scroll-Scrubbed Display Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl lg:text-[4.15rem]">
            {hero.headlineLines.map((line, index) => (
              <motion.span
                key={line}
                style={isReduced ? undefined : { x: lineTransforms[index] ?? 0 }}
                className="block"
              >
                <RevealText
                  as="span"
                  immediate
                  splitWords
                  delay={0.1 + index * 0.09}
                  className={`block ${
                    index === hero.headlineLines.length - 1
                      ? 'text-[var(--accent-primary)]'
                      : ''
                  }`}
                >
                  {line}
                </RevealText>
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <RevealText
            as="p"
            immediate
            delay={0.34}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {hero.subheadline}
          </RevealText>

          {/* Primary & Secondary Magnetic CTAs */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              variant="primary"
              onClick={() => onNavigate('projects')}
              className="px-6 py-3.5"
            >
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => onNavigate('about')}
              className="px-6 py-3.5"
            >
              <Compass className="h-4 w-4 text-[var(--accent-primary)]" />
              {hero.secondaryCta}
            </MagneticButton>
          </motion.div>

          {/* Architectural Spec Strip */}
          <motion.div
            initial={isReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {hero.quickSpecs.map((spec, idx) => (
              <div key={spec.label} className="px-4 py-3.5">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  0{idx + 1} // {spec.label}
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {spec.value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual breathing room reserved for the CNC Chrome & Kinetic Blade Sculpture */}
        <div className="hidden lg:col-span-5 lg:block lg:min-h-[440px]" />
      </motion.div>

      {/* Bottom Scroll Cue */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)] sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
        <motion.span
          animate={isReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </button>
    </section>
  );
}
