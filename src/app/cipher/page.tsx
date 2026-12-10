import type { Metadata } from "next";
import { CipherContent } from "./CipherContent";

export const metadata: Metadata = {
  title: "Scent Cipher",
  description:
    "A perfume you have to decode. No name on the bottle, no notes on the box — only symbols, a coded story and three clues.",
};

export default function CipherPage() {
  return <CipherContent />;
}
