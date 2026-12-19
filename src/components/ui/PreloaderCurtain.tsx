import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioConfig } from '../../data/portfolio';
import { useMotionPreference } from '../../hooks/useMotionPreference';

/**
 * Minimal architectural shutter curtain reveal.
 * Splits cleanly once WebGL or fallback mounts (under 500ms) with zero fake percentage counters.
 */
export function PreloaderCurtain({ ready }: { ready: boolean }) {
  const { isReduced } = useMotionPreference();
  const [dismissed, setDismissed] = useState(isReduced);

  useEffect(() => {
    if (isReduced || dismissed) return;
    const minTimer = window.setTimeout(
      () => setDismissed(true),
      ready ? 320 : 620,
    );
    return () => window.clearTimeout(minTimer);
  }, [dismissed, isReduced, ready]);

  if (isReduced) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-[90] flex flex-col overflow-hidden"
        >
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-1 items-end justify-center border-b border-[var(--border-strong)] bg-[var(--bg-canvas)] pb-4"
          >
            <span className="font-mono text-xs tracking-[0.35em] text-[var(--text-muted)] uppercase">
              {portfolioConfig.student.initials} — SYS.2026
            </span>
          </motion.div>

          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 bg-[var(--bg-canvas)]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
