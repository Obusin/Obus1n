/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
	        'primary-bg': '#050505',
	        'secondary-bg': '#0b0b0b',
	        'tertiary-bg': '#111111',
	        'card-bg': '#141414',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'fadeInUp': 'fadeInUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
	        'glow': '0 0 20px rgba(255, 255, 255, 0.08)',
	        'glow-lg': '0 0 40px rgba(255, 255, 255, 0.12)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        dark: {
	          "primary": "#ffffff",
	          "secondary": "#d4d4d4",
	          "accent": "#a3a3a3",
	          "neutral": "#111111",
	          "base-100": "#050505",
	          "base-200": "#0b0b0b",
	          "base-300": "#111111",
	          "info": "#e5e5e5",
	          "success": "#d4d4d4",
	          "warning": "#a3a3a3",
	          "error": "#737373",
        },
      },
    ],
    darkTheme: "dark",
    base: true,
    styled: true,
    utils: true,
  },
}

