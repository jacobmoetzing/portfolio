import localFont from "next/font/local";
import "@/assets/scss/main.scss";

const display = localFont({
  src: "../assets/fonts/archivo-black-v21-latin-regular.woff2",
  weight: "400",
  variable: "--font-display",
  fallback: ["Arial Black", "sans-serif"],
});
const body = localFont({
  src: "../assets/fonts/urbanist-v15-latin-regular.woff2",
  weight: "400",
  variable: "--font-body",
  fallback: ["system-ui", "sans-serif"],
});

// Runs before the first paint, so the saved theme shows without a flash
const beforePaint = `
document.documentElement.classList.add("js");
try { if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light"; } catch {}
`;

export default function RootLayout({ lang, children }) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
