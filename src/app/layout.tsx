import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Assistant } from "@/components/assistant";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { company } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Yaa Creations | AI-Driven Custom Software Development", template: "%s | Yaa Creations" },
  description: company.description,
  openGraph: { type: "website", siteName: company.name, images: ["/team/pongal.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The key is read on the server only; the browser just learns whether chat is available.
  const assistantEnabled = Boolean(process.env.ANTHROPIC_API_KEY);

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans">
        <a href="#main" className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-3 focus:top-3">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {assistantEnabled && <Assistant />}
      </body>
    </html>
  );
}
