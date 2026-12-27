import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PandaWithHeart } from '../illustrations/PandaWithHeart';
import { PenguinWithHeart } from '../illustrations/PenguinWithHeart';
import { RibbonBow } from '../illustrations/KawaiiDecorations';
import './WelcomeSection.css';

export function WelcomeSection({ onOpenSurprise, onWelcomeInteract }) {
  return (
    <motion.section
      className="section-stage welcome-section"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      onPointerDown={() => onWelcomeInteract?.()}
      aria-labelledby="welcome-heading"
    >
      <div className="kawaii-card welcome-card">
        <div className="welcome-top-bow" aria-hidden="true">
          <RibbonBow size={58} />
        </div>

        <motion.div
          className="welcome-badge"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.12 }}
        >
          <Sparkles size={15} />
          <span>Special Birthday Delivery from ShivS</span>
        </motion.div>

        <motion.h1
          id="welcome-heading"
          className="display-heading welcome-title"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hey Darling! 💙
        </motion.h1>

        <motion.p
          className="handwritten-subtitle welcome-subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          I have a little surprise for someone very special...
        </motion.p>

        <motion.div
          className="welcome-characters"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <div className="welcome-char-wrap">
            <PandaWithHeart size={165} heartColor="#A7D8F0" />
          </div>

          <motion.div
            className="welcome-mid-heart"
            animate={{ y: [0, -10, 0], scale: [1, 1.16, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            💙
          </motion.div>

          <div className="welcome-char-wrap">
            <PenguinWithHeart size={162} heartColor="#FFDCEB" />
          </div>
        </motion.div>

        <motion.div
          className="welcome-cta-wrap"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <motion.button
            type="button"
            className="btn-pink welcome-cta-btn"
            onClick={() => {
              onWelcomeInteract?.();
              onOpenSurprise();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Open Your Surprise 💗
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
