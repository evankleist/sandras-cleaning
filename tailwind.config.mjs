/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a5f5a',  // Deep teal
          light: '#2a7a74',
          dark: '#0f4340',
        },
        secondary: {
          DEFAULT: '#faf7f2',  // Warm cream
          dark: '#f0ebe3',
        },
        accent: {
          DEFAULT: '#c9a962',  // Muted gold
          rose: '#d4a5a5',     // Dusty rose
        },
        text: {
          DEFAULT: '#3d3d3d',  // Charcoal gray
          light: '#6b6b6b',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
