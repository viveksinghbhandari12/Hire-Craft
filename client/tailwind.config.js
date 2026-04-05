/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05080f',
          900: '#0a0f1a',
          800: '#111827',
        },
        accent: {
          DEFAULT: '#6366f1',
          glow: '#818cf8',
        },
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(ellipse 120% 80% at 50% -20%, rgba(99, 102, 241, 0.35), transparent 50%), radial-gradient(ellipse 80% 50% at 100% 0%, rgba(56, 189, 248, 0.2), transparent 45%), linear-gradient(180deg, #05080f 0%, #0a0f1a 40%, #05080f 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
};
