import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const sans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "M.S. student in Electrical Engineering at National Cheng Kung University, building computer-vision systems for edge hardware. Champion, ASUS UGen AI League 2026.";

export const metadata: Metadata = {
  title: "Shih Peng Tseng · Edge AI & Computer Vision",
  description,
  keywords: ["Edge AI", "Computer Vision", "Machine Learning", "NCKU", "Taiwan"],
  authors: [{ name: "Shih Peng Tseng" }],
  openGraph: {
    title: "Shih Peng Tseng · Edge AI & Computer Vision",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
