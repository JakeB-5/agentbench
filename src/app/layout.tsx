import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AgentBench - AI Agent Evaluation Platform",
  description: "Ship reliable AI agents with confidence. Pre-deployment evaluation, CI/CD integration, and real-time cost monitoring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>
        <Sidebar />
        <main className="pl-64">
          <div className="p-8">{children}</div>
        </main>
      </body>
    </html>
  );
}
