import React, { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Utensils } from 'lucide-react';
import { launchBirthdayConfetti } from '../../utils/confettiHelpers';
import './CakeCuttingSection.css';

const CUT_THRESHOLD = 100;

export function CakeCuttingSection({ isCut, onCakeCut, onContinue }) {
  const stageRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [knifePos, setKnifePos] = useState({ x: 78, y: 22 }); // % inside cake stage
  const [cutProgress, setCutProgress] = useState(isCut ? 100 : 0);
  const cutProgressRef = useRef(isCut ? 100 : 0);
  const sliceTrackerRef = useRef({
    minX: null,
    maxX: null,
    minY: null,
    maxY: null,
  });

  const triggerCutCelebration = useCallback(() => {
    if (isCut) return;
    setIsDragging(false);
    cutProgressRef.current = CUT_THRESHOLD;
    setCutProgress(CUT_THRESHOLD);
    launchBirthdayConfetti();
    onCakeCut();
  }, [isCut, onCakeCut]);

  const updateKnifeFromPointer = useCallback(
    (clientX, clientY) => {
      const stage = stageRef.current;
      if (!stage || isCut) return;

      const rect = stage.getBoundingClientRect();
      const pctX = Math.max(6, Math.min(94, ((clientX - rect.left) / rect.width) * 100));
      const pctY = Math.max(8, Math.min(92, ((clientY - rect.top) / rect.height) * 100));

      setKnifePos({ x: pctX, y: pctY });

      // Cake cutting zone roughly sits around center X: 28%-72%, Y: 36%-82%
      const inCakeCutBox = pctX >= 28 && pctX <= 72 && pctY >= 34 && pctY <= 84;
      if (inCakeCutBox) {
        const tracker = sliceTrackerRef.current;
        tracker.minX = tracker.minX === null ? pctX : Math.min(tracker.minX, pctX);
        tracker.maxX = tracker.maxX === null ? pctX : Math.max(tracker.maxX, pctX);

        // Near horizontal center (38%-62%) allows vertical downward slicing too
        if (pctX >= 37 && pctX <= 63) {
          tracker.minY = tracker.minY === null ? pctY : Math.min(tracker.minY, pctY);
          tracker.maxY = tracker.maxY === null ? pctY : Math.max(tracker.maxY, pctY);
        }

        const horizSpan = tracker.maxX - tracker.minX;
        const vertSpan = tracker.maxY !== null && tracker.minY !== null ? tracker.maxY - tracker.minY : 0;

        // Either 22% horizontal sweep across center OR 24% vertical slice down the center completes the cut!
        const nextProgress = Math.min(
          CUT_THRESHOLD,
          Math.round(Math.max((horizSpan / 22) * 100, (vertSpan / 24) * 100))
        );

        const updated = Math.max(cutProgressRef.current, nextProgress);
        if (updated !== cutProgressRef.current) {
          cutProgressRef.current = updated;
          setCutProgress(updated);
          if (updated >= CUT_THRESHOLD) {
            triggerCutCelebration();
          }
        }
      }
    },
    [isCut, triggerCutCelebration]
  );

  const handlePointerDown = (e) => {
    if (isCut) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    updateKnifeFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || isCut) return;
    updateKnifeFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setIsDragging(false);
  };

  return (
    <motion.section
      className="section-stage cake-section"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45 }}
      aria-labelledby="cake-heading"
    >
      <div className="kawaii-card cake-card">
        <h1 id="cake-heading" className="display-heading cake-title">
          Let&apos;s Cut Your Birthday Cake! 🎂
        </h1>
        <p className="handwritten-subtitle cake-subtitle">Make a wish, Darling!</p>

        {!isCut && (
          <div className="cake-instruction-pill">
            <Sparkles size={15} />
            <span>Drag the cute knife across the cake (or tap Cut the Cake below)</span>
          </div>
        )}

        {/* Interactive Cake & Knife Stage */}
        <div
          ref={stageRef}
          className={`cake-interactive-stage ${isCut ? 'is-cut' : ''} ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="region"
          aria-label="Interactive birthday cake cutting area"
        >
          {/* Dashed slice guide line before cut */}
          {!isCut && (
            <div className="cake-cut-guide" aria-hidden="true">
              <div
                className="cake-cut-progress-line"
                style={{ height: `${Math.min(100, cutProgress)}%` }}
              />
            </div>
          )}

          {/* Split Cake Halves */}
          <div className="cake-halves-container" aria-hidden="true">
            {/* LEFT HALF OF CAKE */}
            <motion.div
              className="cake-half cake-half-left"
              animate={
                isCut
                  ? { x: -24, rotate: -4, y: 4 }
                  : { x: 0, rotate: 0, y: 0 }
              }
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
            >
              <svg viewBox="0 0 150 230" fill="none" className="cake-half-svg">
                {/* Left Plate */}
                <path
                  d="M150 208C92 208 42 200 42 190C42 183 78 176 150 176V208Z"
                  fill="#FFFFFF"
                  stroke="#A7D8F0"
                  strokeWidth="3"
                />
                {/* Bottom Tier Left */}
                <path
                  d="M52 136C52 128 58 122 66 122H150V190H66C58 190 52 184 52 176V136Z"
                  fill="#A7D8F0"
                  stroke="#387CA5"
                  strokeWidth="2.5"
                />
                {/* Inside cake sponge visible after cut */}
                {isCut && (
                  <g>
                    <rect x="138" y="124" width="12" height="64" fill="#FFF7FA" />
                    <rect x="140" y="146" width="10" height="8" fill="#FFDCEB" />
                    <rect x="140" y="168" width="10" height="8" fill="#FFDCEB" />
                  </g>
                )}
                {/* Bottom Frosting Left */}
                <path
                  d="M52 138C52 129 59 122 68 122H150V145C144 150 137 148 131 143C124 137 117 151 108 145C99 139 92 150 83 144C75 139 68 147 60 142C55 139 52 141 52 138Z"
                  fill="#FFFFFF"
                />
                {/* Top Tier Left */}
                <path
                  d="M72 80C72 72 78 66 86 66H150V122H72V80Z"
                  fill="#DDF3FF"
                  stroke="#387CA5"
                  strokeWidth="2.5"
                />
                {isCut && (
                  <g>
                    <rect x="138" y="68" width="12" height="52" fill="#FFF7FA" />
                    <rect x="140" y="92" width="10" height="7" fill="#FFDCEB" />
                  </g>
                )}
                {/* Pink Top Frosting Left */}
                <path
                  d="M72 84C72 74 79 66 88 66H150V88C144 92 137 91 131 85C124 80 116 93 108 87C99 81 91 91 83 86C77 83 74 87 72 84Z"
                  fill="#FFDCEB"
                />
                {/* Cute Left Eye & Blush */}
                <circle cx="98" cy="162" r="4" fill="#387CA5" />
                <ellipse cx="87" cy="169" rx="5.5" ry="3.5" fill="#FFB8D2" fillOpacity="0.85" />
                {/* Left Candle */}
                <rect x="94" y="34" width="10" height="32" rx="4" fill="#FFFFFF" stroke="#387CA5" strokeWidth="2" />
                <line x1="99" y1="34" x2="99" y2="28" stroke="#387CA5" strokeWidth="2" strokeLinecap="round" />
                <motion.path
                  d="M99 10C105 17 104 27 99 27C94 27 93 17 99 10Z"
                  fill={isCut ? '#FFDCEB' : '#FFD166'}
                  stroke={isCut ? '#E8749E' : '#F79D42'}
                  strokeWidth="1.2"
                  animate={
                    isCut
                      ? { scale: [1, 1.35, 1], opacity: [1, 0.75, 1] }
                      : { scaleY: [1, 1.18, 0.94, 1], rotate: [-3, 4, -2, 0] }
                  }
                  transition={{ duration: 0.9, repeat: Infinity }}
                  style={{ originX: '99px', originY: '27px' }}
                />
              </svg>
            </motion.div>

            {/* RIGHT HALF OF CAKE */}
            <motion.div
              className="cake-half cake-half-right"
              animate={
                isCut
                  ? { x: 24, rotate: 4, y: 4 }
                  : { x: 0, rotate: 0, y: 0 }
              }
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
            >
              <svg viewBox="150 0 150 230" fill="none" className="cake-half-svg">
                {/* Right Plate */}
                <path
                  d="M150 208C208 208 258 200 258 190C258 183 222 176 150 176V208Z"
                  fill="#FFFFFF"
                  stroke="#A7D8F0"
                  strokeWidth="3"
                />
                {/* Bottom Tier Right */}
                <path
                  d="M150 122H234C242 122 248 128 248 136V176C248 184 242 190 234 190H150V122Z"
                  fill="#A7D8F0"
                  stroke="#387CA5"
                  strokeWidth="2.5"
                />
                {isCut && (
                  <g>
                    <rect x="150" y="124" width="12" height="64" fill="#FFF7FA" />
                    <rect x="150" y="146" width="10" height="8" fill="#FFDCEB" />
                    <rect x="150" y="168" width="10" height="8" fill="#FFDCEB" />
                  </g>
                )}
                {/* Bottom Frosting Right */}
                <path
                  d="M150 122H232C241 122 248 129 248 138C248 141 245 139 240 142C232 147 225 139 217 144C208 150 201 139 192 145C183 151 176 137 169 143C163 148 156 150 150 145V122Z"
                  fill="#FFFFFF"
                />
                {/* Top Tier Right */}
                <path
                  d="M150 66H214C222 66 228 72 228 80V122H150V66Z"
                  fill="#DDF3FF"
                  stroke="#387CA5"
                  strokeWidth="2.5"
                />
                {isCut && (
                  <g>
                    <rect x="150" y="68" width="12" height="52" fill="#FFF7FA" />
                    <rect x="150" y="92" width="10" height="7" fill="#FFDCEB" />
                  </g>
                )}
                {/* Pink Top Frosting Right */}
                <path
                  d="M150 66H212C221 66 228 74 228 84C226 87 223 83 217 86C209 91 201 81 192 87C184 93 176 80 169 85C163 91 156 92 150 88V66Z"
                  fill="#FFDCEB"
                />
                {/* Cute Right Eye & Blush */}
                <circle cx="202" cy="162" r="4" fill="#387CA5" />
                <ellipse cx="213" cy="169" rx="5.5" ry="3.5" fill="#FFB8D2" fillOpacity="0.85" />
                {/* Right Candle */}
                <rect x="196" y="34" width="10" height="32" rx="4" fill="#FFDCEB" stroke="#387CA5" strokeWidth="2" />
                <line x1="201" y1="34" x2="201" y2="28" stroke="#387CA5" strokeWidth="2" strokeLinecap="round" />
                <motion.path
                  d="M201 10C207 17 206 27 201 27C196 27 195 17 201 10Z"
                  fill={isCut ? '#A7D8F0' : '#FFD166'}
                  stroke={isCut ? '#387CA5' : '#F79D42'}
                  strokeWidth="1.2"
                  animate={
                    isCut
                      ? { scale: [1, 1.35, 1], opacity: [1, 0.75, 1] }
                      : { scaleY: [1, 1.15, 0.92, 1], rotate: [3, -4, 2, 0] }
                  }
                  transition={{ duration: 1.05, repeat: Infinity }}
                  style={{ originX: '201px', originY: '27px' }}
                />
              </svg>
            </motion.div>

            {/* Center smile when uncut */}
            {!isCut && (
              <svg
                viewBox="0 0 40 20"
                className="cake-center-smile"
                aria-hidden="true"
              >
                <path
                  d="M12 6C15 13 25 13 28 6"
                  stroke="#387CA5"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            )}
          </div>

          {/* Cute Draggable Kawaii Knife */}
          {!isCut && (
            <motion.div
              className={`cake-knife-draggable ${isDragging ? 'is-held' : ''}`}
              style={{
                left: `${knifePos.x}%`,
                top: `${knifePos.y}%`,
              }}
              animate={
                isDragging
                  ? { rotate: -26, scale: 1.08 }
                  : { y: [0, -6, 0], rotate: [-14, -20, -14] }
              }
              transition={
                isDragging
                  ? { duration: 0.1 }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              aria-hidden="true"
            >
              <svg width="96" height="44" viewBox="0 0 110 48" fill="none">
                {/* Shiny Knife Blade */}
                <path
                  d="M8 28C8 19 26 15 62 15V31H15C10 31 8 30 8 28Z"
                  fill="#F6FBFF"
                  stroke="#387CA5"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M18 21H54" stroke="#A7D8F0" strokeWidth="2" strokeLinecap="round" />
                {/* Cute heart engraving on blade */}
                <path
                  d="M36 26C36 26 32 23.5 32 21.5C32 20.3 33 19.5 34.2 19.5C35 19.5 35.6 20 36 20.6C36.4 20 37 19.5 37.8 19.5C39 19.5 40 20.3 40 21.5C40 23.5 36 26 36 26Z"
                  fill="#FFDCEB"
                />
                {/* Pastel Blue Handle */}
                <rect
                  x="62"
                  y="14"
                  width="42"
                  height="18"
                  rx="9"
                  fill="#A7D8F0"
                  stroke="#387CA5"
                  strokeWidth="2.2"
                />
                {/* Little Pink Bow Collar */}
                <circle cx="63" cy="23" r="5" fill="#FFDCEB" stroke="#387CA5" strokeWidth="2" />
              </svg>
            </motion.div>
          )}
        </div>

        {/* Progress meter before cut OR Celebration after cut */}
        <AnimatePresence mode="wait">
          {!isCut ? (
            <motion.div
              key="uncut-controls"
              className="cake-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="cake-slice-meter" aria-hidden="true">
                <span className="cake-slice-label">
                  Slice progress: {cutProgress}%
                </span>
                <div className="cake-slice-track">
                  <div
                    className="cake-slice-fill"
                    style={{ width: `${cutProgress}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn-dreamy"
                onClick={triggerCutCelebration}
              >
                <Utensils size={18} />
                <span>Cut the Cake 🎂</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="cut-celebration"
              className="cake-celebration-box"
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 18 }}
              role="status"
              aria-live="polite"
            >
              <p className="cake-yay-text">YAYYY! You did it, Darling! 💙</p>
              <p className="cake-wish-note">
                Every single birthday wish you just made is going to come true ✨
              </p>
              <button
                type="button"
                className="btn-pink"
                onClick={onContinue}
              >
                <span>See Our Memories 💙</span>
                <ArrowRight size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
