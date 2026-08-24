import type { Metadata } from "next";
import { LegalContent } from "./LegalContent";
export const metadata: Metadata = { title: "Privacy Policy", description: "Scent Stories privacy policy." };
export default function PrivacyPage() { return <LegalContent type="privacy" />; }
