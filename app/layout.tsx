import type { Metadata } from "next";
import { Lato, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";

// Load the font
// 1. Define Lato with variable name "--font-lato"
const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato", // <--- MUST MATCH CSS
  display: "swap",
});

// 2. Define Roboto with variable name "--font-roboto"
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto", // <--- MUST MATCH CSS
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sama Tech",
  description: "IoT Solutions",
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${lato.variable} ${roboto.variable} antialiased bg-[#FFFFFF] text-[#0A3645] min-h-screen flex flex-col`}>
        {/* Navbar stays fixed on top of all content */}
        <Navbar />

        {/* Main Content */}
        <main className="relative flex-1 flex flex-col">
          {children}
        </main>

        {/* Footer appears on every page */}
        <Footer />
      </body>
    </html>
  );
}