import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionContent } from "./EditionContent";
import { cipherEditions, getEdition } from "@/lib/cipher-editions";

interface PageProps {
  params: Promise<{ edition: string }>;
}

export function generateStaticParams() {
  return cipherEditions.map((edition) => ({ edition: edition.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { edition: slug } = await params;
  const edition = getEdition(slug);
  if (!edition) return { title: "Edition not found" };

  return {
    title: `Cipher ${String(edition.number).padStart(3, "0")} — ${edition.title}`,
    description: edition.clues.join(" "),
  };
}

export default async function EditionPage({ params }: PageProps) {
  const { edition: slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();

  return <EditionContent edition={edition} />;
}
