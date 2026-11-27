import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://autobi.app";
const ogImageUrl = `${siteUrl}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AutoBI — Analyse de données et Business Intelligence IA pour PME",
    template: "%s | AutoBI",
  },
  description:
    "Importez vos fichiers Excel, CSV, JSON, TSV, Parquet ou XML et obtenez KPI, insights et tableaux de bord interactifs grâce à l'IA.",
  keywords: [
    "AutoBI",
    "Business Intelligence Congo",
    "analyse de données IA",
    "tableau de bord automatique",
    "PME Congo",
    "PME Pointe-Noire Brazzaville",
    "KPI automatique",
    "Excel CSV JSON TSV Parquet XML",
    "alternative Power BI",
  ],
  openGraph: {
    title: "AutoBI — Transformez vos données en décisions stratégiques",
    description:
      "Importez vos fichiers Excel, CSV, JSON, TSV, Parquet ou XML et obtenez KPI, insights et tableaux de bord interactifs grâce à l'IA.",
    url: siteUrl,
    siteName: "AutoBI",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Aperçu du tableau de bord et de l'analyse IA AutoBI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBI — Business Intelligence IA pour PME",
    description:
      "Importez vos fichiers de données et générez automatiquement tableaux de bord, KPI et insights actionnables grâce à l'IA.",
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}