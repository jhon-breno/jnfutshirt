import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer, WhatsAppButton } from "@/components/layout";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "@/components/providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JN FutShirt - Camisas de Futebol",
  description:
    "A melhor loja de camisas de futebol do Brasil. Camisas oficiais e réplicas de alta qualidade dos maiores clubes do mundo.",
  keywords: [
    "camisas de futebol",
    "camisas de time",
    "futebol",
    "camisa personalizada",
    "clubes brasileiros",
    "clubes europeus",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        <SessionProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <WhatsAppButton />
          <Toaster position="top-right" />
        </SessionProvider>
      </body>
    </html>
  );
}
