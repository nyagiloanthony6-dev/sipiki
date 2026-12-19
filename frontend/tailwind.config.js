/** @type {import('tailwindcss').Config} */
// Colours follow the Serengeti Labs palette: deep ink + indigo, cool neutrals, saffron highlights.
// The standard scale names are re-pointed so every existing class picks the new look up at once:
//   slate  -> ink (text, dark bars)         stone -> cool neutrals (borders, page background)
//   orange -> indigo (brand / buttons)      amber -> saffron (highlights)
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        slate: { 50: '#F6F7FB', 100: '#ECEEF7', 200: '#DCDFEC', 300: '#BFC3DA', 400: '#8E93B4', 500: '#5B607E', 600: '#474C6E', 700: '#32365F', 800: '#222550', 900: '#15183A', 950: '#0D0F24' },
        stone: { 50: '#F6F7FB', 100: '#ECEEF7', 200: '#DCDFEC', 300: '#C9CDE2', 400: '#9499B8', 500: '#5B607E', 600: '#474C6E', 700: '#32365F', 800: '#222550', 900: '#15183A' },
        orange: { 50: '#F1F2FD', 100: '#E3E5FA', 200: '#C7CBF3', 300: '#A0A6EA', 400: '#7A82E0', 500: '#4F55CF', 600: '#3D41B5', 700: '#2D2F8F', 800: '#23266E', 900: '#1A1C55' },
        amber: { 50: '#FFF8E6', 100: '#FDF0D2', 200: '#FCE3A6', 300: '#FFC043', 400: '#F2A007', 500: '#D98E00', 600: '#B87300', 700: '#8F5900', 800: '#6F4500', 900: '#4F3200' },
      },
    },
  },
  plugins: [],
};
