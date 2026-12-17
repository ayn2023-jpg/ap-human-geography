import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./atlas.css";
import "./refinements.css";
import "../styles/cursors.css";
import "./profile-polish.css";
import "./experience.css";
import "./ui-polish.css";
import "./study-assistant.css";
import "./study-flashcards.css";
import "./mobile.css";
import "./unit-themes.css";
import "./community.css";
import "./layout-polish.css";
import "./phone-polish.css";
import "./atlas-redesign.css";
import StudyMusic from "./study-music";
import {PresenceProvider} from "./online-presence";
import {InterfacePreferences} from "./interface-preferences";

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0c0d10" };

export const metadata: Metadata = {
  title: "Atlas · AP Human Geography",
  description: "AP Human Geography quizzes for Units 1–4, with class notes, explanations, and study tools.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/inter-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="antialiased"><InterfacePreferences/><PresenceProvider>{children}<StudyMusic/></PresenceProvider></body>
    </html>
  );
}
