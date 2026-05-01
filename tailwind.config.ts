import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'ksu-primary': '#4AA8D8',
        'ksu-navy': '#003366',
        'ksu-soft-bg': '#F4F7F9',
        'ksu-accent': '#2E8B57',
      },
      fontFamily: {
        heading: ['var(--font-prompt)', 'sans-serif'],
        body: ['var(--font-sarabun)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;