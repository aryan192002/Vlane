/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: 'hsl(36, 45%, 42%)',
        background: 'hsl(40, 20%, 97%)',
        foreground: 'hsl(220, 15%, 15%)',
        card: 'hsl(40, 15%, 99%)',
        muted: 'hsl(220, 10%, 50%)',
        border: 'hsl(220, 10%, 88%)',
        accent: 'hsl(36, 30%, 90%)',
      },
    },
  },
  plugins: [],
}
