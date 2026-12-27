import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { PandaWithHeart } from '../illustrations/PandaWithHeart';
import { PenguinWithHeart } from '../illustrations/PenguinWithHeart';
import { RibbonBow } from '../illustrations/KawaiiDecorations';
import { launchGrandCelebrationConfetti } from '../../utils/confettiHelpers';
import './CertificateSection.css';

const CERTIFICATE_REASONS = [
  'Unlimited lifetime friendship.',
  'Endless phone calls.',
  'Listening to unlimited nonsense.',
  'Sharing food and paani poori.',
  'Being together through every stage of life.',
  'Unlimited hugs and emotional support.',
  "A permanent place in each other's lives.",
];

const CELEBRATION_HEARTS = ['💗', '💙', '🫂', '💖', '✨', '💕'];

export function CertificateSection({ isSigned, onSigned, onContinue }) {
  const arenaRef = useRef(null);
  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const lastEscapeAtRef = useRef(0);

  const [noPos, setNoPos] = useState(null); // { x, y } once escaped
  const [noAttemptCount, setNoAttemptCount] = useState(0);

  const findSafePosition = useCallback((pointerX, pointerY) => {
    const arena = arenaRef.current;
    const yesBtn = yesBtnRef.current;
    const noBtn = noBtnRef.current;
    if (!arena || !yesBtn || !noBtn) return null;

    const arenaRect = arena.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();

    const btnW = noRect.width || 110;
    const btnH = noRect.height || 48;
    const pad = 10;

    // Intersect arena bounds with visible viewport bounds so NO never leaves visible screen
    const minLeftGlobal = Math.max(arenaRect.left + pad, 12);
    const maxLeftGlobal = Math.min(arenaRect.right - btnW - pad, window.innerWidth - btnW - 12);
    const minTopGlobal = Math.max(arenaRect.top + pad, 76); // keep clear of fixed header
    const maxTopGlobal = Math.min(arenaRect.bottom - btnH - pad, window.innerHeight - btnH - 12);

    const minX = Math.max(pad, minLeftGlobal - arenaRect.left);
    const maxX = Math.max(minX, maxLeftGlobal - arenaRect.left);
    const minY = Math.max(pad, minTopGlobal - arenaRect.top);
    const maxY = Math.max(minY, maxTopGlobal - arenaRect.top);

    const yesRel = {
      left: yesRect.left - arenaRect.left - 28,
      right: yesRect.right - arenaRect.left + 28,
      top: yesRect.top - arenaRect.top - 22,
      bottom: yesRect.bottom - arenaRect.top + 22,
    };

    const currentRelX = noRect.left - arenaRect.left;
    const currentRelY = noRect.top - arenaRect.top;

    const pointerRelX = typeof pointerX === 'number' ? pointerX - arenaRect.left : null;
    const pointerRelY = typeof pointerY === 'number' ? pointerY - arenaRect.top : null;

    const overlapsYes = (x, y) =>
      x < yesRel.right &&
      x + btnW > yesRel.left &&
      y < yesRel.bottom &&
      y + btnH > yesRel.top;

    let bestCandidate = null;
    let bestScore = -1;

    for (let i = 0; i < 36; i += 1) {
      const cx = minX + Math.random() * Math.max(1, maxX - minX);
      const cy = minY + Math.random() * Math.max(1, maxY - minY);

      if (overlapsYes(cx, cy)) continue;

      const distFromOld = Math.hypot(cx - currentRelX, cy - currentRelY);
      const distFromPointer =
        pointerRelX !== null && pointerRelY !== null
          ? Math.hypot(cx + btnW / 2 - pointerRelX, cy + btnH / 2 - pointerRelY)
          : 120;

      const score = distFromOld * 0.7 + distFromPointer;
      if (distFromOld > 50 && distFromPointer > 72 && score > bestScore) {
        bestScore = score;
        bestCandidate = { x: Math.round(cx), y: Math.round(cy) };
      } else if (!bestCandidate && score > bestScore) {
        bestScore = score;
        bestCandidate = { x: Math.round(cx), y: Math.round(cy) };
      }
    }

    if (bestCandidate) return bestCandidate;

    // Fallback safe corners inside arena avoiding YES
    const corners = [
      { x: minX, y: minY },
      { x: maxX, y: minY },
      { x: minX, y: maxY },
      { x: maxX, y: maxY },
    ];

    const nonOverlappingCorner = corners.find((pt) => !overlapsYes(pt.x, pt.y));
    return nonOverlappingCorner || { x: maxX, y: maxY };
  }, []);

  const triggerNoEscape = useCallback(
    (clientX, clientY) => {
      if (isSigned) return;

      const now = Date.now();
      if (now - lastEscapeAtRef.current < 160) return;
      lastEscapeAtRef.current = now;

      const nextPos = findSafePosition(clientX, clientY);
      if (nextPos) {
        setNoPos(nextPos);
      }
      setNoAttemptCount((prev) => prev + 1);
    },
    [isSigned, findSafePosition]
  );

  // Non-passive touchstart on NO button so mobile touch escapes BEFORE click can synthesize
  useEffect(() => {
    const btn = noBtnRef.current;
    if (!btn || isSigned) return undefined;

    const handleTouchStart = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const touch = e.touches && e.touches[0];
      triggerNoEscape(touch?.clientX, touch?.clientY);
    };

    btn.addEventListener('touchstart', handleTouchStart, { passive: false });
    return () => {
      btn.removeEventListener('touchstart', handleTouchStart);
    };
  }, [isSigned, triggerNoEscape]);

  // Reset escape position cleanly if viewport resizes
  useEffect(() => {
    const handleResize = () => {
      setNoPos(null);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleArenaPointerMove = (e) => {
    if (isSigned || e.pointerType === 'touch') return;
    const btn = noBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);

    // Escape as soon as pointer approaches within 58px of button center
    if (distance < 58) {
      triggerNoEscape(e.clientX, e.clientY);
    }
  };

  const handleYesClick = () => {
    launchGrandCelebrationConfetti();
    onSigned();
  };

  return (
    <motion.section
      className="section-stage certificate-section"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45 }}
      aria-labelledby="certificate-heading"
    >
      <div className="certificate-outer-wrap">
        {/* Decorative Kawaii Certificate */}
        <motion.div
          className="certificate-frame"
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <div className="cert-corner-bow cert-bow-tl" aria-hidden="true">
            <RibbonBow size={44} color="#A7D8F0" stroke="#387CA5" />
          </div>
          <div className="cert-corner-bow cert-bow-tr" aria-hidden="true">
            <RibbonBow size={44} color="#FFDCEB" stroke="#C84D7B" />
          </div>

          <div className="certificate-inner-border">
            <div className="cert-mini-characters" aria-hidden="true">
              <PandaWithHeart size={74} />
              <div className="cert-seal-emblem">
                <Award size={28} color="#387CA5" />
              </div>
              <PenguinWithHeart size={72} />
            </div>

            <h1 id="certificate-heading" className="display-heading cert-title">
              OFFICIAL LIFETIME DARLING CERTIFICATE
            </h1>

            <p className="cert-awarded-label">THIS CERTIFICATE IS PROUDLY AWARDED TO</p>
            <p className="cert-recipient-hero">MY CONSTANT DARLING 💙</p>

            <div className="cert-for-box">
              <p className="cert-for-heading">For:</p>
              <ul className="cert-reasons-list">
                {CERTIFICATE_REASONS.map((reason) => (
                  <li key={reason}>
                    <span className="cert-bullet" aria-hidden="true">
                      💙
                    </span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cert-stamp-row">
              <div className="cert-bold-stamp">
                NO REFUND. NO EXCHANGE. VALID FOR A LIFETIME.
              </div>
            </div>

            <div className="cert-signatures-grid">
              <div className="cert-sig-col">
                <span className="cert-sig-label">Issued by:</span>
                <span className="cert-sig-value">ShivS</span>
              </div>
              <div className="cert-sig-col">
                <span className="cert-sig-label">Certificate recipient:</span>
                <span className="cert-sig-value">My Constant Darling</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive Question & Escaping NO / Working YES */}
        <div className="kawaii-card certificate-question-card">
          <AnimatePresence mode="wait">
            {!isSigned ? (
              <motion.div
                key="question-active"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
              >
                <h2 className="display-heading cert-question-title">
                  Are you willing to stay with me for a WHOLE LIFETIME?&nbsp;🥺💙
                </h2>

                <div className="no-escape-slot">
                  <AnimatePresence mode="wait">
                    {noAttemptCount > 0 ? (
                      <motion.div
                        key="no-escape-popup"
                        className="no-escape-popup"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        role="status"
                        aria-live="polite"
                      >
                        <p className="no-popup-line">Sorry dear! 🤭</p>
                        <p className="no-popup-line">You have NO choice.</p>
                        <p className="no-popup-line is-strong">ONLY YES is available! 😂💙</p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="no-escape-hint"
                        className="no-escape-hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        Choose your forever answer below 💙
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div
                  ref={arenaRef}
                  className="choice-arena"
                  onPointerMove={handleArenaPointerMove}
                >
                  <motion.button
                    ref={yesBtnRef}
                    type="button"
                    className="btn-pink cert-yes-btn"
                    onClick={handleYesClick}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    YES 💗
                  </motion.button>

                  {noPos && (
                    <span className="btn-soft cert-no-btn cert-no-ghost" aria-hidden="true">
                      NO 🙃
                    </span>
                  )}

                  <motion.button
                    ref={noBtnRef}
                    type="button"
                    className={`btn-soft cert-no-btn ${noPos ? 'is-escaped' : ''}`}
                    style={
                      noPos
                        ? {
                            position: 'absolute',
                            left: 0,
                            top: 0,
                          }
                        : undefined
                    }
                    animate={noPos ? { x: noPos.x, y: noPos.y } : { x: 0, y: 0 }}
                    transition={{ duration: 0.11, ease: 'easeOut' }}
                    onMouseEnter={(e) => triggerNoEscape(e.clientX, e.clientY)}
                    onPointerEnter={(e) => triggerNoEscape(e.clientX, e.clientY)}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      triggerNoEscape(e.clientX, e.clientY);
                    }}
                    onFocus={() => {
                      triggerNoEscape();
                      noBtnRef.current?.blur();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      triggerNoEscape(e.clientX, e.clientY);
                    }}
                    tabIndex={-1}
                    aria-label="No button (playfully unclickable)"
                  >
                    NO 🙃
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="contract-signed"
                className="cert-signed-celebration"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                role="status"
                aria-live="polite"
              >
                <div className="signed-hearts-burst" aria-hidden="true">
                  {CELEBRATION_HEARTS.map((heart, idx) => (
                    <motion.span
                      key={`${heart}-${idx}`}
                      animate={{
                        y: [0, -14, 0],
                        scale: [1, 1.22, 1],
                      }}
                      transition={{
                        duration: 1.8,
                        delay: idx * 0.14,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      {heart}
                    </motion.span>
                  ))}
                </div>

                <div className="signed-badge">
                  <CheckCircle2 size={20} />
                  <span>Sealed Forever</span>
                </div>

                <h2 className="signed-yay-heading">YAYYYYY! I KNEW IT! 😭💗</h2>
                <p className="signed-subline">Lifetime contract successfully signed!</p>
                <p className="signed-stuck-line">You&apos;re stuck with me forever, Darling! 🫂</p>

                <motion.button
                  type="button"
                  className="btn-dreamy signed-continue-btn"
                  onClick={onContinue}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Sparkles size={18} />
                  <span>Open Final Surprise 💋💙</span>
                  <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
