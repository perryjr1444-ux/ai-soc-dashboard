/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../unified-security-platform/frontend/src/**/*.{js,ts,jsx,tsx}",
    "../claude/mantis-defense/dashboard/src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Unified Cyberpunk + Military Theme
        cyber: {
          bg: '#0a0e27',
          card: '#1a1f3a',
          border: '#2a3353',
          text: '#e0e7ff',
          muted: '#8b949e',
        },
        tactical: {
          bg: '#0a0f14',
          surface: '#111921',
          card: '#1a2332',
          border: '#2a3f5f',
          text: '#c9d1d9',
        },
        // Primary brand colors
        primary: {
          DEFAULT: '#00ffff', // Electric cyan
          dark: '#00cccc',
          light: '#66ffff',
        },
        success: {
          DEFAULT: '#00ff41', // Neon green
          dark: '#00cc33',
          light: '#66ff7a',
        },
        warning: {
          DEFAULT: '#fbbf24', // Amber
          dark: '#ffa000',
          light: '#ffd54f',
        },
        danger: {
          DEFAULT: '#ff006e', // Hot pink
          dark: '#cc0058',
          light: '#ff4d94',
        },
        // Military status colors
        military: {
          green: {
            DEFAULT: '#4caf50',
            dark: '#2e7d32',
            light: '#81c784',
          },
          amber: {
            DEFAULT: '#ffc107',
            dark: '#ffa000',
            light: '#ffd54f',
          },
          red: {
            DEFAULT: '#f44336',
            dark: '#c62828',
            light: '#e57373',
          },
        },
        // Semantic status colors
        status: {
          operational: '#4caf50',
          online: '#00ff41',
          active: '#00ffff',
          warning: '#fbbf24',
          critical: '#ff006e',
          offline: '#607d8b',
          degraded: '#ffc107',
        },
        // MITRE ATT&CK severity colors
        severity: {
          critical: '#ff006e',
          high: '#f44336',
          medium: '#fbbf24',
          low: '#00ff41',
          info: '#00ffff',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Orbitron', 'Rajdhani', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.75rem' }],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 255, 255, 0.5)',
        'glow-green': '0 0 20px rgba(0, 255, 65, 0.5)',
        'glow-pink': '0 0 20px rgba(255, 0, 110, 0.5)',
        'glow-amber': '0 0 20px rgba(251, 191, 36, 0.5)',
        'cyber': '0 8px 32px rgba(0, 255, 255, 0.2)',
        'tactical': '0 4px 16px rgba(74, 85, 104, 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'gradient-shift': 'gradient-shift 5s ease infinite',
        'typing': 'typing 1s steps(40, end)',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        scan: {
          '0%, 100%': { transform: 'translateY(-100%)' },
          '50%': { transform: 'translateY(100%)' },
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        typing: {
          from: { width: '0' },
          to: { width: '100%' },
        },
      },
      backgroundImage: {
        'cyber-grid': `
          linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)
        `,
        'gradient-cyber': 'linear-gradient(135deg, rgba(26, 31, 58, 0.8) 0%, rgba(42, 51, 83, 0.6) 100%)',
      },
      backgroundSize: {
        'grid': '50px 50px',
      },
    },
  },
  plugins: [],
}
