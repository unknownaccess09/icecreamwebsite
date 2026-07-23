export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('feedback-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="relative pt-12 pb-8 px-4 text-center overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute top-6 left-8 text-4xl animate-float opacity-60 select-none" aria-hidden="true">🍧</div>
      <div className="absolute top-16 right-10 text-3xl animate-float-slow opacity-50 select-none" aria-hidden="true">🍨</div>
      <div className="absolute bottom-4 left-1/4 text-2xl animate-bounce-gentle opacity-40 select-none" aria-hidden="true">🍬</div>
      <div className="absolute top-8 left-1/3 text-2xl animate-float-slow opacity-30 select-none" aria-hidden="true">✨</div>
      <div className="absolute bottom-2 right-1/4 text-3xl animate-float opacity-40 select-none" aria-hidden="true">🧁</div>

      {/* Hero illustration */}
      <div className="animate-bounce-gentle mb-4">
        <span className="text-7xl md:text-8xl select-none" role="img" aria-label="ice cream cone">
          🍦
        </span>
      </div>

      {/* Shop name */}
      <h1 className="font-heading text-5xl md:text-6xl font-extrabold text-chocolate-dark mb-3 animate-fade-in">
        Scoop{' '}
        <span className="bg-gradient-to-r from-cherry to-cherry-dark bg-clip-text text-transparent">
          &amp;
        </span>{' '}
        Smile
      </h1>

      {/* Tagline */}
      <p className="font-body text-lg md:text-xl text-chocolate/70 max-w-md mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
        Every scoop tells a story — share yours with us! 
        We'd love to hear about your sweet experience.
      </p>

      {/* CTA Button */}
      <button
        id="cta-leave-feedback"
        onClick={scrollToForm}
        className="btn-primary text-xl animate-fade-in-up"
        style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
      >
        🍨 Leave Feedback
      </button>

      {/* Decorative wave divider */}
      <div className="mt-10">
        <svg viewBox="0 0 1200 60" className="w-full h-8 md:h-12 text-white/30" preserveAspectRatio="none">
          <path
            d="M0,30 Q150,0 300,30 T600,30 T900,30 T1200,30 L1200,60 L0,60 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </header>
  );
}
