import type { Metadata } from "next";
import { SocietyContent } from "./SocietyContent";

export const metadata: Metadata = {
  title: "Scent Society",
  description:
    "A private fragrance club. One secret experience each month: Blind Notes Challenge, The Fragrance Table, The Nose Files and The Secret Chapter. By invitation.",
};

export default function SocietyPage() {
  return <SocietyContent />;
}
