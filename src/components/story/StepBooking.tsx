"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingFormData } from "@/lib/story-form-schema";
import { useStoryForm } from "@/lib/story-form-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmailVerification } from "@/components/ui/email-verification";
import { ChevronLeft, CheckCircle, Send } from "lucide-react";
import { motion } from "motion/react";

export function StepBooking() {
  const { booking, setBooking, prevStep } = useStoryForm();
  const [submitted, setSubmitted] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } =
    useForm<BookingFormData>({
      resolver: zodResolver(bookingSchema),
      defaultValues: booking ?? {
        name: "",
        email: "",
        phone: "",
        preferredDate: "",
        message: "",
      },
    });

  const emailValue = watch("email");

  const onSubmit = async (data: BookingFormData) => {
    if (!emailVerified) return;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setBooking(data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <CheckCircle className="mx-auto text-brass" size={64} />
        <h2 className="mt-6 font-serif text-3xl md:text-4xl text-text-primary font-semibold">
          Your story is in good hands
        </h2>
        <p className="mt-4 text-text-muted max-w-md mx-auto">
          We&apos;ve received your story and consultation request. Our scent
          artisans will reach out within 24 hours to begin crafting your
          personalized fragrances.
        </p>
        <div className="mt-8 p-6 rounded-xl bg-brass/5 border border-brass/20 max-w-md mx-auto">
          <p className="text-sm text-text-primary font-medium">What happens next?</p>
          <ul className="mt-3 space-y-2 text-sm text-text-muted text-left">
            <li className="flex gap-2">
              <span className="text-brass">1.</span>
              We review your story and chapter moods
            </li>
            <li className="flex gap-2">
              <span className="text-brass">2.</span>
              A scent artisan is assigned to your story
            </li>
            <li className="flex gap-2">
              <span className="text-brass">3.</span>
              You receive a digital preview within 5 business days
            </li>
            <li className="flex gap-2">
              <span className="text-brass">4.</span>
              Once approved, production begins
            </li>
          </ul>
        </div>
        <p className="mt-6 text-text-muted text-xs">
          Check your email for a confirmation with your story summary.
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl text-text-primary font-semibold text-center">
        Book your consultation
      </h2>
      <p className="mt-3 text-text-muted text-center max-w-md mx-auto">
        A complimentary session with our scent artisans to perfect your story.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 max-w-lg mx-auto space-y-5">
        <div>
          <label className="text-sm font-medium text-text-primary mb-1.5 block">
            Your Name
          </label>
          <Input {...register("name")} placeholder="Full name" />
          {errors.name && (
            <p className="mt-1 text-coral text-xs">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-text-primary mb-1.5 block">
            Email Address
          </label>
          <Input {...register("email")} type="email" placeholder="you@example.com" />
          {errors.email && (
            <p className="mt-1 text-coral text-xs">{errors.email.message}</p>
          )}
          {emailValue && emailValue.includes("@") && !emailVerified && (
            <div className="mt-3">
              <EmailVerification
                email={emailValue}
                onVerified={() => setEmailVerified(true)}
              />
            </div>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-text-primary mb-1.5 block">
            Phone (optional)
          </label>
          <Input {...register("phone")} type="tel" placeholder="+1 (555) 000-0000" />
        </div>

        <div>
          <label className="text-sm font-medium text-text-primary mb-1.5 block">
            Preferred Date (optional)
          </label>
          <Input {...register("preferredDate")} type="date" />
        </div>

        <div>
          <label className="text-sm font-medium text-text-primary mb-1.5 block">
            Anything else we should know? (optional)
          </label>
          <Textarea
            {...register("message")}
            placeholder="Special requests, occasion date, or anything else..."
            rows={3}
          />
        </div>

        <div className="flex gap-3 justify-between pt-4">
          <Button type="button" variant="ghost" onClick={prevStep}>
            <ChevronLeft size={16} /> Back
          </Button>
          <Button type="submit" size="lg" disabled={isSubmitting || !emailVerified}>
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                Submit Story <Send size={16} />
              </>
            )}
          </Button>
        </div>
        {!emailVerified && emailValue && emailValue.includes("@") && (
          <p className="text-xs text-text-muted text-center">
            Please verify your email address before submitting
          </p>
        )}
      </form>
    </div>
  );
}
