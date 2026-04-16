/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'fm-green':       '#39FF14',
        'fm-green-dim':   '#1a7a09',
        'fm-bg':          '#0a0a0f',
        'fm-card':        '#14141a',
        'fm-card-border': '#2a2a35',
        'fm-text':        '#f0f0f0',
        'fm-muted':       '#888899',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'fm-glow':        '0 0 18px 4px #39FF1455',
        'fm-glow-lg':     '0 0 40px 10px #39FF1477',
        'fm-card-hover':  '0 0 24px 6px #39FF1433',
      },
      animation: {
        'flicker':        'flicker 2.8s infinite',
        'spark-float':    'sparkFloat 3s ease-in-out infinite',
        'pulse-glow':     'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '8%':       { opacity: '0.92' },
          '12%':      { opacity: '1' },
          '20%':      { opacity: '0.85' },
          '25%':      { opacity: '1' },
          '50%':      { opacity: '0.95' },
          '55%':      { opacity: '0.7' },
          '57%':      { opacity: '1' },
        },
        sparkFloat: {
          '0%':   { transform: 'translateY(0px) rotate(0deg)',   opacity: '0.8' },
          '50%':  { transform: 'translateY(-18px) rotate(180deg)', opacity: '0.4' },
          '100%': { transform: 'translateY(0px) rotate(360deg)', opacity: '0.8' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 12px 3px #39FF1444' },
          '50%':      { boxShadow: '0 0 30px 8px #39FF1488' },
        },
      },
    },
  },
  plugins: [],
}
