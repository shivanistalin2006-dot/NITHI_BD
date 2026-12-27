import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BirthdayCakeIllustration } from '../illustrations/BirthdayCakeIllustration';
import { launchBirthdayConfetti } from '../../utils/confettiHelpers';
import './BirthdayWishSection.css';

const WISH_DURATION_MS = 5000;

const BALLOONS = [
  { id: 'b1', left: '8%', color: '#A7D8F0', delay: 0, duration: 4.5 },
  { id: 'b2', left: '22%', color: '#FFDCEB', delay: 0.4, duration: 4.9 },
  { id: 'b3', left: '78%', color: '#E9E0FF', delay: 0.2, duration: 4.7 },
  { id: 'b4', left: '90%', color: '#A7D8F0', delay: 0.6, duration: 5.1 },
];

export function BirthdayWishSection({ onWishComplete }) {
  useEffect(() => {
    launchBirthdayConfetti();

    const timerId = window.setTimeout(() => {
      onWishComplete();
    }, WISH_DURATION_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [onWishComplete]);

  return (
    <motion.section
      className="section-stage wish-section"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      aria-labelledby="wish-heading"
    >
      {/* Floating Pastel Balloons */}
      <div className="wish-balloons-layer" aria-hidden="true">
        {BALLOONS.map((balloon) => (
          <motion.div
            key={balloon.id}
            className="wish-balloon"
            style={{ left: balloon.left }}
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: [-15, -35, -18], opacity: 0.92 }}
            transition={{
              y: { duration: balloon.duration, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.7, delay: balloon.delay },
            }}
          >
            <svg width="56" height="96" viewBox="0 0 60 105" fill="none">
              <ellipse
                cx="30"
                cy="32"
                rx="22"
                ry="27"
                fill={balloon.color}
                stroke="#387CA5"
                strokeOpacity="0.4"
                strokeWidth="2"
              />
              <ellipse cx="22" cy="22" rx="5" ry="9" transform="rotate(-22 22 22)" fill="#FFFFFF" fillOpacity="0.65" />
              <path d="M27 59L33 59L30 63Z" fill={balloon.color} />
              <path
                d="M30 63C25 73 35 83 28 93C25 97 29 101 31 104"
                stroke="#387CA5"
                strokeOpacity="0.55"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="kawaii-card wish-card">
        <div className="wish-floating-hearts" aria-hidden="true">
          <motion.span
            animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            💙
          </motion.span>
          <motion.span
            animate={{ y: [0, -12, 0], scale: [1, 1.18, 1] }}
            transition={{ duration: 2.2, delay: 0.3, repeat: Infinity }}
          >
            ✨
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0], rotate: [8, -8, 8] }}
            transition={{ duration: 2.6, delay: 0.6, repeat: Infinity }}
          >
            💗
          </motion.span>
        </div>

        <motion.h1
          id="wish-heading"
          className="display-heading wish-title"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Happiest Birthday, My Darling! 🎂
        </motion.h1>

        <motion.p
          className="handwritten-subtitle wish-subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
        >
          Today is all about you, my favourite human!
        </motion.p>

        <div className="wish-cake-wrap">
          <BirthdayCakeIllustration size={205} />
        </div>

        <div className="wish-timer-wrap" aria-label="Transitioning to cake cutting in 5 seconds">
          <span className="wish-timer-label">Bringing out your birthday cake... ✨</span>
          <div className="wish-timer-track">
            <motion.div
              className="wish-timer-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: WISH_DURATION_MS / 1000, ease: 'linear' }}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
