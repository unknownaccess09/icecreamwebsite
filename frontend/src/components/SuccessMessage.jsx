import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function SuccessMessage({ data, onReset }) {
  const hasConfettiFired = useRef(false);

  useEffect(() => {
    if (hasConfettiFired.current) return;
    hasConfettiFired.current = true;

    // Fire confetti sprinkle animation 🎉
    const colors = ['#FFD6E8', '#C8F4E7', '#FF5C7A', '#FFB347', '#6B4226', '#FF8FA6'];

    // Center burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors,
      shapes: ['circle', 'square'],
      ticks: 150,
    });

    // Left spray
    setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors,
        shapes: ['circle'],
        ticks: 120,
      });
    }, 200);

    // Right spray
    setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors,
        shapes: ['circle'],
        ticks: 120,
      });
    }, 400);
  }, []);

  return (
    <div className="glass-card p-8 md:p-12 text-center animate-scale-in">
      {/* Big emoji */}
      <div className="text-7xl md:text-8xl mb-6 animate-bounce-gentle">
        🎉
      </div>

      {/* Thank you heading */}
      <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-chocolate-dark mb-3">
        Thank You!
      </h2>

      {/* Message */}
      <p className="font-body text-lg text-chocolate/70 mb-2 max-w-sm mx-auto">
        Your feedback means the world to us! 🍦
      </p>
      <p className="font-body text-sm text-chocolate/50 mb-8 max-w-sm mx-auto">
        We'll use your thoughts to keep scooping up amazing experiences.
      </p>

      {/* Decorative divider */}
      <div className="flex items-center justify-center gap-2 mb-8 text-2xl opacity-50">
        <span>🍧</span>
        <span>🍨</span>
        <span>🍦</span>
        <span>🍨</span>
        <span>🍧</span>
      </div>

      {/* Submit another button */}
      <button
        id="success-reset"
        onClick={onReset}
        className="btn-secondary"
      >
        🔄 Leave Another Review
      </button>
    </div>
  );
}
