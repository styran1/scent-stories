import type { Metadata } from "next";
import { ChaptersBoxContent } from "./ChaptersBoxContent";

export const metadata: Metadata = {
  title: "Chapters Box",
  description:
    "The signature Scent Stories product. A personalized walnut book box with 3 or 5 custom fragrances, each engraved with your chapter title and date.",
};

export default function ChaptersBoxPage() {
  return <ChaptersBoxContent />;
}
