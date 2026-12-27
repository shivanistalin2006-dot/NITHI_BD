import React from 'react';
import { motion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';
import './FloatingMusicButton.css';

/**
 * Cute floating music control button visible across all sections.
 * Displays music and sound/mute icons and lets the user toggle background music anytime.
 */
export function FloatingMusicButton({
  isPlaying,
  isMuted,
  hasStarted,
  onToggle,
}) {
  const isActive = isPlaying && !isMuted;
  const label = isActive ? 'Music On' : hasStarted ? 'Muted' : 'Music';
  const ariaLabel = isActive
    ? 'Mute background music'
    : 'Play background music';

  return (
    <motion.button
      type="button"
      className={`floating-music-btn ${isActive ? 'is-playing' : 'is-muted'}`}
      onClick={onToggle}
      aria-pressed={isActive}
      aria-label={ariaLabel}
      title={ariaLabel}
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className={`floating-music-icon-wrap ${isActive ? 'is-bouncing' : ''}`} aria-hidden="true">
        <Music size={17} />
      </span>
      <span className="floating-music-label">{label}</span>
      <span className="floating-music-mute-icon" aria-hidden="true">
        {isActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </span>
    </motion.button>
  );
}
