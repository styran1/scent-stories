import type { Metadata } from "next";
import { GiftContent } from "./GiftContent";

export const metadata: Metadata = {
  title: "Gift a Story",
  description:
    "Give the most meaningful gift imaginable — a personalized perfume collection that tells someone's life story. Perfect for weddings, anniversaries, and milestones.",
};

export default function GiftPage() {
  return <GiftContent />;
}
