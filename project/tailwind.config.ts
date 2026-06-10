import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        gold: {
          50: '#fdf8e7',
          100: '#faefc4',
          200: '#f5dc84',
          300: '#f0c040',
          400: '#e8ad1a',
          500: '#d4a843',
          600: '#b8860b',
          700: '#9a6f08',
          800: '#7a5706',
          900: '#5c4005',
        },
        navy: {
          50: '#e8ecf4',
          100: '#c5cfe3',
          200: '#8da0c7',
          300: '#5570ac',
          400: '#2d4d96',
          500: '#1a3580',
          600: '#152b69',
          700: '#102253',
          800: '#0b193d',
          900: '#070f26',
          950: '#040b1a',
        },
        silver: {
          light: '#e8e8ec',
          DEFAULT: '#c0c0cc',
          dark: '#8890a0',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4a843 0%, #f0c040 50%, #b8860b 100%)',
        'gold-shine': 'linear-gradient(135deg, #b8860b 0%, #d4a843 30%, #f0c040 50%, #e8d5a3 60%, #b8960c 100%)',
        'navy-gradient': 'linear-gradient(135deg, hsl(222 45% 6%), hsl(222 40% 12%))',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gold-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px hsl(43 72% 52% / 0.3)' },
          '50%': { boxShadow: '0 0 40px hsl(43 72% 52% / 0.6), 0 0 80px hsl(43 72% 52% / 0.2)' },
        },
        'orbit': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-up': 'fade-up 0.5s ease-out',
        shimmer: 'shimmer 2s linear infinite',
        ticker: 'ticker 35s linear infinite',
        'gold-pulse': 'gold-pulse 2.5s ease-in-out infinite',
        'orbit': 'orbit 8s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
