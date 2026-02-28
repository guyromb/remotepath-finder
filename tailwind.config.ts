import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#065F46',
        secondary: '#FEF3C7',
      },
      borderRadius: {
        custom: '12px',
      },
    },
  },
  
  plugins: [],
}
export default config
