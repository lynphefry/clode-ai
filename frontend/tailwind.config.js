/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#14121C',
          soft: '#1D1A28',
          line: '#2C283A',
        },
        ivory: {
          DEFAULT: '#F6F2EA',
          soft: '#EFE9DC',
          line: '#DFD6C2',
        },
        gold: {
          DEFAULT: '#C9A24B',
          bright: '#E4C167',
          dim: '#8C7332',
        },
        ember: {
          DEFAULT: '#C1584B',
          bright: '#DB6E5E',
        },
        sage: {
          DEFAULT: '#6E8F7C',
          bright: '#89AC97',
        },
        slate: {
          ink: '#2B2733',
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Public Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(201,162,75,0.25), 0 0 24px rgba(201,162,75,0.18)',
      },
      animation: {
        pulseSlow: 'pulseSlow 2.4s ease-in-out infinite',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.35 },
        }
      }
    },
  },
  plugins: [],
}
