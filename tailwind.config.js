
/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite-react/**/*.js",
  ],
  theme: {
    extend: {
      colors:{
        'neutralSilver': '#F5F7FA',
        'neutralDGray': '#4D4D4D',
        'brandPrimary': '#F5F7FA',
        'neutralGray': '#717171',
      }
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require("flowbite-react/plugin")],  
  
}