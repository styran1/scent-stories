import { z } from "zod";

// Step 1: Who is this for
export const whoSchema = z.object({
  recipient: z.enum(["self", "partner", "parent", "friend", "other"], {
    required_error: "Please select who this story is for",
  }),
});
export type WhoFormData = z.infer<typeof whoSchema>;

// Step 2: Chapters
export const chapterSchema = z.object({
  title: z.string().min(1, "Give this chapter a name").max(50),
  year: z.string().min(4, "Enter a year").max(4),
  note: z.string().max(200).optional(),
  color: z.string().optional(),
});

export const chaptersSchema = z.object({
  chapters: z
    .array(chapterSchema)
    .min(1, "Add at least one chapter")
    .max(5, "Maximum 5 chapters"),
});
export type ChaptersFormData = z.infer<typeof chaptersSchema>;

// Step 3: Moods per chapter
export const moodEntrySchema = z.object({
  mood: z.enum(["warm", "cool", "fresh", "rich"], {
    required_error: "Select a mood",
  }),
  place: z.enum(["garden", "ocean", "forest", "city"], {
    required_error: "Choose a place",
  }),
  texture: z.enum(["soft", "crisp", "smoky", "sweet"], {
    required_error: "Pick a texture",
  }),
});

export const moodsSchema = z.object({
  moods: z.array(moodEntrySchema),
});
export type MoodsFormData = z.infer<typeof moodsSchema>;

// Step 4: Preferences
export const preferencesSchema = z.object({
  budget: z.enum(["standard", "premium", "luxury"], {
    required_error: "Select a budget range",
  }),
  timeline: z.enum(["standard", "express"], {
    required_error: "Choose a timeline",
  }),
  allergies: z.string().max(500).optional(),
  isGift: z.boolean(),
});
export type PreferencesFormData = z.infer<typeof preferencesSchema>;

// Step 5 is a summary (no new data)
// Step 6: Booking
export const bookingSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  preferredDate: z.string().optional(),
  message: z.string().max(500).optional(),
});
export type BookingFormData = z.infer<typeof bookingSchema>;

// Combined story form type
export interface StoryFormData {
  who: WhoFormData;
  chapters: ChaptersFormData;
  moods: MoodsFormData;
  preferences: PreferencesFormData;
  booking: BookingFormData;
}
