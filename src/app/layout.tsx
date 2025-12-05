import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Shih Peng Tseng | Full-Stack & ML Developer",
  description: "Full-Stack Developer & Machine Learning Engineer. Building innovative solutions with modern web technologies and AI.",
  keywords: ["Full-Stack Developer", "Machine Learning", "React", "Next.js", "Python", "Taiwan"],
  authors: [{ name: "Shih Peng Tseng" }],
  openGraph: {
    title: "Shih Peng Tseng | Full-Stack & ML Developer",
    description: "Full-Stack Developer & Machine Learning Engineer passionate about building innovative solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${firaCode.variable} font-sans antialiased`}>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
