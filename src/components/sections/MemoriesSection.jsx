import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Film,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { hasDarlingVideo, videoFilename } from 'virtual:media-manifest';
import { RibbonBow } from '../illustrations/KawaiiDecorations';
import './MemoriesSection.css';

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MemoriesSection({ onContinue }) {
  const playerContainerRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  const videoSrc = `${import.meta.env.BASE_URL}assets/videos/${encodeURIComponent(
    videoFilename || 'darling-video.mp4'
  )}`;
  const isVideoAvailable = hasDarlingVideo && !hasVideoError;

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || !isVideoAvailable) return;

    if (vid.paused || vid.ended) {
      vid.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      vid.pause();
    }
  };

  const handleVolumeChange = (e) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    const vid = videoRef.current;
    if (!vid) return;
    vid.volume = nextVol;
    if (nextVol === 0) {
      vid.muted = true;
      setIsMuted(true);
    } else if (vid.muted) {
      vid.muted = false;
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid || !isVideoAvailable) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      vid.volume = 0.7;
      setVolume(0.7);
    }
  };

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    const vid = videoRef.current;
    if (!vid || !isVideoAvailable) return;
    vid.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const toggleFullscreen = () => {
    const container = playerContainerRef.current;
    const vid = videoRef.current;
    if (!isVideoAvailable) return;

    if (document.fullscreenElement) {
      document.exitFullscreen?.();
      return;
    }

    if (container?.requestFullscreen) {
      container.requestFullscreen().catch(() => {
        vid?.requestFullscreen?.();
      });
    } else if (vid?.webkitEnterFullscreen) {
      vid.webkitEnterFullscreen();
    }
  };

  return (
    <motion.section
      className="section-stage memories-section"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45 }}
      aria-labelledby="memories-heading"
    >
      <div className="memories-container">
        <div className="memories-header-card kawaii-card">
          <RibbonBow size={52} className="memories-top-bow" />
          <h1 id="memories-heading" className="display-heading memories-title">
            A Little Piece of Our Memories&nbsp;💙
          </h1>
          <p className="handwritten-subtitle memories-subtitle">
            Every second holds a memory, and every memory reminds me how lucky I am to have you.
          </p>
        </div>

        {/* Dedicated Large Responsive Baby-Blue Glowing Video Player */}
        <div
          ref={playerContainerRef}
          className={`video-glow-frame ${isFullscreen ? 'is-fullscreen' : ''}`}
        >
          <div className="video-viewport">
            {isVideoAvailable ? (
              <>
                <video
                  ref={videoRef}
                  className="dedication-video-el"
                  src={videoSrc}
                  preload="metadata"
                  playsInline
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => {
                    setDuration(e.currentTarget.duration || 0);
                  }}
                  onVolumeChange={(e) => {
                    setVolume(e.currentTarget.volume);
                    setIsMuted(e.currentTarget.muted);
                  }}
                  onError={() => setHasVideoError(true)}
                  aria-label="Personal birthday memory video"
                />

                {!isPlaying && (
                  <motion.button
                    type="button"
                    className="video-big-play-btn"
                    onClick={togglePlay}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Play memory video"
                  >
                    <Play size={34} fill="currentColor" />
                  </motion.button>
                )}
              </>
            ) : (
              <div className="video-ready-placeholder">
                <div className="video-ready-icon">
                  <Film size={40} color="#387CA5" />
                </div>
                <h2 className="video-ready-title">Your Personal Video Goes Right Here 💙</h2>
                <p className="video-ready-text">
                  Add your full personal video file at{' '}
                  <code>public/assets/videos/darling-video.mp4</code> and it will appear right inside
                  this player with its complete original duration.
                </p>
              </div>
            )}
          </div>

          {/* Full Video Controls Bar */}
          <div className="video-controls-panel" role="group" aria-label="Video player controls">
            <button
              type="button"
              className="video-ctrl-btn"
              onClick={togglePlay}
              disabled={!isVideoAvailable}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <div className="video-progress-group">
              <input
                type="range"
                className="video-progress-slider"
                min={0}
                max={duration > 0 ? duration : 100}
                step="0.25"
                value={duration > 0 ? currentTime : 0}
                onChange={handleSeek}
                disabled={!isVideoAvailable || duration <= 0}
                aria-label="Video playback progress"
              />
              <span className="video-duration-readout">
                {formatDuration(currentTime)} / {formatDuration(duration)}
              </span>
            </div>

            <div className="video-right-controls">
              <div className="video-volume-group">
                <button
                  type="button"
                  className="video-ctrl-btn"
                  onClick={toggleMute}
                  disabled={!isVideoAvailable}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <input
                  type="range"
                  className="video-volume-slider"
                  min={0}
                  max={1}
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  disabled={!isVideoAvailable}
                  aria-label="Video volume"
                />
              </div>

              <button
                type="button"
                className="video-ctrl-btn"
                onClick={toggleFullscreen}
                disabled={!isVideoAvailable}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
              </button>
            </div>
          </div>
        </div>

        <div className="memories-footer-cta">
          <motion.button
            type="button"
            className="btn-pink"
            onClick={onContinue}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles size={18} />
            <span>Open Your Birthday Letter&nbsp;💌</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
