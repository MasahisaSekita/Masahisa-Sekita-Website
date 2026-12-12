import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Masahisa Sekita — Full-Stack Developer",
  description:
    "University of Toronto CS graduate building AI automation, serverless cloud backends, and secure full-stack platforms using Python ETL (Airflow), multimodal LLM analytics, TypeScript/Next.js, Java/Spring Boot, BigQuery, Supabase, and AWS.",
  keywords: [
    "Masahisa Sekita",
    "Full-Stack Developer",
    "AI Automation",
    "Data Pipelines",
    "Cloud Systems",
    "University of Toronto",
    "TypeScript",
    "Python",
    "Java",
    "Spring Boot",
    "AWS Lambda",
    "Terraform",
    "Next.js",
    "BigQuery",
    "Supabase",
    "Apache Airflow",
    "Apache Superset"
  ],
  authors: [{ name: "Masahisa Sekita", url: "https://www.linkedin.com/in/masahisa-sekita-57a7a8148/" }],
  creator: "Masahisa Sekita",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://masahisasekita.com",
    title: "Masahisa Sekita — Full-Stack Developer",
    description:
      "University of Toronto CS graduate building AI automation, serverless backends, and secure full-stack platforms across Python, TypeScript, Java/Spring Boot, AWS, and GCP.",
    siteName: "Masahisa Sekita",
  },
  twitter: {
    card: "summary_large_image",
    title: "Masahisa Sekita — Full-Stack Developer",
    description:
      "University of Toronto CS graduate building AI automation, serverless backends, and secure full-stack platforms across Python, TypeScript, Java/Spring Boot, AWS, and GCP.",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=JetBrains+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1C1917] font-sans antialiased selection:bg-[#E52E1E] selection:text-white overflow-x-hidden">
        <Navbar />
        <main className="pt-[68px] sm:pt-[76px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
