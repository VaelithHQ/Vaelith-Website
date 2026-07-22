import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        void: '#0a0a0b',
        base: '#0e0e10',
        'base-top': '#18191b',
        surface: '#1b1c1e',
        'surface-raised': '#222325',
        hairline: 'rgba(154, 164, 178, 0.16)',
        'hairline-bright': 'rgba(215, 222, 230, 0.45)',
        accent: {
          DEFAULT: '#9aa4b2',
          bright: '#d7dee6',
          dim: '#6b7480',
        },
        ink: {
          DEFAULT: '#eef0f2',
          tagline: '#a7adb6',
          faint: '#6b7280',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Cambria', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'Georgia', 'serif'],
        utility: ['var(--font-utility)', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
        widest3: '0.4em',
      },
      backgroundImage: {
        'vaelith-gradient': 'linear-gradient(180deg, #18191b 0%, #0e0e10 100%)',
        'card-gradient': 'linear-gradient(155deg, rgba(154,164,178,0.07) 0%, rgba(154,164,178,0) 55%)',
      },
      maxWidth: {
        content: '1180px',
      },
      transitionTimingFunction: {
        blade: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'draw-line': {
          '0%': { strokeDashoffset: '1' },
          '100%': { strokeDashoffset: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      borderRadius: {
        none: '0px',
        sm: '1px',
        DEFAULT: '2px',
        md: '3px',
      },
    },
  },
  plugins: [],
};

export default config;
