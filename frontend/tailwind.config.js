/** @type {import('tailwindcss').Config} */
// Two colour themes, switched by one setting (NEXT_PUBLIC_THEME = "serengeti" | "classic"; default serengeti).
//   serengeti: Serengeti Labs palette (ink + indigo, cool neutrals, saffron highlights)
//   classic:   the original navy + orange look
// Components keep using the usual class names (slate, stone, orange, amber). Each scale reads CSS variables,
// and the variables are filled in per theme below, so changing theme never touches a component.
const plugin = require('tailwindcss/plugin');
const tw = require('tailwindcss/colors');

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const THEMES = {
  classic: { slate: tw.slate, stone: tw.stone, orange: tw.orange, amber: tw.amber },
  serengeti: {
    slate: { 50: '#F6F7FB', 100: '#ECEEF7', 200: '#DCDFEC', 300: '#BFC3DA', 400: '#8E93B4', 500: '#5B607E', 600: '#474C6E', 700: '#32365F', 800: '#222550', 900: '#15183A', 950: '#0D0F24' },
    stone: { 50: '#F6F7FB', 100: '#ECEEF7', 200: '#DCDFEC', 300: '#C9CDE2', 400: '#9499B8', 500: '#5B607E', 600: '#474C6E', 700: '#32365F', 800: '#222550', 900: '#15183A', 950: '#0D0F24' },
    orange: { 50: '#F1F2FD', 100: '#E3E5FA', 200: '#C7CBF3', 300: '#A0A6EA', 400: '#7A82E0', 500: '#4F55CF', 600: '#3D41B5', 700: '#2D2F8F', 800: '#23266E', 900: '#1A1C55', 950: '#12133D' },
    amber: { 50: '#FFF8E6', 100: '#FDF0D2', 200: '#FCE3A6', 300: '#FFC043', 400: '#F2A007', 500: '#D98E00', 600: '#B87300', 700: '#8F5900', 800: '#6F4500', 900: '#4F3200', 950: '#3A2500' },
  },
};
// Logo tile colours (used by components/Brand.jsx): tile, tile on dark bars, and the small dot
const LOGO = {
  classic: { '--tile': '234 88 12', '--tile-dark': '234 88 12', '--dot': '234 88 12', '--dot-opacity': '0' },
  serengeti: { '--tile': '45 47 143', '--tile-dark': '59 63 196', '--dot': '242 160 7', '--dot-opacity': '1' },
};

const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};
const vars = (theme) => {
  const out = { ...LOGO[theme] };
  for (const [name, scale] of Object.entries(THEMES[theme])) for (const s of SHADES) out[`--${name}-${s}`] = rgb(scale[s]);
  return out;
};
const scale = (name) => Object.fromEntries(SHADES.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));

module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: { slate: scale('slate'), stone: scale('stone'), orange: scale('orange'), amber: scale('amber') },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({ ':root': vars('serengeti'), ':root[data-theme="classic"]': vars('classic') });
    }),
  ],
};
