import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { HuggingCharacters } from '../illustrations/HuggingCharacters';
import { RibbonBow } from '../illustrations/KawaiiDecorations';
import { launchGrandCelebrationConfetti } from '../../utils/confettiHelpers';
import './FinalSurpriseSection.css';

const KISS_RAIN_PARTICLES = [
  { id: 'k1', symbol: '💋', left: '5%', duration: 6.4, delay: 0.1, size: '1.45rem' },
  { id: 'k2', symbol: '💙', left: '12%', duration: 7.2, delay: 1.4, size: '1.25rem' },
  { id: 'k3', symbol: '💋', left: '20%', duration: 6.8, delay: 2.3, size: '1.55rem' },
  { id: 'k4', symbol: '💗', left: '29%', duration: 7.6, delay: 0.6, size: '1.25rem' },
  { id: 'k5', symbol: '💋', left: '38%', duration: 6.2, delay: 3.1, size: '1.35rem' },
  { id: 'k6', symbol: '✨', left: '47%', duration: 7.1, delay: 1.9, size: '1.15rem' },
  { id: 'k7', symbol: '💋', left: '55%', duration: 6.5, delay: 0.4, size: '1.5rem' },
  { id: 'k8', symbol: '💙', left: '64%', duration: 7.4, delay: 2.8, size: '1.3rem' },
  { id: 'k9', symbol: '💋', left: '72%', duration: 6.9, delay: 1.1, size: '1.45rem' },
  { id: 'k10', symbol: '🫂', left: '80%', duration: 7.8, delay: 3.5, size: '1.3rem' },
  { id: 'k11', symbol: '💋', left: '88%', duration: 6.3, delay: 0.9, size: '1.5rem' },
  { id: 'k12', symbol: '💗', left: '94%', duration: 7.3, delay: 2.1, size: '1.25rem' },
];

const RISING_HEARTS = [
  { id: 'rh1', left: '14%', symbol: '💙', delay: 0.2 },
  { id: 'rh2', left: '28%', symbol: '💗', delay: 1.1 },
  { id: 'rh3', left: '70%', symbol: '💙', delay: 0.7 },
  { id: 'rh4', left: '84%', symbol: '💕', delay: 1.7 },
];

export function FinalSurpriseSection({ onReplay }) {
  useEffect(() => {
    launchGrandCelebrationConfetti();
  }, []);

  return (
    <motion.section
      className="section-stage final-section"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      aria-labelledby="final-heading"
    >
      {/* Continuous Gentle Kiss Rain Layer */}
      <div className="kiss-rain-layer" aria-hidden="true">
        {KISS_RAIN_PARTICLES.map((p) => (
          <span
            key={p.id}
            className="kiss-rain-drop"
            style={{
              left: p.left,
              fontSize: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `-${p.delay}s`,
            }}
          >
            {p.symbol}
          </span>
        ))}
      </div>

      {/* Floating Rising Heart Particles */}
      <div className="rising-hearts-layer" aria-hidden="true">
        {RISING_HEARTS.map((h) => (
          <motion.span
            key={h.id}
            className="rising-heart-item"
            style={{ left: h.left }}
            animate={{ y: [0, -140], opacity: [0, 0.85, 0] }}
            transition={{
              duration: 5.5,
              delay: h.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            {h.symbol}
          </motion.span>
        ))}
      </div>

      <div className="kawaii-card final-card">
        <div className="final-top-bow" aria-hidden="true">
          <RibbonBow size={60} color="#FFDCEB" stroke="#C84D7B" />
        </div>

        <motion.p
          className="final-from-line"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          FROM SHIVS TO MY CONSTANT DARLING 💙
        </motion.p>

        <motion.h1
          id="final-heading"
          className="display-heading final-love-heading"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          LOVE YOU FOREVER!
        </motion.h1>

        <motion.p
          className="handwritten-subtitle final-hugs-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Lots and lots of hugs and a million kisses! 🫂💋
        </motion.p>

        <div className="final-hug-illustration">
          <HuggingCharacters size={275} />
        </div>

        <div className="final-message-box">
          <p>Distance means nothing when someone means everything.</p>
          <p>No matter how many miles are between us, you&apos;ll always be my constant.</p>
          <p>
            Here&apos;s to us, to every memory we&apos;ve made and to all the memories still
            waiting for us.
          </p>
          <p className="final-screaming-love">
            LOVE YOU AND MISS YOU LIKE CRAZY, DARLING! 💋💙
          </p>
        </div>

        <div className="final-actions-row">
          <motion.button
            type="button"
            className="btn-pink"
            onClick={() => launchGrandCelebrationConfetti()}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles size={18} />
            <span>Send More Kisses &amp; Confetti 💋</span>
          </motion.button>

          <button
            type="button"
            className="btn-soft"
            onClick={onReplay}
          >
            <RotateCcw size={16} />
            <span>Replay Birthday Journey</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
