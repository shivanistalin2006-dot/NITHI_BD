import React from 'react';
import { motion } from 'framer-motion';
import { DreamyCloud } from '../illustrations/KawaiiDecorations';
import './AmbientBackdrop.css';

const FLOATING_HEARTS = [
  { id: 'h1', left: '7%', top: '18%', size: 22, color: '#A7D8F0', delay: 0, duration: 5.5 },
  { id: 'h2', left: '88%', top: '14%', size: 20, color: '#FFDCEB', delay: 1.2, duration: 6.2 },
  { id: 'h3', left: '16%', top: '76%', size: 18, color: '#FFDCEB', delay: 0.8, duration: 5.8 },
  { id: 'h4', left: '82%', top: '72%', size: 24, color: '#A7D8F0', delay: 2.1, duration: 6.4 },
  { id: 'h5', left: '50%', top: '10%', size: 16, color: '#E9E0FF', delay: 1.7, duration: 5.0 },
  { id: 'h6', left: '92%', top: '46%', size: 17, color: '#A7D8F0', delay: 0.4, duration: 6.8 },
];

const SPARKLE_STARS = [
  { id: 's1', left: '12%', top: '34%', size: 14, delay: 0.2 },
  { id: 's2', left: '24%', top: '14%', size: 12, delay: 1.1 },
  { id: 's3', left: '76%', top: '26%', size: 15, delay: 0.6 },
  { id: 's4', left: '86%', top: '60%', size: 13, delay: 1.5 },
  { id: 's5', left: '14%', top: '58%', size: 11, delay: 2.0 },
  { id: 's6', left: '64%', top: '82%', size: 14, delay: 0.9 },
  { id: 's7', left: '36%', top: '86%', size: 12, delay: 1.8 },
  { id: 's8', left: '72%', top: '12%', size: 11, delay: 2.4 },
];

const CLOUDS = [
  { id: 'c1', left: '3%', top: '8%', width: 130, duration: 9, delay: 0 },
  { id: 'c2', left: '74%', top: '6%', width: 150, duration: 11, delay: 1.4 },
  { id: 'c3', left: '4%', top: '68%', width: 115, duration: 10, delay: 2.2 },
  { id: 'c4', left: '79%', top: '76%', width: 135, duration: 12, delay: 0.7 },
];

/**
 * Dreamy sky backdrop with clouds, floating pastel hearts, and twinkling sparkles.
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      {CLOUDS.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="ambient-cloud"
          style={{ left: cloud.left, top: cloud.top }}
          animate={{ x: [0, 14, 0], y: [0, -6, 0] }}
          transition={{
            duration: cloud.duration,
            delay: cloud.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <DreamyCloud width={cloud.width} opacity={0.78} />
        </motion.div>
      ))}

      {FLOATING_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          className="ambient-heart"
          style={{ left: heart.left, top: heart.top }}
          animate={{
            y: [0, -18, 0],
            rotate: [-6, 6, -6],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20.5C12 20.5 3.5 15 3.5 8.8C3.5 5.8 5.9 3.5 8.8 3.5C10.5 3.5 11.4 4.3 12 5.4C12.6 4.3 13.5 3.5 15.2 3.5C18.1 3.5 20.5 5.8 20.5 8.8C20.5 15 12 20.5 12 20.5Z"
              fill={heart.color}
              stroke="#387CA5"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>
      ))}

      {SPARKLE_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="ambient-star"
          style={{ left: star.left, top: star.top }}
          animate={{
            opacity: [0.35, 1, 0.35],
            scale: [0.75, 1.2, 0.75],
            rotate: [0, 20, 0],
          }}
          transition={{
            duration: 3.2,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              fill="#FFFFFF"
              stroke="#A7D8F0"
              strokeWidth="1.4"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
