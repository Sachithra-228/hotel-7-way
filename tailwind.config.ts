import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F3',
        beige: '#E8D8C2',
        sand: '#D9C6A8',
        gold: '#B88A44',
        cocoa: '#5B3A29',
        espresso: '#3D291C'
      },
      boxShadow: {
        soft: '0 10px 30px -15px rgba(61, 41, 28, 0.28)'
      },
      backgroundImage: {
        'warm-glow': 'radial-gradient(circle at top, rgba(184, 138, 68, 0.28), rgba(251, 248, 243, 0.95))'
      }
    }
  },
  plugins: []
};

export default config;

