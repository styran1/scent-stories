import type { Metadata } from "next";
import { StoryFormProvider } from "@/lib/story-form-context";
import { StoryWizard } from "@/components/story/StoryWizard";

export const metadata: Metadata = {
  title: "Build Your Story",
  description:
    "Tell us about the chapters of your life. We'll match each milestone to a personalized fragrance.",
};

export default function BuildYourStoryPage() {
  return (
    <section className="py-8 md:py-12 bg-cream min-h-screen">
      <StoryFormProvider>
        <StoryWizard />
      </StoryFormProvider>
    </section>
  );
}
