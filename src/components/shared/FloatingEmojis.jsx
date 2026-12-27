import React, { useMemo } from 'react';
import './FloatingEmojis.css';

const REQUIRED_EMOJIS = [
  '💋', '🤌', '🫶', '🥰', '😘', '🫂', '💕', '😍', '🤗', '🫠',
  '🤪', '😩', '😇', '🥹', '🤭', '😻', '😽', '🧿', '💙',
];

const EXTRA_PROMINENT_BLUE_HEARTS = ['💙', '💙', '💙', '💙', '💙', '💙', '💙'];

// Deterministic pseudo-random helper so particles stay stable across re-renders
function seededValue(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/**
 * Lightweight continuous floating emoji backdrop across every birthday section.
 * Strictly pointer-events: none so it never interferes with interactive elements.
 */
export function FloatingEmojis() {
  const particles = useMemo(() => {
    const pool = [...REQUIRED_EMOJIS, ...EXTRA_PROMINENT_BLUE_HEARTS];

    return pool.map((emoji, idx) => {
      const r1 = seededValue(idx + 1.13);
      const r2 = seededValue(idx + 7.41);
      const r3 = seededValue(idx + 13.79);
      const r4 = seededValue(idx + 21.07);
      const r5 = seededValue(idx + 31.53);

      const isBlueHeart = emoji === '💙';
      // ~35% drift sideways, ~65% float upward
      const isSideways = idx % 3 === 2;
      const sidewaysRight = idx % 2 === 0;

      const sizeRem = isBlueHeart
        ? 1.55 + r1 * 0.95 // 1.55rem – 2.5rem prominent blue hearts
        : 1.1 + r1 * 0.85; // 1.1rem – 1.95rem

      const duration = isSideways ? 16 + r2 * 9 : 13 + r2 * 9;
      const delay = -(r3 * duration);
      const peakOpacity = isBlueHeart ? 0.62 + r4 * 0.24 : 0.44 + r4 * 0.24;
      const rotStart = Math.round((r5 - 0.5) * 26);
      const rotEnd = Math.round(rotStart + (r1 - 0.5) * 32);

      return {
        id: `fe-${idx}`,
        emoji,
        isBlueHeart,
        mode: isSideways ? (sidewaysRight ? 'side-right' : 'side-left') : 'up',
        left: `${Math.round(4 + r2 * 90)}%`,
        top: `${Math.round(8 + r3 * 80)}%`,
        size: `${sizeRem.toFixed(2)}rem`,
        duration: `${duration.toFixed(1)}s`,
        delay: `${delay.toFixed(1)}s`,
        peakOpacity: peakOpacity.toFixed(2),
        swayX: `${Math.round((r4 - 0.5) * 70)}px`,
        waveY: `${Math.round((r5 - 0.5) * 56)}px`,
        rotStart: `${rotStart}deg`,
        rotEnd: `${rotEnd}deg`,
      };
    });
  }, []);

  return (
    <div className="floating-emojis-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`floating-emoji-item is-${p.mode} ${p.isBlueHeart ? 'is-blue-heart' : ''}`}
          style={{
            left: p.mode === 'up' ? p.left : undefined,
            top: p.mode !== 'up' ? p.top : undefined,
            fontSize: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
            '--peak-opacity': p.peakOpacity,
            '--sway-x': p.swayX,
            '--wave-y': p.waveY,
            '--rot-start': p.rotStart,
            '--rot-end': p.rotEnd,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
