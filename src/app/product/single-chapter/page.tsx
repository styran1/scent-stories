import type { Metadata } from "next";
import { SingleChapterContent } from "./SingleChapterContent";

export const metadata: Metadata = {
  title: "Single Chapter",
  description:
    "One milestone, one scent. Start with a single personalized fragrance bottle — the perfect entry to the Scent Stories collection.",
};

export default function SingleChapterPage() {
  return <SingleChapterContent />;
}
