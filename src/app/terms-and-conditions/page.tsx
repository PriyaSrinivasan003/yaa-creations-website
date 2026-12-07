import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import legal from "@/lib/legal.json";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function Terms() {
  return <LegalPage title="Terms and Conditions" blocks={legal.terms} />;
}
