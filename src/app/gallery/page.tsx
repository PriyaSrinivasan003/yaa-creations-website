import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { GalleryExperience } from "@/components/gallery-experience";
import { CtaBand } from "@/components/ui";
import { company } from "@/lib/site";

const serif = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: "italic" });

export const metadata: Metadata = { title: "Life at Yaa", description: "Celebrations, milestones and everyday moments from the Yaa Creations team." };

export default function Gallery() {
  return (
    <>
      <div className={`${serif.variable} px-2 sm:px-3`}>
        <GalleryExperience />
      </div>
      <p className="shell pt-14 text-center text-lg text-muted">
        Want to be in the next photo?{" "}
        <a className="font-semibold text-accent underline underline-offset-4" href={`mailto:${company.hrEmail}`}>{company.hrEmail}</a>
      </p>
      <CtaBand />
    </>
  );
}
