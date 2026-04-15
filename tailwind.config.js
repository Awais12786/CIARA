import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-lowest": "#ffffff",
        "on-secondary": "#ffffff",
        "inverse-surface": "#31312a",
        "on-secondary-fixed-variant": "#7d2d00",
        "outline-variant": "#d8c1c3",
        "tertiary-fixed": "#fce184",
        "surface-container": "#f1eee4",
        "on-primary-fixed": "#3c0515",
        "inverse-on-surface": "#f4f1e7",
        "on-tertiary": "#ffffff",
        "surface-container-highest": "#e5e2d9",
        "on-surface": "#1c1c16",
        "secondary-fixed-dim": "#ffb597",
        "on-primary-container": "#d88392",
        "surface-bright": "#fcf9ef",
        "error": "#ba1a1a",
        "primary-container": "#5b1e2c",
        "surface-container-high": "#ebe8de",
        "on-tertiary-fixed-variant": "#554500",
        "on-tertiary-fixed": "#221b00",
        "primary-fixed": "#ffd9de",
        "tertiary": "#705d09",
        "tertiary-fixed-dim": "#dfc56b",
        "primary": "#3f0818",
        "error-container": "#ffdad6",
        "primary-fixed-dim": "#ffb2bd",
        "secondary-fixed": "#ffdbcd",
        "on-primary": "#ffffff",
        "surface-tint": "#904856",
        "on-error": "#ffffff",
        "on-secondary-container": "#602000",
        "secondary": "#a43d00",
        "on-error-container": "#93000a",
        "on-primary-fixed-variant": "#73313f",
        "surface-container-low": "#f7f4e9",
        "outline": "#857274",
        "surface-dim": "#dddad0",
        "inverse-primary": "#ffb2bd",
        "background": "#fcf9ef",
        "on-background": "#1c1c16",
        "on-secondary-fixed": "#360f00",
        "surface-variant": "#e5e2d9",
        "secondary-container": "#fd7636",
        "surface": "#fcf9ef",
        "on-tertiary-container": "#4c3e00",
        "on-surface-variant": "#534345",
        "tertiary-container": "#c2aa53",
        "accent-pink": "#e49fcb",
        "accent-orange": "#fd7636"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      fontFamily: {
        "headline": ["Epilogue", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "oswald": ["Oswald", "sans-serif"],
        "script": ["Dancing Script", "cursive"]
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'spin-slow': 'spin-slow 15s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        }
      }
    }
  },
  plugins: [
    forms,
    containerQueries
  ],
}
