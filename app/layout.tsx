import type { Metadata } from "next";
import { Geist, Geist_Mono, Caveat, Big_Shoulders_Inline } from "next/font/google";
// import { Caveat, Big_Shoulders_Display } from 'next/font/google';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Platform - Build Something Amazing",
  description: "Transform your ideas into reality with our cutting-edge platform. Fast, reliable, and built for the future.",
};

const handwritten = Caveat({ subsets: ['latin'], variable: '--font-handwritten' });
const condensed = Big_Shoulders_Inline({ subsets: ['latin'], variable: '--font-condensed' });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${handwritten.variable} ${condensed.variable}  antialiased`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
