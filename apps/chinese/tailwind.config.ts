import type { Config } from 'tailwindcss';

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: c('background'), foreground: c('foreground'), card: c('card'), muted: c('muted'),
        'muted-foreground': c('muted-foreground'), border: c('border'), primary: c('primary'),
        'primary-foreground': c('primary-foreground'), accent: c('accent'), 'accent-soft': c('accent-soft'),
        success: c('success'), danger: c('danger'), ring: c('ring'),
      },
      borderRadius: { xl: '0.875rem' },
      boxShadow: { card: '0 1px 2px rgb(0 0 0 / 0.04), 0 4px 16px rgb(0 0 0 / 0.04)' },
    },
  },
  plugins: [],
} satisfies Config;
