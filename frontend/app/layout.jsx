import { GeistSans } from 'geist/font/sans';
import './globals.css';

// Colour theme: "serengeti" (default) or "classic" (navy + orange). Set NEXT_PUBLIC_THEME in Vercel and redeploy to switch.
const THEME = process.env.NEXT_PUBLIC_THEME === "classic" ? "classic" : "serengeti";
const SUFFIX = THEME === "classic" ? "-classic" : "";

export const metadata = {
  title: "Sipiki — Biashara Mkononi",
  description: "Soko la mtandaoni la wauzaji wa Kitanzania. Nunua na uza kote Tanzania.",
  icons: { icon: `/brand/sipiki-icon${SUFFIX}.svg`, apple: `/brand/apple-icon${SUFFIX}.png` },
};

export default function RootLayout({ children }) {
  return (
    <html lang="sw" data-theme={THEME} className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
