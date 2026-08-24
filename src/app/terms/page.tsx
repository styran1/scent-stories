import type { Metadata } from "next";
import { LegalContent } from "../privacy/LegalContent";
export const metadata: Metadata = { title: "Terms of Service", description: "Scent Stories terms of service." };
export default function TermsPage() { return <LegalContent type="terms" />; }
