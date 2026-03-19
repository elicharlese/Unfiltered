import type { Metadata } from "next";
import { Glass_Antiqua } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/contexts/ThemeContext";
import SolanaWalletProvider from "@/components/SolanaWalletProvider";

const obraLetra = Glass_Antiqua({
  variable: "--font-obra-letra",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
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
      className={`${obraLetra.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body 
        className="min-h-full flex flex-col bg-background text-foreground transition-all duration-500" 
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
