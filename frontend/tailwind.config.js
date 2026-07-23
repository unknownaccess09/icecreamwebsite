/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#FFD6E8',
          'pink-dark': '#FFB8D4',
          mint: '#C8F4E7',
          'mint-dark': '#A3E8D6',
          cream: '#FFF8F0',
          'cream-dark': '#FFF0DD',
        },
        chocolate: {
          DEFAULT: '#6B4226',
          light: '#8B5E3C',
          dark: '#4A2D1A',
        },
        cherry: {
          DEFAULT: '#FF5C7A',
          dark: '#E8446A',
          light: '#FF8FA6',
        },
      },
      fontFamily: {
        heading: ['"Baloo 2"', 'cursive'],
        body: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
        '3xl': '28px',
      },
      boxShadow: {
        'soft': '0 4px 24px rgba(107, 66, 38, 0.08)',
        'soft-lg': '0 8px 40px rgba(107, 66, 38, 0.12)',
        'soft-xl': '0 12px 48px rgba(107, 66, 38, 0.16)',
        'glow-cherry': '0 4px 20px rgba(255, 92, 122, 0.3)',
        'glow-mint': '0 4px 20px rgba(200, 244, 231, 0.5)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'sprinkle': 'sprinkle 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        sprinkle: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(180deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
