import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { CursorTracker } from "@/components/ui/CursorTracker";
import { Cursor } from "@/components/ui/Cursor";
import { ChaserCat } from "@/components/ui/ChaserCat";
import SceneCanvas from "@/components/three/SceneCanvasLazy";
import { LevelIndicator } from "@/components/game/LevelIndicator";
import { KeyboardNav } from "@/components/game/KeyboardNav";
import { VoiceNav } from "@/components/game/VoiceNav";
import { GestureNav } from "@/components/game/GestureNav";
import { HandPointer } from "@/components/game/HandPointer";
import { NavHUD } from "@/components/game/NavHUD";
import { Toaster } from "@/components/game/Toaster";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s — Riyon",
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-canvas text-ink antialiased">
      <body className="relative min-h-screen overflow-x-hidden grain">
        <Providers>
          <LenisProvider>
            <CursorTracker />
            <Cursor />
            <ChaserCat />
            <SceneCanvas />
            <Nav />
            <KeyboardNav />
            <VoiceNav />
            <GestureNav />
            <HandPointer />
            <LevelIndicator />
            <NavHUD />
            <Toaster />
            <main id="main" className="relative">
              {children}
            </main>
            <Footer />
          </LenisProvider>
        </Providers>
      </body>
    </html>
  );
}
