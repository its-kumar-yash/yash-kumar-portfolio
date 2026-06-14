import type { Metadata } from "next";
import {
  Geist_Mono,
  Playfair_Display,
  PT_Serif,
  UnifrakturCook,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import { Toaster } from "react-hot-toast";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const headline = Playfair_Display({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
});

const body = PT_Serif({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const masthead = UnifrakturCook({
  variable: "--font-masthead",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "The Daily Commit — Yash Kumar",
  description:
    "The Daily Commit — a vintage front page on the work of Yash Kumar, Software Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistMono.variable} ${headline.variable} ${body.variable} ${masthead.variable} antialiased paper newsprint`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Preloader />

          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: "hsl(var(--card))",
                color: "hsl(var(--primary))",
                border: "1px solid hsl(var(--border))",
              },
            }}
          />

          <div className="fixed right-4 top-4 z-50">
            <ThemeToggle />
          </div>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
