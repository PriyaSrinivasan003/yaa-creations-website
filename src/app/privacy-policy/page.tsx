import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import legal from "@/lib/legal.json";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return <LegalPage title="Privacy Policy" blocks={legal.privacy} />;
}
