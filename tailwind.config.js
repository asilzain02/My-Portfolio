/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#09090B',
        surface: '#111114',
        elevated: '#18181C',
        stone: '#F4F3EE',
        ink: {
          dark: '#F5F5F2',
          muted: '#A1A1AA',
          light: '#111114',
          lightMuted: '#52525B',
        },
        accent: {
          DEFAULT: '#3B82F6',
          soft: '#60A5FA',
          emerald: '#10B981',
        },
      },
      spacing: {
        '18': '72px',
        '22': '88px',
        '30': '120px',
      },
      borderRadius: {
        editorial: '12px',
        panel: '16px',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
        tactile: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};
