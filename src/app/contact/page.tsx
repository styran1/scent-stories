import type { Metadata } from "next";
import { ContactContent } from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Scent Stories. Questions about your order, custom requests, press inquiries, or partnerships.",
};

export default function ContactPage() {
  return <ContactContent />;
}
