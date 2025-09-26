import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "CarKeep - Vehicle Maintenance Tracker",
  description:
    "Track vehicle maintenance, set reminders, and manage your fleet with ease.",
  keywords: ["car maintenance", "vehicle tracking", "automotive", "reminders"],
  authors: [{ name: "CarKeep Team" }],
  creator: "CarKeep",
  metadataBase: new URL("https://carkeep.app"),
  openGraph: {
    title: "CarKeep - Vehicle Maintenance Tracker",
    description:
      "Track vehicle maintenance, set reminders, and manage your fleet with ease.",
    url: "https://carkeep.app",
    siteName: "CarKeep",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground min-h-screen`}
        style={{
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
