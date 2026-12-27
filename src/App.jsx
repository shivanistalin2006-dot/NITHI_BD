import React, { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { hasBirthdayMusic, musicFilename } from 'virtual:media-manifest';
import { AmbientBackdrop } from './components/shared/AmbientBackdrop';
import { FloatingEmojis } from './components/shared/FloatingEmojis';
import { FloatingMusicButton } from './components/shared/FloatingMusicButton';
import { ProgressHeader, JOURNEY_STEPS } from './components/shared/ProgressHeader';
import { WelcomeSection } from './components/sections/WelcomeSection';
import { BirthdayWishSection } from './components/sections/BirthdayWishSection';
import { CakeCuttingSection } from './components/sections/CakeCuttingSection';
import { MemoriesSection } from './components/sections/MemoriesSection';
import { LetterSection } from './components/sections/LetterSection';
import { CertificateSection } from './components/sections/CertificateSection';
import { FinalSurpriseSection } from './components/sections/FinalSurpriseSection';

export function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [highestUnlockedIndex, setHighestUnlockedIndex] = useState(0);

  const [isCakeCut, setIsCakeCut] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isCertificateSigned, setIsCertificateSigned] = useState(false);

  // Continuous background music (starts on first Welcome interaction, continues alongside silent video)
  const audioRef = useRef(null);
  const userChoseMuteRef = useRef(false);
  const [hasStartedMusic, setHasStartedMusic] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [hasMusicError, setHasMusicError] = useState(false);

  const currentStepId = JOURNEY_STEPS[stepIndex].id;
  const musicSrc = `${import.meta.env.BASE_URL}assets/music/${encodeURIComponent(
    musicFilename || 'birthday-music.mp3'
  )}`;
  const isMusicAvailable = hasBirthdayMusic && !hasMusicError;

  const startMusicOnFirstInteraction = useCallback(() => {
    if (userChoseMuteRef.current || hasStartedMusic) return;

    setHasStartedMusic(true);
    setIsMusicMuted(false);

    const audio = audioRef.current;
    if (!audio || !isMusicAvailable) return;

    audio.volume = 0.48;
    audio.muted = false;
    audio
      .play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => setIsMusicPlaying(false));
  }, [hasStartedMusic, isMusicAvailable]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;

    // If music hasn't started yet, clicking the floating button starts it immediately
    if (!hasStartedMusic) {
      userChoseMuteRef.current = false;
      setHasStartedMusic(true);
      setIsMusicMuted(false);

      if (audio && isMusicAvailable) {
        audio.volume = 0.48;
        audio.muted = false;
        audio
          .play()
          .then(() => setIsMusicPlaying(true))
          .catch(() => setIsMusicPlaying(false));
      }
      return;
    }

    const nextMuted = !isMusicMuted;
    userChoseMuteRef.current = nextMuted;
    setIsMusicMuted(nextMuted);

    if (!audio || !isMusicAvailable) {
      setIsMusicPlaying(!nextMuted);
      return;
    }

    if (nextMuted) {
      audio.muted = true;
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio.volume = 0.48;
      audio.muted = false;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  }, [hasStartedMusic, isMusicMuted, isMusicAvailable]);

  const goToStep = useCallback((nextIndex) => {
    setStepIndex(nextIndex);
    setHighestUnlockedIndex((prev) => Math.max(prev, nextIndex));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Step 1 -> Step 2
  const handleOpenSurprise = useCallback(() => {
    startMusicOnFirstInteraction();
    goToStep(1);
  }, [goToStep, startMusicOnFirstInteraction]);

  // Step 2 (5s auto-timer) -> Step 3
  const handleWishComplete = useCallback(() => {
    goToStep(2);
  }, [goToStep]);

  // Step 3 -> Step 4 (only after cake is cut)
  const handleCakeCut = useCallback(() => {
    setIsCakeCut(true);
  }, []);

  const handleContinueFromCake = useCallback(() => {
    goToStep(3);
  }, [goToStep]);

  // Step 4 -> Step 5
  const handleContinueFromMemories = useCallback(() => {
    goToStep(4);
  }, [goToStep]);

  // Step 5 -> Step 6 (only after letter is opened)
  const handleOpenLetter = useCallback(() => {
    setIsLetterOpen(true);
  }, []);

  const handleContinueFromLetter = useCallback(() => {
    goToStep(5);
  }, [goToStep]);

  // Step 6 -> Step 7 (only after YES is clicked)
  const handleCertificateSigned = useCallback(() => {
    setIsCertificateSigned(true);
  }, []);

  const handleContinueFromCertificate = useCallback(() => {
    goToStep(6);
  }, [goToStep]);

  const handleBack = useCallback(() => {
    if (stepIndex === 0 || currentStepId === 'wish') return;
    if (currentStepId === 'cake') {
      setStepIndex(0);
    } else {
      setStepIndex((prev) => Math.max(0, prev - 1));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stepIndex, currentStepId]);

  const handleReplay = useCallback(() => {
    setIsCakeCut(false);
    setIsLetterOpen(false);
    setIsCertificateSigned(false);
    setHighestUnlockedIndex(0);
    setStepIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    document.title =
      currentStepId === 'final'
        ? 'Love You Forever, Darling! 💙💋'
        : 'Happy Birthday, Darling! 💙🐼🐧';
  }, [currentStepId]);

  const canGoBack = stepIndex > 0 && currentStepId !== 'wish';
  const effectiveMusicActive = hasStartedMusic && !isMusicMuted && (isMusicAvailable ? isMusicPlaying || true : true);

  return (
    <div className="app-shell">
      <AmbientBackdrop />
      <FloatingEmojis />

      {isMusicAvailable && (
        <audio
          ref={audioRef}
          src={musicSrc}
          loop
          preload="metadata"
          onPlay={() => setIsMusicPlaying(true)}
          onPause={() => setIsMusicPlaying(false)}
          onError={() => setHasMusicError(true)}
        />
      )}

      <ProgressHeader
        currentStepIndex={stepIndex}
        highestUnlockedIndex={highestUnlockedIndex}
        onSelectStep={(idx) => {
          if (idx <= highestUnlockedIndex) {
            setStepIndex(idx);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onBack={handleBack}
        canGoBack={canGoBack}
      />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence mode="wait">
          {currentStepId === 'welcome' && (
            <WelcomeSection
              key="welcome"
              onOpenSurprise={handleOpenSurprise}
              onWelcomeInteract={startMusicOnFirstInteraction}
            />
          )}

          {currentStepId === 'wish' && (
            <BirthdayWishSection key="wish" onWishComplete={handleWishComplete} />
          )}

          {currentStepId === 'cake' && (
            <CakeCuttingSection
              key="cake"
              isCut={isCakeCut}
              onCakeCut={handleCakeCut}
              onContinue={handleContinueFromCake}
            />
          )}

          {currentStepId === 'memories' && (
            <MemoriesSection key="memories" onContinue={handleContinueFromMemories} />
          )}

          {currentStepId === 'letter' && (
            <LetterSection
              key="letter"
              isOpen={isLetterOpen}
              onOpenLetter={handleOpenLetter}
              onContinue={handleContinueFromLetter}
            />
          )}

          {currentStepId === 'certificate' && (
            <CertificateSection
              key="certificate"
              isSigned={isCertificateSigned}
              onSigned={handleCertificateSigned}
              onContinue={handleContinueFromCertificate}
            />
          )}

          {currentStepId === 'final' && (
            <FinalSurpriseSection key="final" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </main>

      <FloatingMusicButton
        isPlaying={effectiveMusicActive}
        isMuted={isMusicMuted}
        hasStarted={hasStartedMusic}
        onToggle={handleToggleMusic}
      />
    </div>
  );
}

export default App;
