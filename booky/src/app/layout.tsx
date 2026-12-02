import type { Metadata, Viewport } from "next";
import { Nunito, Fraunces } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { BottomNav } from "@/components/BottomNav";
import { PwaManager } from "@/components/PwaManager";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Booky — Vos livres, partagés",
  description:
    "Recherchez, partagez et gérez vos livres préférés. Achetez et donnez des livres près de chez vous.",
  applicationName: "Booky",
  appleWebApp: { capable: true, title: "Booky", statusBarStyle: "default" },
  icons: {
    icon: "/icon-192.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#7a5230",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${nunito.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream font-sans text-bark-dark">
        <StoreProvider>
          <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
            <main className="flex-1">{children}</main>
            <BottomNav />
          </div>
          <PwaManager />
        </StoreProvider>
      </body>
    </html>
  );
}
