import confetti from "canvas-confetti";

export const useConfetti = () => {
  const triggerConfetti = (options = {}) => {
    const defaultOptions = {
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#22c55e", "#16a34a", "#15803d", "#facc15", "#eab308"],
    };

    confetti({
      ...defaultOptions,
      ...options,
    });
  };

  const triggerCelebration = () => {
    // Multiple bursts for celebration
    triggerConfetti();
    setTimeout(() => triggerConfetti({ spread: 100, particleCount: 50 }), 100);
    setTimeout(() => triggerConfetti({ spread: 120, particleCount: 30 }), 200);
  };

  const triggerBadgeAward = () => {
    triggerConfetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
    });
  };

  const triggerPointsEarned = () => {
    triggerConfetti({
      particleCount: 30,
      spread: 45,
      origin: { y: 0.7 },
    });
  };

  return {
    triggerConfetti,
    triggerCelebration,
    triggerBadgeAward,
    triggerPointsEarned,
  };
};
