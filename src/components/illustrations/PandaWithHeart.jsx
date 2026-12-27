import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute kawaii panda holding a baby-blue heart with gentle bounce and heart pulse.
 */
export function PandaWithHeart({ className = '', size = 190, heartColor = '#A7D8F0' }) {
  return (
    <motion.div
      className={className}
      style={{ width: size, maxWidth: '100%', display: 'inline-block' }}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 230" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft shadow */}
        <ellipse cx="110" cy="214" rx="56" ry="10" fill="#A7D8F0" fillOpacity="0.45" />

        {/* Ears */}
        <motion.g
          animate={{ rotate: [0, -4, 0, 3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '110px', originY: '90px' }}
        >
          <circle cx="60" cy="54" r="22" fill="#2F3E4E" />
          <circle cx="60" cy="54" r="11" fill="#FFDCEB" fillOpacity="0.6" />
          <circle cx="160" cy="54" r="22" fill="#2F3E4E" />
          <circle cx="160" cy="54" r="11" fill="#FFDCEB" fillOpacity="0.6" />
        </motion.g>

        {/* Body */}
        <ellipse cx="110" cy="166" rx="54" ry="44" fill="#FFFFFF" stroke="#DDF3FF" strokeWidth="3" />
        {/* Panda shoulder stripe */}
        <path
          d="M61 154C75 140 145 140 159 154C155 166 140 169 110 169C80 169 65 166 61 154Z"
          fill="#2F3E4E"
        />

        {/* Little feet */}
        <ellipse cx="80" cy="202" rx="18" ry="12" fill="#2F3E4E" />
        <ellipse cx="80" cy="203" rx="8" ry="5" fill="#FFDCEB" fillOpacity="0.7" />
        <ellipse cx="140" cy="202" rx="18" ry="12" fill="#2F3E4E" />
        <ellipse cx="140" cy="203" rx="8" ry="5" fill="#FFDCEB" fillOpacity="0.7" />

        {/* Head */}
        <ellipse cx="110" cy="96" rx="60" ry="52" fill="#FFFFFF" stroke="#DDF3FF" strokeWidth="3" />

        {/* Little baby-blue bow on ear */}
        <g transform="translate(148, 34) rotate(14)">
          <path d="M0 10C-12 2 -14 18 0 12C14 18 12 2 0 10Z" fill="#A7D8F0" stroke="#387CA5" strokeWidth="1.8" />
          <circle cx="0" cy="11" r="3.5" fill="#FFDCEB" stroke="#387CA5" strokeWidth="1.5" />
        </g>

        {/* Eye patches */}
        <ellipse cx="83" cy="94" rx="16" ry="19" transform="rotate(-14 83 94)" fill="#2F3E4E" />
        <ellipse cx="137" cy="94" rx="16" ry="19" transform="rotate(14 137 94)" fill="#2F3E4E" />

        {/* Sparkling Eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4.2, times: [0, 0.9, 0.94, 0.98, 1], repeat: Infinity }}
          style={{ originY: '92px' }}
        >
          <circle cx="85" cy="92" r="5.5" fill="#FFFFFF" />
          <circle cx="87" cy="90" r="2.2" fill="#A7D8F0" />
          <circle cx="135" cy="92" r="5.5" fill="#FFFFFF" />
          <circle cx="133" cy="90" r="2.2" fill="#A7D8F0" />
        </motion.g>

        {/* Rosy cheeks */}
        <ellipse cx="67" cy="112" rx="10" ry="6" fill="#FFB8D2" fillOpacity="0.75" />
        <ellipse cx="153" cy="112" rx="10" ry="6" fill="#FFB8D2" fillOpacity="0.75" />

        {/* Nose & Kawaii smile */}
        <ellipse cx="110" cy="107" rx="6.5" ry="4.5" fill="#2F3E4E" />
        <path
          d="M101 114C104 119 109 119 110 113C111 119 116 119 119 114"
          stroke="#2F3E4E"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Paws holding heart */}
        <ellipse cx="76" cy="163" rx="15" ry="12" transform="rotate(-24 76 163)" fill="#2F3E4E" />
        <ellipse cx="144" cy="163" rx="15" ry="12" transform="rotate(24 144 163)" fill="#2F3E4E" />

        {/* Baby Blue Heart */}
        <motion.g
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '110px', originY: '166px' }}
        >
          <path
            d="M110 192C110 192 78 173 78 153C78 143.5 85.5 136 95 136C101.2 136 106.5 139.2 110 144C113.5 139.2 118.8 136 125 136C134.5 136 142 143.5 142 153C142 173 110 192 110 192Z"
            fill={heartColor}
            stroke="#387CA5"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M90 148C87 148 85 151 85 154"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}
