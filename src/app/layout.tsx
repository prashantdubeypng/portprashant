import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prashant Dubey — Full Stack Developer & AI/ML Engineer",
  description:
    "I build full-stack systems, AI-powered products, and distributed architectures. B.Tech CSE @ Central University of Jharkhand. Open to internships & collaborations.",
  keywords: [
    "Prashant Dubey",
    "Full Stack Developer",
    "AI ML Engineer",
    "React Developer",
    "Next.js",
    "Java Backend",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Prashant Dubey" }],
  creator: "Prashant Dubey",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prashantdubey.dev",
    title: "Prashant Dubey — Full Stack Developer & AI/ML Engineer",
    description:
      "I build full-stack systems, AI-powered products, and distributed architectures.",
    siteName: "Prashant Dubey Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashant Dubey — Full Stack Developer & AI/ML Engineer",
    description:
      "I build full-stack systems, AI-powered products, and distributed architectures.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
