/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // shadcn-inspired dark mode colors
        background: 'hsl(224 71% 4%)',
        foreground: 'hsl(213 31% 91%)',
        card: 'hsl(224 71% 4%)',
        'card-foreground': 'hsl(213 31% 91%)',
        primary: 'hsl(210 40% 98%)',
        'primary-foreground': 'hsl(222.2 47.4% 11.2%)',
        secondary: 'hsl(222.2 47.4% 11.2%)',
        'secondary-foreground': 'hsl(210 40% 98%)',
        muted: 'hsl(223 47% 11%)',
        'muted-foreground': 'hsl(215.4 16.3% 56.9%)',
        accent: 'hsl(216 34% 17%)',
        'accent-foreground': 'hsl(210 40% 98%)',
        destructive: 'hsl(0 63% 31%)',
        'destructive-foreground': 'hsl(210 40% 98%)',
        border: 'hsl(216 34% 17%)',
        input: 'hsl(216 34% 17%)',
        ring: 'hsl(216 34% 17%)',

        // Status colors - more muted professional versions
        success: 'hsl(142 71% 45%)',
        warning: 'hsl(38 92% 50%)',
        danger: 'hsl(0 63% 51%)',
        info: 'hsl(199 89% 48%)',

        // Legacy support for existing components
        'soc-bg': 'hsl(224 71% 4%)',
        'soc-primary': 'hsl(199 89% 48%)',
        'soc-success': 'hsl(142 71% 45%)',
        'soc-warning': 'hsl(38 92% 50%)',
        'soc-danger': 'hsl(0 63% 51%)',
        'soc-card': 'hsl(223 47% 11%)',
        'soc-border': 'hsl(216 34% 17%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-green': '0 0 20px rgba(34, 197, 94, 0.3)',
        'glow-amber': '0 0 20px rgba(251, 191, 36, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
