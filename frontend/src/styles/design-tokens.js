/**
 * Unified Design Tokens for Security Platform UI
 *
 * Combines Cyberpunk (AI-SOC) and Military C2 (Red Team) aesthetics
 * Use these tokens for consistent theming across all projects
 */

export const designTokens = {
  // Color Palettes
  colors: {
    // Backgrounds
    background: {
      cyber: '#0a0e27',      // Deep navy cyberpunk
      tactical: '#0a0f14',   // Military dark
      card: '#1a1f3a',       // Card background
      surface: '#111921',    // Surface level
    },

    // Primary brand colors
    primary: {
      cyan: '#00ffff',       // Electric cyan (main brand)
      green: '#00ff41',      // Neon green (success)
      pink: '#ff006e',       // Hot pink (danger)
      amber: '#fbbf24',      // Amber (warning)
    },

    // Status indicators
    status: {
      online: '#00ff41',
      operational: '#4caf50',
      active: '#00ffff',
      warning: '#fbbf24',
      critical: '#ff006e',
      offline: '#607d8b',
      degraded: '#ffc107',
    },

    // MITRE ATT&CK severity
    severity: {
      critical: '#ff006e',
      high: '#f44336',
      medium: '#fbbf24',
      low: '#00ff41',
      info: '#00ffff',
    },

    // Text colors
    text: {
      primary: '#e0e7ff',
      secondary: '#c9d1d9',
      muted: '#8b949e',
      inverse: '#0a0e27',
    },

    // Borders
    border: {
      cyber: '#2a3353',
      tactical: '#2a3f5f',
      active: 'rgba(0, 255, 255, 0.5)',
    },
  },

  // Typography
  typography: {
    fonts: {
      mono: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
      sans: "'Inter', 'system-ui', '-apple-system', sans-serif",
      display: "'Orbitron', 'Rajdhani', sans-serif",
    },
    sizes: {
      xs: '0.75rem',      // 12px
      sm: '0.875rem',     // 14px
      base: '1rem',       // 16px
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
    },
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      black: 900,
    },
  },

  // Spacing scale (consistent with Tailwind)
  spacing: {
    xs: '0.5rem',    // 8px
    sm: '0.75rem',   // 12px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
    '3xl': '4rem',   // 64px
  },

  // Border radius
  radius: {
    sm: '0.25rem',   // 4px
    md: '0.5rem',    // 8px
    lg: '0.75rem',   // 12px
    xl: '1rem',      // 16px
    full: '9999px',
  },

  // Shadows
  shadows: {
    cyber: {
      sm: '0 2px 8px rgba(0, 255, 255, 0.1)',
      md: '0 4px 16px rgba(0, 255, 255, 0.2)',
      lg: '0 8px 32px rgba(0, 255, 255, 0.3)',
    },
    tactical: {
      sm: '0 2px 8px rgba(74, 85, 104, 0.2)',
      md: '0 4px 16px rgba(74, 85, 104, 0.4)',
      lg: '0 8px 32px rgba(74, 85, 104, 0.6)',
    },
    glow: {
      cyan: '0 0 20px rgba(0, 255, 255, 0.5)',
      green: '0 0 20px rgba(0, 255, 65, 0.5)',
      pink: '0 0 20px rgba(255, 0, 110, 0.5)',
      amber: '0 0 20px rgba(251, 191, 36, 0.5)',
    },
  },

  // Animations
  animations: {
    durations: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
    easings: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },

  // Z-index layers
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },

  // Breakpoints (responsive design)
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

export default designTokens;
