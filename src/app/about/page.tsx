import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story behind Scent Stories — why we believe every life deserves to be told in fragrance.",
};

export default function AboutPage() {
  return <AboutContent />;
}
