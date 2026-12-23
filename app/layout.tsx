import type React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PiAuthProvider } from "@/contexts/pi-auth-context";

export const metadata: Metadata = {
  title: "Saopaye",
  description: "Trouve un pro de confiance près de chez toi.",
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className="bg-background font-sans text-foreground antialiased">
        <PiAuthProvider>{children}</PiAuthProvider>
      </body>
    </html>
  );
}
