import React from 'react';

/**
 * Cute pastel ribbon bow for cards, certificates, and photo frames.
 */
export function RibbonBow({ color = '#A7D8F0', stroke = '#387CA5', size = 44, className = '' }) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 64 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left & right ribbons */}
      <path d="M28 24L16 40L24 38L30 27Z" fill={color} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d="M36 24L48 40L40 38L34 27Z" fill={color} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {/* Loops */}
      <path
        d="M30 20C14 4 4 14 8 24C12 32 25 28 30 22Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M34 20C50 4 60 14 56 24C52 32 39 28 34 22Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Center knot */}
      <rect x="27" y="15" width="10" height="12" rx="5" fill="#FFDCEB" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

/**
 * Fluffy kawaii cloud SVG.
 */
export function DreamyCloud({ width = 130, opacity = 0.75, className = '' }) {
  return (
    <svg
      width={width}
      viewBox="0 0 160 80"
      fill="none"
      style={{ opacity }}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M34 66H126C141 66 151 56 151 44C151 33 142 24 130 24C127 12 115 4 100 4C87 4 76 11 71 21C67 18 62 17 56 17C42 17 31 28 31 41C20 42 12 49 12 56C12 62 20 66 34 66Z"
        fill="#FFFFFF"
      />
      <path
        d="M34 66H126C141 66 151 56 151 44C151 33 142 24 130 24C127 12 115 4 100 4C87 4 76 11 71 21C67 18 62 17 56 17C42 17 31 28 31 41C20 42 12 49 12 56C12 62 20 66 34 66Z"
        stroke="#DDF3FF"
        strokeWidth="2.5"
      />
    </svg>
  );
}
