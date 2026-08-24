import type { Metadata } from "next";
import { ConsultationContent } from "./ConsultationContent";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a complimentary scent consultation with our artisans. We'll help you match your life's chapters to the perfect fragrances.",
};

export default function BookConsultationPage() {
  return <ConsultationContent />;
}
