import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata padrão para o site
export const metadata: Metadata = {
  metadataBase: new URL("https://helsi-d.vercel.app"),
  title: "Douglas Peltier — Desenvolvedor Front-End",
  description: "Portfólio de Douglas Peltier, desenvolvedor front-end com React, TypeScript e Liferay.",
  icons: {
    icon: "/imagens/favico.png",
  },
  openGraph: {
    title: "Douglas Peltier — Desenvolvedor Front-End",
    description: "Portfólio de Douglas Peltier, desenvolvedor front-end com React, TypeScript e Liferay.",
    url: "https://helsi-d.vercel.app", 
    siteName: "Douglas Peltier",
    images: [
      {
        url: "/imagens/og.jpg", 
        width: 1200,
        height: 630,
        alt: "Imagem de compartilhamento do portfólio de Douglas",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Douglas Peltier — Desenvolvedor Front-End",
    description: "Portfólio de Douglas Peltier, desenvolvedor front-end com React, TypeScript e Liferay.",
    images: ["/imagens/og.jpg"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
