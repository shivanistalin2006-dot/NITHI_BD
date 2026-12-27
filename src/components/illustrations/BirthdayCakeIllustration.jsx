import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute pastel-blue birthday cake illustration with flickering candles (used in Section 2).
 */
export function BirthdayCakeIllustration({ size = 210 }) {
  return (
    <motion.div
      style={{ width: size, maxWidth: '100%', display: 'inline-block' }}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 16 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 230" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Plate shadow & plate */}
        <ellipse cx="120" cy="206" rx="92" ry="15" fill="#A7D8F0" fillOpacity="0.4" />
        <ellipse cx="120" cy="198" rx="84" ry="14" fill="#FFFFFF" stroke="#A7D8F0" strokeWidth="3" />

        {/* Bottom cake tier */}
        <rect x="48" y="138" width="144" height="58" rx="18" fill="#A7D8F0" stroke="#387CA5" strokeWidth="2.5" />
        {/* Bottom frosting drips */}
        <path
          d="M48 152C48 143 56 138 66 138H174C184 138 192 143 192 152C192 159 183 163 177 156C172 151 165 166 156 161C148 157 142 167 132 161C124 156 116 168 106 161C97 155 90 166 80 160C71 154 64 163 55 157C50 154 48 154 48 152Z"
          fill="#FFFFFF"
        />

        {/* Top cake tier */}
        <rect x="70" y="92" width="100" height="50" rx="16" fill="#DDF3FF" stroke="#387CA5" strokeWidth="2.5" />
        {/* Top pink frosting */}
        <path
          d="M70 105C70 96 78 92 88 92H152C162 92 170 96 170 105C170 112 162 115 156 109C150 104 143 116 135 111C127 106 121 116 112 111C103 105 97 115 88 110C80 106 75 113 70 105Z"
          fill="#FFDCEB"
        />

        {/* Cute kawaii face on bottom tier */}
        <circle cx="96" cy="175" r="4" fill="#387CA5" />
        <circle cx="144" cy="175" r="4" fill="#387CA5" />
        <ellipse cx="86" cy="181" rx="5.5" ry="3.5" fill="#FFB8D2" fillOpacity="0.85" />
        <ellipse cx="154" cy="181" rx="5.5" ry="3.5" fill="#FFB8D2" fillOpacity="0.85" />
        <path d="M113 177C116 182 124 182 127 177" stroke="#387CA5" strokeWidth="2.6" strokeLinecap="round" />

        {/* Sprinkles */}
        <circle cx="92" cy="126" r="3" fill="#E9E0FF" />
        <circle cx="120" cy="129" r="3" fill="#FFDCEB" />
        <circle cx="148" cy="126" r="3" fill="#A7D8F0" />

        {/* Three Candles */}
        {[92, 120, 148].map((cx, index) => (
          <g key={cx}>
            <rect
              x={cx - 5}
              y={54}
              width="10"
              height="38"
              rx="4"
              fill={index === 1 ? '#FFDCEB' : '#FFFFFF'}
              stroke="#387CA5"
              strokeWidth="2"
            />
            <line x1={cx} y1="54" x2={cx} y2="48" stroke="#387CA5" strokeWidth="2" strokeLinecap="round" />
            {/* Animated flame */}
            <motion.path
              d={`M${cx} 28C${cx + 7} 36 ${cx + 6} 47 ${cx} 47C${cx - 6} 47 ${cx - 7} 36 ${cx} 28Z`}
              fill="#FFD166"
              stroke="#F79D42"
              strokeWidth="1.2"
              animate={{
                scaleY: [1, 1.15, 0.94, 1],
                scaleX: [1, 0.92, 1.08, 1],
                rotate: [-3, 4, -2, 0],
              }}
              transition={{
                duration: 0.9 + index * 0.15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ originX: `${cx}px`, originY: '47px' }}
            />
            <circle cx={cx} cy="40" r="2.6" fill="#FFF7D6" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
