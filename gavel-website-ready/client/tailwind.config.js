/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07090d',
          900: '#0b0f15',
          850: '#0f141c',
          800: '#141a24',
          700: '#1c2330',
          600: '#2a3242',
          500: '#3b4458',
          400: '#5a6478',
          300: '#8590a4',
        },
        champagne: {
          50: '#fbf6e9',
          100: '#f3ead0',
          200: '#e9d9a3',
          300: '#dcc578',
          400: '#cbac4f',
          500: '#b69138',
          600: '#94732a',
          700: '#705624',
          800: '#4b3a1c',
          900: '#2c2210',
        },
        ivory: '#f5efe3',
        slate: {
          850: '#0f1620',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"EB Garamond"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        wider2: '0.18em',
        widest2: '0.28em',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(220,197,120,0.18), 0 12px 40px -12px rgba(220,197,120,0.18)',
        panel: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 30px 60px -30px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(ellipse at top, rgba(220,197,120,0.08), transparent 60%), linear-gradient(to bottom, #07090d 0%, #0b0f15 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent 0%, rgba(220,197,120,0.6) 50%, transparent 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
