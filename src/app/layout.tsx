import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Ashiqur Rahman | Full Stack & Mobile App Developer",
  description: "I build scalable web & mobile applications that drive real business growth. Full Stack & Mobile App Developer with real-world production apps, admin panels, and payment integrations.",
  keywords: ["Full Stack Developer", "Mobile App Developer", "React Native", "Next.js", "Node.js", "Web Development", "App Development", "Freelance Developer"],
  authors: [{ name: "Ashiqur Rahman" }],
  creator: "Ashiqur Rahman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ashiqur.dev",
    siteName: "Ashiqur Rahman Portfolio",
    title: "Ashiqur Rahman | Full Stack & Mobile App Developer",
    description: "I build scalable web & mobile applications that drive real business growth.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ashiqur Rahman - Full Stack Developer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashiqur Rahman | Full Stack & Mobile App Developer",
    description: "I build scalable web & mobile applications that drive real business growth.",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
