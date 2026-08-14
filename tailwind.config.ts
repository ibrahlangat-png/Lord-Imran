import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F1E8',
        paper: '#FBF9F4',
        charcoal: '#1C1B19',
        ink: '#0A0A09',
        gold: '#A9822C',
        'gold-soft': '#C7A44C',
        stone: '#8C8579',
        hairline: '#D9D2C2',
        rust: '#7A2E1F'
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-serif', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'ui-sans-serif', 'Helvetica Neue', 'Arial', 'sans-serif'],
        meta: ['var(--font-meta)', 'ui-sans-serif', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      letterSpacing: {
        widest2: '0.28em'
      },
      maxWidth: {
        editorial: '1440px'
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};

export default config;
