/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF8F5',
          50: '#FDFCFA',
          100: '#FAF8F5',
          200: '#F3EFE7',
        },
        ink: {
          DEFAULT: '#111111',
          soft: '#1C1B19',
          muted: '#57534E',
        },
        line: {
          DEFAULT: '#E6E2D8',
          soft: '#EFEBE3',
        },
        amber: {
          brand: '#D97706',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans Variable"',
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono Variable"',
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      letterSpacing: {
        tightest: '-0.045em',
        editorial: '-0.03em',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(17, 17, 17, 0.03), 0 8px 24px -12px rgba(17, 17, 17, 0.10)',
        lift: '0 2px 4px 0 rgba(17, 17, 17, 0.04), 0 24px 48px -24px rgba(17, 17, 17, 0.22)',
        dash: '0 40px 80px -32px rgba(17, 17, 17, 0.35), 0 2px 8px 0 rgba(17,17,17,0.06)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.92)' },
        },
        'chart-draw': {
          from: { strokeDashoffset: '1200' },
          to: { strokeDashoffset: '0' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'chart-draw': 'chart-draw 2.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
