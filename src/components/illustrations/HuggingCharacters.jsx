import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated hugging panda and baby penguin illustration for the Final Surprise.
 */
export function HuggingCharacters({ size = 290 }) {
  return (
    <motion.div
      style={{ width: size, maxWidth: '100%', display: 'inline-block' }}
      animate={{ scale: [1, 1.025, 1], rotate: [0, -1, 1, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 320 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft aura */}
        <ellipse cx="160" cy="222" rx="112" ry="14" fill="#A7D8F0" fillOpacity="0.45" />

        {/* Pulsing big heart above them */}
        <motion.g
          animate={{ y: [0, -8, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '160px', originY: '42px' }}
        >
          <path
            d="M160 66C160 66 132 49 132 32C132 23.5 138.8 17 147 17C152.5 17 157.2 19.8 160 24C162.8 19.8 167.5 17 173 17C181.2 17 188 23.5 188 32C188 49 160 66 160 66Z"
            fill="#FFDCEB"
            stroke="#E8749E"
            strokeWidth="2.4"
          />
          <path
            d="M142 27C140 27 138.5 29 138.5 31.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Sparkles */}
        <motion.path
          d="M66 56L69 64L77 67L69 70L66 78L63 70L55 67L63 64Z"
          fill="#A7D8F0"
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ originX: '66px', originY: '67px' }}
        />
        <motion.path
          d="M254 58L257 65L264 68L257 71L254 78L251 71L244 68L251 65Z"
          fill="#FFDCEB"
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 2.4, delay: 0.7, repeat: Infinity }}
          style={{ originX: '254px', originY: '68px' }}
        />

        {/* PANDA (left, leaning in warmly) */}
        <g transform="translate(8, 12)">
          <circle cx="72" cy="64" r="19" fill="#2F3E4E" />
          <circle cx="144" cy="60" r="19" fill="#2F3E4E" />
          {/* Panda body */}
          <ellipse cx="110" cy="164" rx="48" ry="44" fill="#FFFFFF" stroke="#DDF3FF" strokeWidth="2.8" />
          <path d="M67 153C84 140 138 140 154 153C148 164 132 167 110 167C88 167 72 164 67 153Z" fill="#2F3E4E" />
          {/* Panda feet */}
          <ellipse cx="88" cy="202" rx="16" ry="10" fill="#2F3E4E" />
          <ellipse cx="132" cy="202" rx="16" ry="10" fill="#2F3E4E" />
          {/* Panda head tilted slightly toward penguin */}
          <g transform="rotate(7 110 100)">
            <ellipse cx="110" cy="100" rx="52" ry="46" fill="#FFFFFF" stroke="#DDF3FF" strokeWidth="2.8" />
            <ellipse cx="88" cy="99" rx="13" ry="16" transform="rotate(-12 88 99)" fill="#2F3E4E" />
            <ellipse cx="132" cy="99" rx="13" ry="16" transform="rotate(12 132 99)" fill="#2F3E4E" />
            {/* Happy closed squinty eyes */}
            <path d="M82 99C85 93 91 93 94 99" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M126 99C129 93 135 93 138 99" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="75" cy="115" rx="9" ry="5.5" fill="#FFB8D2" fillOpacity="0.8" />
            <ellipse cx="145" cy="115" rx="9" ry="5.5" fill="#FFB8D2" fillOpacity="0.8" />
            <ellipse cx="110" cy="111" rx="5.5" ry="4" fill="#2F3E4E" />
            <path d="M103 118C106 122 110 121 110 116C110 121 114 122 117 118" stroke="#2F3E4E" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>

        {/* PENGUIN (right, snuggled into panda) */}
        <g transform="translate(8, 12)">
          {/* Penguin feet */}
          <ellipse cx="182" cy="204" rx="15" ry="9" fill="#FFCA7A" />
          <ellipse cx="222" cy="204" rx="15" ry="9" fill="#FFCA7A" />
          {/* Penguin body tilted slightly toward panda */}
          <g transform="rotate(-6 200 148)">
            <ellipse cx="202" cy="146" rx="48" ry="56" fill="#6AAED3" stroke="#387CA5" strokeWidth="2.5" />
            <path
              d="M202 104C190 93 167 99 167 118C167 131 173 138 173 150C173 176 186 191 202 191C218 191 231 176 231 150C231 138 237 131 237 118C237 99 214 93 202 104Z"
              fill="#FFFFFF"
            />
            {/* Happy closed squinty eyes */}
            <path d="M178 122C181 116 188 116 191 122" stroke="#283B4A" strokeWidth="3" strokeLinecap="round" />
            <path d="M213 122C216 116 223 116 226 122" stroke="#283B4A" strokeWidth="3" strokeLinecap="round" />
            {/* Rosy cheeks */}
            <ellipse cx="173" cy="131" rx="8" ry="5" fill="#FFB8D2" fillOpacity="0.85" />
            <ellipse cx="231" cy="131" rx="8" ry="5" fill="#FFB8D2" fillOpacity="0.85" />
            {/* Beak */}
            <path d="M194 128C194 124 210 124 210 128C210 133 205 137 202 137C199 137 194 133 194 128Z" fill="#FFCA7A" />
            {/* Cute pink bow on penguin */}
            <path d="M217 94C208 88 206 100 217 96C228 100 226 88 217 94Z" fill="#FFDCEB" stroke="#E8749E" strokeWidth="1.6" />
          </g>
        </g>

        {/* Hugging arms overlapping gently */}
        <motion.ellipse
          cx="166"
          cy="168"
          rx="26"
          ry="13"
          transform="rotate(-12 166 168)"
          fill="#2F3E4E"
          animate={{ scaleX: [1, 1.05, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '142px', originY: '168px' }}
        />
        <motion.ellipse
          cx="164"
          cy="180"
          rx="22"
          ry="11"
          transform="rotate(14 164 180)"
          fill="#62A5CB"
          stroke="#387CA5"
          strokeWidth="2"
          animate={{ scaleX: [1, 1.05, 1] }}
          transition={{ duration: 2.6, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '188px', originY: '180px' }}
        />
      </svg>
    </motion.div>
  );
}
