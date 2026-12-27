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

  // Continuous background music: tries playing on entry and starts on very first mobile/desktop interaction
  const audioRef = useRef(null);
  const userChoseMuteRef = useRef(false);
  const musicVolumeRef = useRef(0.55);

  const [musicVolume, setMusicVolume] = useState(0.55);
  const [hasStartedMusic, setHasStartedMusic] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [hasMusicError, setHasMusicError] = useState(false);

  const currentStepId = JOURNEY_STEPS[stepIndex].id;
  const musicSrc = `${import.meta.env.BASE_URL}assets/music/${encodeURIComponent(
    musicFilename || 'birthday-music.mp3'
  )}`;
  const isMusicAvailable = hasBirthdayMusic && !hasMusicError;

  const startMusic = useCallback(() => {
    if (userChoseMuteRef.current) return;

    const audio = audioRef.current;
    if (!audio || !isMusicAvailable) {
      setHasStartedMusic(true);
      setIsMusicMuted(false);
      setIsMusicPlaying(true);
      return;
    }

    const targetVol = musicVolumeRef.current > 0 ? musicVolumeRef.current : 0.55;
    if (musicVolumeRef.current <= 0) {
      musicVolumeRef.current = targetVol;
      setMusicVolume(targetVol);
    }

    audio.volume = targetVol;
    audio.muted = false;
    audio
      .play()
      .then(() => {
        setHasStartedMusic(true);
        setIsMusicMuted(false);
        setIsMusicPlaying(true);
      })
      .catch(() => {
        // Mobile browsers may block audio before the user's first tap; first-interaction listener handles it
      });
  }, [isMusicAvailable]);

  // Attempt immediate playback upon entering AND unlock cleanly on the very first tap/click/key anywhere
  useEffect(() => {
    startMusic();

    const handleFirstInteraction = (e) => {
      if (e.target?.closest?.('.floating-music-dock')) return;
      if (userChoseMuteRef.current) return;
      if (audioRef.current && !audioRef.current.paused) return;
      startMusic();
    };

    window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('touchend', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('pointerup', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { capture: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction, { capture: true });
      window.removeEventListener('touchend', handleFirstInteraction, { capture: true });
      window.removeEventListener('pointerup', handleFirstInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstInteraction, { capture: true });
    };
  }, [startMusic]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    const currentlyActive = hasStartedMusic && !isMusicMuted && musicVolume > 0;

    if (!currentlyActive) {
      userChoseMuteRef.current = false;
      const nextVol = musicVolume > 0 ? musicVolume : 0.55;
      musicVolumeRef.current = nextVol;
      setMusicVolume(nextVol);
      setHasStartedMusic(true);
      setIsMusicMuted(false);

      if (audio && isMusicAvailable) {
        audio.volume = nextVol;
        audio.muted = false;
        audio
          .play()
          .then(() => setIsMusicPlaying(true))
          .catch(() => setIsMusicPlaying(false));
      } else {
        setIsMusicPlaying(true);
      }
      return;
    }

    userChoseMuteRef.current = true;
    setHasStartedMusic(true);
    setIsMusicMuted(true);

    if (audio && isMusicAvailable) {
      audio.muted = true;
      audio.pause();
    }
    setIsMusicPlaying(false);
  }, [hasStartedMusic, isMusicMuted, musicVolume, isMusicAvailable]);

  const handleMusicVolumeChange = useCallback(
    (nextVolume) => {
      const clamped = Math.max(0, Math.min(1, nextVolume));
      musicVolumeRef.current = clamped;
      setMusicVolume(clamped);

      const audio = audioRef.current;
      if (clamped === 0) {
        userChoseMuteRef.current = true;
        setHasStartedMusic(true);
        setIsMusicMuted(true);
        if (audio && isMusicAvailable) {
          audio.volume = 0;
          audio.muted = true;
          audio.pause();
        }
        setIsMusicPlaying(false);
        return;
      }

      userChoseMuteRef.current = false;
      setHasStartedMusic(true);
      setIsMusicMuted(false);

      if (audio && isMusicAvailable) {
        audio.volume = clamped;
        audio.muted = false;
        if (audio.paused) {
          audio
            .play()
            .then(() => setIsMusicPlaying(true))
            .catch(() => setIsMusicPlaying(false));
        } else {
          setIsMusicPlaying(true);
        }
      } else {
        setIsMusicPlaying(true);
      }
    },
    [isMusicAvailable]
  );

  const goToStep = useCallback((nextIndex) => {
    setStepIndex(nextIndex);
    setHighestUnlockedIndex((prev) => Math.max(prev, nextIndex));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Step 1 -> Step 2
  const handleOpenSurprise = useCallback(() => {
    startMusic();
    goToStep(1);
  }, [goToStep, startMusic]);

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
  const effectiveMusicActive =
    hasStartedMusic && !isMusicMuted && musicVolume > 0 && (isMusicAvailable ? isMusicPlaying : true);

  return (
    <div className="app-shell">
      <AmbientBackdrop />
      <FloatingEmojis />

      {isMusicAvailable && (
        <audio
          ref={audioRef}
          src={musicSrc}
          loop
          preload="auto"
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
              onWelcomeInteract={startMusic}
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
        volume={musicVolume}
        onToggle={handleToggleMusic}
        onVolumeChange={handleMusicVolumeChange}
      />
    </div>
  );
}

export default App;
