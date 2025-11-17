import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette
        charcoal: {
          900: '#1A1A1A',
          700: '#4A4A4A',
          500: '#6B6B6B',
        },
        // Accent
        teal: {
          900: '#066666',
          700: '#0A7A7A',
        },
        // Backgrounds
        white: '#FFFFFF',
        whisper: '#FAFAFA',
        soft: '#F5F5F5',
        // Borders
        border: '#E8E8E8',
        'border-light': '#F0F0F0',
        // Semantic colors
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '70ch',
            color: '#4A4A4A',
            h1: {
              color: '#1A1A1A',
            },
            h2: {
              color: '#1A1A1A',
            },
            h3: {
              color: '#1A1A1A',
            },
            a: {
              color: '#066666',
              '&:hover': {
                color: '#0A7A7A',
              },
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
