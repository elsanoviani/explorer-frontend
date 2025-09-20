/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
          colors: {
            explorerBg: '#f3f4f6', // background abu ringan seperti Windows Explorer
            panelBg: '#ffffff',
            panelBorder: '#e5e7eb',
          }
        }
      },
    plugins: [],
  }
  