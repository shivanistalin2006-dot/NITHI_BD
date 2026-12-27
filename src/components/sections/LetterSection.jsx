import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, ArrowRight, Heart } from 'lucide-react';
import { RibbonBow } from '../illustrations/KawaiiDecorations';
import './LetterSection.css';

const ORIGINAL_LETTER_PARAGRAPHS = [
  'Happy Birthday, darling! 🎂🧚🏼‍♀️',
  "You’ve been my entire childhood and now you're stuck with me in adulthood too....lucky you! 🤭💋",
  'Thank you for listening to all my nonsense and bad decisions without judging me.... 😁(at least not to my face 🤪) and always accepting me just as I am🫂...',
  'Even with the long distance and the random days we go without talking, our bond never changes....🎀',
  'You’re way more than a cousin; you’re basically my free therapist👩🏼‍⚕️ and my absolute best friend... 💌💖',
  'Thanks for always picking up my calls whenever and putting up with me....🤌🏼',
  "Don't worry about a thing whatever happens, I’ve got your back.",
  'Get well soon so we can finally meet and eat way too much food together 🍕🍟.... especially paani poori 😋🤤',
  'Love you tons and miss you like crazy...😘🥰',
  'You are always a best gift from God ...my constant ❤️‍🩹🧿',
  'IF SOMEONE NEEDS TO WRITE MY STORY THEN EVERY STAGE YOU WILL BE THERE MY GURLY.',
];

const EXTRA_EMOTIONAL_PARAGRAPHS = [
  'If someone ever writes the story of my life, I know your name will appear in every chapter.',
  'From childhood adventures to grown-up responsibilities, you have been one of my favourite constants.',
  'Distance may keep us apart, but it will never change the place you hold in my heart.',
  'No matter where life takes us, you will always have a person who cheers for you, prays for you, listens to you and loves you endlessly.',
  'You are not just a part of my childhood. You are a part of every future memory I look forward to making.',
  'Some people are blessings, and you are one of mine. Always and forever, my Darling. 💙',
];

export function LetterSection({ isOpen, onOpenLetter, onContinue }) {
  return (
    <motion.section
      className="section-stage letter-section"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45 }}
      aria-labelledby="letter-heading"
    >
      <div className="letter-wrapper">
        <div className="letter-heading-block">
          <h1 id="letter-heading" className="display-heading letter-title">
            A Letter For My Darling&nbsp;💌
          </h1>
        </div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              className="envelope-stage"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              <motion.div
                className="kawaii-envelope"
                onClick={onOpenLetter}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                role="button"
                tabIndex={0}
                aria-label="Open birthday letter envelope"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLetter();
                  }
                }}
              >
                <div className="envelope-back" />
                <div className="envelope-letter-peek">
                  <span>For My Constant Darling 💙</span>
                </div>
                <div className="envelope-pocket-left" />
                <div className="envelope-pocket-right" />
                <div className="envelope-pocket-bottom" />
                <div className="envelope-flap" />

                {/* Heart wax seal */}
                <motion.div
                  className="envelope-seal"
                  animate={{ scale: [1, 1.09, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Heart size={22} fill="#FFFFFF" color="#FFFFFF" />
                </motion.div>

                <div className="envelope-stamp">
                  <span>SPECIAL</span>
                  <span>DELIVERY</span>
                  <span>🐼🐧</span>
                </div>
              </motion.div>

              <motion.button
                type="button"
                className="btn-pink open-letter-btn"
                onClick={onOpenLetter}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <MailOpen size={19} />
                <span>Open My Letter</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              className="opened-letter-container"
              initial={{ opacity: 0, y: 36, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 170, damping: 18 }}
            >
              {/* Animated open envelope header accent */}
              <div className="letter-paper-card kawaii-card">
                <div className="letter-paper-bow" aria-hidden="true">
                  <RibbonBow size={54} color="#FFDCEB" stroke="#C84D7B" />
                </div>

                <div className="letter-scroll-area" tabIndex={0} aria-label="Birthday letter text">
                  <div className="letter-salutation">My Dearest Darling, 💙</div>

                  <div className="letter-body-paragraphs">
                    {ORIGINAL_LETTER_PARAGRAPHS.map((line, index) => (
                      <p
                        key={index}
                        className={`letter-paragraph ${
                          index === ORIGINAL_LETTER_PARAGRAPHS.length - 1 ? 'is-emphasis' : ''
                        }`}
                      >
                        {line}
                      </p>
                    ))}

                    <div className="letter-divider" aria-hidden="true">
                      <span>✦ 💙 ✦</span>
                    </div>

                    {EXTRA_EMOTIONAL_PARAGRAPHS.map((line, index) => (
                      <p key={`extra-${index}`} className="letter-paragraph is-soft-addition">
                        {line}
                      </p>
                    ))}
                  </div>

                  <p className="letter-signature">Forever your annoying person. 🤭</p>
                </div>

                <div className="letter-footer-actions">
                  <motion.button
                    type="button"
                    className="btn-dreamy"
                    onClick={onContinue}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>Unlock Your Lifetime Certificate&nbsp;🏆</span>
                    <ArrowRight size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
