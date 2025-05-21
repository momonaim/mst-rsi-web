/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", // Include all files in the app directory
    "./components/**/*.{js,ts,jsx,tsx}", // Include components directory if it exists
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;