// tailwind.config.ts
import type { Config } from "tailwindcss";
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { fontFamily } = require("tailwindcss/defaultTheme");

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Microsoft YaHei", ...fontFamily.sans],
      },
      colors: {
        'dm5-red': '#FD113A',
        'dm5-orange': '#ff5a00',
        'dm5-text-primary': '#252525',
        'dm5-text-secondary': '#666666',
        'dm5-text-tertiary': '#999999',
        'dm5-bg': '#f8f8f8',
      },
      fontSize: {
        'section-title': ['17px', { lineHeight: '24px', fontWeight: '700' }],
        'card-title': ['14px', { lineHeight: '20px', fontWeight: '600' }],
        'card-subtitle': ['13px', { lineHeight: '18px' }],
      },
      spacing: {
        '3.5': '14px',
      }
    },
  },
  plugins: [],
};
export default config;