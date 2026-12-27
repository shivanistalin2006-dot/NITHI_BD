import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute kawaii baby penguin holding a heart with flapping flippers.
 */
export function PenguinWithHeart({ className = '', size = 185, heartColor = '#FFDCEB' }) {
  return (
    <motion.div
      className={className}
      style={{ width: size, maxWidth: '100%', display: 'inline-block' }}
      animate={{ y: [0, -9, 0] }}
      transition={{ duration: 3.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 230" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft shadow */}
        <ellipse cx="110" cy="214" rx="54" ry="10" fill="#A7D8F0" fillOpacity="0.45" />

        {/* Little webbed feet */}
        <ellipse cx="86" cy="204" rx="16" ry="9" fill="#FFCA7A" stroke="#E8A24A" strokeWidth="1.5" />
        <ellipse cx="134" cy="204" rx="16" ry="9" fill="#FFCA7A" stroke="#E8A24A" strokeWidth="1.5" />

        {/* Flippers */}
        <motion.ellipse
          cx="52"
          cy="146"
          rx="16"
          ry="34"
          transform="rotate(24 52 146)"
          fill="#62A5CB"
          stroke="#387CA5"
          strokeWidth="2.2"
          animate={{ rotate: [24, 15, 24] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '64px', originY: '124px' }}
        />
        <motion.ellipse
          cx="168"
          cy="146"
          rx="16"
          ry="34"
          transform="rotate(-24 168 146)"
          fill="#62A5CB"
          stroke="#387CA5"
          strokeWidth="2.2"
          animate={{ rotate: [-24, -15, -24] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '156px', originY: '124px' }}
        />

        {/* Chubby body */}
        <ellipse cx="110" cy="134" rx="58" ry="68" fill="#6AAED3" stroke="#387CA5" strokeWidth="2.5" />

        {/* Cute head tuft */}
        <path
          d="M104 66C101 55 109 50 112 61C117 52 124 58 117 67"
          fill="#6AAED3"
          stroke="#387CA5"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* White heart-shaped face & belly */}
        <path
          d="M110 88C95 75 68 82 68 106C68 121 76 130 76 144C76 174 91 190 110 190C129 190 144 174 144 144C144 130 152 121 152 106C152 82 125 75 110 88Z"
          fill="#FFFFFF"
        />

        {/* Eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.8, times: [0, 0.88, 0.92, 0.96, 1], repeat: Infinity }}
          style={{ originY: '104px' }}
        >
          <circle cx="88" cy="105" r="7" fill="#283B4A" />
          <circle cx="90.5" cy="102.5" r="2.6" fill="#FFFFFF" />
          <circle cx="132" cy="105" r="7" fill="#283B4A" />
          <circle cx="134.5" cy="102.5" r="2.6" fill="#FFFFFF" />
        </motion.g>

        {/* Rosy cheeks */}
        <ellipse cx="75" cy="116" rx="8.5" ry="5.5" fill="#FFB8D2" fillOpacity="0.8" />
        <ellipse cx="145" cy="116" rx="8.5" ry="5.5" fill="#FFB8D2" fillOpacity="0.8" />

        {/* Cute beak */}
        <path
          d="M101 112C101 108 119 108 119 112C119 117 113 122 110 122C107 122 101 117 101 112Z"
          fill="#FFCA7A"
          stroke="#E59A3E"
          strokeWidth="1.8"
        />

        {/* Little scarf / collar bow */}
        <path
          d="M84 131C97 137 123 137 136 131"
          stroke="#A7D8F0"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Heart held by penguin */}
        <motion.g
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.9, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '110px', originY: '166px' }}
        >
          <path
            d="M110 190C110 190 80 172 80 153C80 144 87 137 96 137C102 137 106.8 140 110 144.5C113.2 140 118 137 124 137C133 137 140 144 140 153C140 172 110 190 110 190Z"
            fill={heartColor}
            stroke="#E8749E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M91 148C88.5 148 86.5 150.5 86.5 153.5"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}
