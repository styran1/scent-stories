import type { Metadata } from "next";
import { LegalContent } from "../privacy/LegalContent";
export const metadata: Metadata = { title: "Shipping & Returns", description: "Scent Stories shipping and returns." };
export default function ShippingPage() { return <LegalContent type="shipping" />; }
