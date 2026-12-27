import confetti from 'canvas-confetti';

const KAWAII_COLORS = ['#A7D8F0', '#DDF3FF', '#387CA5', '#FFDCEB', '#E9E0FF', '#FFFFFF'];

/**
 * Triggers a gentle birthday confetti shower for celebrations.
 */
export function launchBirthdayConfetti() {
  if (typeof window === 'undefined') return;

  confetti({
    particleCount: 80,
    spread: 75,
    origin: { y: 0.62 },
    colors: KAWAII_COLORS,
  });

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      origin: { x: 0.08, y: 0.68 },
      colors: KAWAII_COLORS,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      origin: { x: 0.92, y: 0.68 },
      colors: KAWAII_COLORS,
    });
  }, 240);
}

/**
 * Triggers a grand multi-burst celebration when the Lifetime Certificate is signed.
 */
export function launchGrandCelebrationConfetti() {
  if (typeof window === 'undefined') return;

  const duration = 2200;
  const end = Date.now() + duration;

  confetti({
    particleCount: 110,
    spread: 100,
    origin: { y: 0.55 },
    colors: KAWAII_COLORS,
  });

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.65 },
      colors: KAWAII_COLORS,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.65 },
      colors: KAWAII_COLORS,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  requestAnimationFrame(frame);
}
