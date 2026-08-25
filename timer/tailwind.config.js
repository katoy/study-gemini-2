/** @type {import('tailwindcss').Config} */

// K-timer デザイントークンから Tailwind config を生成
// source: assets/design-tokens.json

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      // === COLOR PALETTE ===
      colors: {
        // Primary (Blue)
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          400: '#60A5FA',
          500: '#3B82F6',  // K-timer primary
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
        },
        // Success (Emerald)
        success: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          500: '#10B981',  // K-timer success
          600: '#059669',
          700: '#047857',
        },
        // Warning (Amber)
        warning: {
          400: '#FBBF24',
          500: '#F59E0B',  // K-timer warning
          600: '#D97706',
          700: '#B45309',
        },
        // Focus (Purple)
        focus: {
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
        // Error (Red)
        error: {
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
        },
        // Info (Cyan)
        info: {
          500: '#06B6D4',
          600: '#0891B2',
        },
        // Semantic
        surface: {
          light: '#F8FAFC',
          DEFAULT: '#F1F5F9',
          dark: '#E2E8F0',
        },
      },

      // === TYPOGRAPHY ===
      fontFamily: {
        heading: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },

      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.1' }],     // 12px
        sm: ['0.875rem', { lineHeight: '1.2' }],    // 14px
        base: ['1rem', { lineHeight: '1.5' }],      // 16px
        lg: ['1.125rem', { lineHeight: '1.6' }],    // 18px
        xl: ['1.25rem', { lineHeight: '1.6' }],     // 20px
        '2xl': ['1.5rem', { lineHeight: '1.2' }],   // 24px
        '3xl': ['1.875rem', { lineHeight: '1.2' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '1.1' }],  // 36px
        '5xl': ['3rem', { lineHeight: '1.1' }],     // 48px
        '6xl': ['3.75rem', { lineHeight: '1.1' }],  // 60px
        timer: ['4rem', { lineHeight: '1.1', fontFamily: '"JetBrains Mono"' }], // 64px
      },

      fontWeight: {
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },

      // === SPACING ===
      spacing: {
        0: '0',
        1: '0.25rem',   // 4px
        2: '0.5rem',    // 8px
        3: '0.75rem',   // 12px
        4: '1rem',      // 16px
        5: '1.25rem',   // 20px
        6: '1.5rem',    // 24px
        8: '2rem',      // 32px
        10: '2.5rem',   // 40px
        12: '3rem',     // 48px
        16: '4rem',     // 64px
      },

      // === BORDER RADIUS ===
      borderRadius: {
        none: '0',
        sm: '0.125rem',   // 2px
        DEFAULT: '0.25rem', // 4px
        md: '0.5rem',     // 8px
        lg: '0.75rem',    // 12px
        xl: '1rem',       // 16px
        full: '9999px',
      },

      // === SHADOWS ===
      boxShadow: {
        none: 'none',
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      },

      // === ANIMATION & DURATION ===
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
        slower: '500ms',
      },

      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'fade-out': 'fadeOut 0.2s ease-in-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-focus': 'pulseFocus 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseFocus: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.8' },
        },
      },
    },
  },

  // === PLUGIN CONFIGURATION ===
  plugins: [],

  // === DARK MODE ===
  darkMode: ['class', 'media'],

  // === COREPACK ===
  corePlugins: {
    preflight: true,
  },
};
