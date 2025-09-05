import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";

import "./globals.css";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import Navbar from "@/components/navbar";
import Header from "@/components/header";

const exo2 = Exo_2({ 
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-exo2",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joaquin Peña - Portfolio",
  description: "Landing page made by Joaquin Peña",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={exo2.variable}>
      <body className={`${exo2.className} antialiased`}>
        <Navbar />
        <Header />
        {children}
      </body>
    </html>
  );
}