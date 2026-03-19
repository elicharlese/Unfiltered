import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/contexts/ThemeContext";
import SolanaWalletProvider from "@/components/SolanaWalletProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unfiltered Consulting - Digital Solutions & Business Strategy",
  description: "Transforming businesses through innovative digital solutions. We help you build, grow, and operate with excellence.",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body 
        className="min-h-full flex flex-col bg-white dark:bg-black transition-all duration-500" 
        suppressHydrationWarning
      >
        <ThemeProvider>
          <SolanaWalletProvider>
            <Navbar />
            <main className="flex-1 pt-24">{children}</main>
            <Footer />
          </SolanaWalletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
