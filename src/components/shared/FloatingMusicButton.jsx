import React from 'react';
import { motion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';
import './FloatingMusicButton.css';

/**
 * Cute floating music dock visible across all sections.
 * Provides one-tap On/Off toggle and a touch-friendly volume slider.
 */
export function FloatingMusicButton({
  isPlaying,
  isMuted,
  hasStarted,
  volume,
  onToggle,
  onVolumeChange,
}) {
  const isActive = isPlaying && !isMuted && volume > 0;
  const toggleLabel = isActive ? 'On' : hasStarted ? 'Off' : 'Play';
  const toggleAriaLabel = isActive
    ? 'Turn background music off'
    : 'Turn background music on';

  return (
    <motion.div
      className={`floating-music-dock ${isActive ? 'is-playing' : 'is-muted'}`}
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      role="region"
      aria-label="Background music controls"
    >
      <button
        type="button"
        className="floating-music-toggle-btn"
        onClick={onToggle}
        aria-pressed={isActive}
        aria-label={toggleAriaLabel}
        title={toggleAriaLabel}
      >
        <span
          className={`floating-music-icon-wrap ${isActive ? 'is-bouncing' : ''}`}
          aria-hidden="true"
        >
          <Music size={16} />
        </span>
        <span className="floating-music-label">{toggleLabel}</span>
      </button>

      <div className="floating-music-divider" aria-hidden="true" />

      <div className="floating-music-volume-wrap">
        <span className="floating-music-sound-icon" aria-hidden="true">
          {isActive ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </span>
        <input
          type="range"
          className="floating-music-slider"
          min={0}
          max={1}
          step={0.05}
          value={isActive ? volume : 0}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="Adjust background music volume"
        />
        <span className="floating-music-percent" aria-hidden="true">
          {Math.round((isActive ? volume : 0) * 100)}%
        </span>
      </div>
    </motion.div>
  );
}
