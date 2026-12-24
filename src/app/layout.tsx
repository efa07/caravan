import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "@/shaders/threeui.css";

const vaultSans = localFont({
  src: [
    { path: "./fonts/font3.woff2", weight: "400", style: "normal" },
    { path: "./fonts/font1.woff2", weight: "500", style: "normal" },
    { path: "./fonts/font2.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const vaultMono = localFont({
  src: [{ path: "./fonts/font4.woff2", weight: "400", style: "normal" }],
  variable: "--font-mono",
  display: "swap",
  fallback: ["monospace"],
});

export const metadata: Metadata = {
  title: "Caravan Technology — Software Development & AI Solutions | Samara, Ethiopia",
  description:
    "Caravan Technology builds innovative software, AI solutions, mobile apps, and cloud infrastructure. Trusted by 30+ clients across Ethiopia. Get in touch today.",
  openGraph: {
    title: "Caravan Technology — Software Development & AI Solutions",
    description:
      "We transform innovative ideas into powerful digital solutions across AI, web, mobile, design, and cloud.",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${vaultSans.variable} ${vaultMono.variable} dark`}
    >
      <body className="min-h-svh text-white antialiased selection:bg-[#ff5f00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
