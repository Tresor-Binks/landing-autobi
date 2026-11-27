import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AutoBI — Analyse de données et Business Intelligence IA pour PME",
    template: "%s | AutoBI",
  },
  description:
    "AutoBI est une solution SaaS intelligente d'analyse et de visualisation de données conçue pour les PME congolaises. Importez vos fichiers Excel, CSV, JSON, TSV, Parquet ou XML et obtenez KPI, insights et tableaux de bord interactifs.",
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
      "Analysez vos fichiers Excel, CSV, JSON, TSV, Parquet ou XML avec l'IA : détection de tendances et anomalies, KPI, tableaux de bord interactifs et recommandations.",
    url: "https://get.autobi.app",
    siteName: "AutoBI",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBI — Business Intelligence IA pour PME",
    description:
      "Importez vos fichiers de données et générez automatiquement tableaux de bord, KPI et insights actionnables grâce à l'IA.",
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
    canonical: "https://get.autobi.app",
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