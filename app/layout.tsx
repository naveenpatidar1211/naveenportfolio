import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  title: "Naveen Patidar · AI Engineer: AI Agents, RAG, MCP & Automation",
  description:
    "Freelance AI engineer building AI agents, RAG document intelligence, MCP integrations, voice AI agents and workflow automation with Python and FastAPI.",
  openGraph: {
    title: "Naveen Patidar · AI Engineer",
    description: "AI agents, RAG systems, MCP integrations and automation for businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
