import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0f2557',
        navy2: '#1a3470',
        gold: '#c9a84c',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
