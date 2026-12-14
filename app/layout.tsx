import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const nabla = localFont({
  src: "./fonts/Nabla.ttf",
  variable: "--font-style",
});

export const metadata: Metadata = {
  title: "Liste des Pokémon",
  description: "Mon projet Pokémon avec Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={nabla.variable}>
      <body>
        <div className="app-root">{children}</div>
      </body>
    </html>
  );
}
