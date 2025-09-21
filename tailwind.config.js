/** @type {import('tailwindcss').Config} */
export default {
  content: [  "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
            'roman-serif': ['"Times New Roman"', 'serif'], // Example for Times New Roman
            // Add other custom fonts here if needed
          },
    },
  },
  plugins: [],
}

