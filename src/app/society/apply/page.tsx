import type { Metadata } from "next";
import { ApplyContent } from "./ApplyContent";

export const metadata: Metadata = {
  title: "Request an Invitation",
  description:
    "Apply to join Scent Society, a private fragrance club. A small number of requests are accepted each month.",
};

export default function SocietyApplyPage() {
  return <ApplyContent />;
}
