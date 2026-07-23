export default function Footer() {
  return (
    <footer className="py-8 px-4 text-center">
      <div className="max-w-xl mx-auto">
        {/* Decorative top border */}
        <div className="flex items-center justify-center gap-3 mb-4 text-xl opacity-40">
          <span>🍦</span>
          <div className="h-px w-16 bg-chocolate/20" />
          <span>🍧</span>
          <div className="h-px w-16 bg-chocolate/20" />
          <span>🍨</span>
        </div>

        {/* Shop name */}
        <h3 className="font-heading text-xl font-bold text-chocolate-dark mb-2">
          Scoop & Smile
        </h3>
        <p className="font-body text-sm text-chocolate/50 mb-4">
          Handcrafted happiness, one scoop at a time.
        </p>

        {/* Social links (placeholder) */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <a
            href="#"
            className="text-chocolate/40 hover:text-cherry transition-colors duration-200 text-lg"
            aria-label="Instagram"
          >
            📸
          </a>
          <a
            href="#"
            className="text-chocolate/40 hover:text-cherry transition-colors duration-200 text-lg"
            aria-label="Facebook"
          >
            👍
          </a>
          <a
            href="#"
            className="text-chocolate/40 hover:text-cherry transition-colors duration-200 text-lg"
            aria-label="Twitter"
          >
            🐦
          </a>
          <a
            href="mailto:hello@scoopandsmile.com"
            className="text-chocolate/40 hover:text-cherry transition-colors duration-200 text-lg"
            aria-label="Email"
          >
            ✉️
          </a>
        </div>

        {/* Copyright */}
        <p className="font-body text-xs text-chocolate/30">
          © {new Date().getFullYear()} Scoop & Smile. Made with 💕 and sprinkles.
        </p>
      </div>
    </footer>
  );
}
