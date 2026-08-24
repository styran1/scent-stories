import type { Metadata } from "next";
import { ProductOverviewContent } from "./ProductOverviewContent";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Explore the Scent Stories collection — from a single chapter to a five-chapter memoir, each box is a personalized keepsake of your life's most meaningful moments.",
};

export default function ProductPage() {
  return <ProductOverviewContent />;
}
