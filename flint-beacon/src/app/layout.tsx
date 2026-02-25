import type { Metadata } from "next";
import { Inter, Libre_Baskerville, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/client/components/theme-provider";
import { AppShell } from "@/client/components/layout/app-shell";
import { GradebookProvider } from "@/client/components/gradebook-context";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flint — Beacon",
  description: "Flint K12 — Summer 2026 Prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${libreBaskerville.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <GradebookProvider>
            <AppShell>{children}</AppShell>
          </GradebookProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
