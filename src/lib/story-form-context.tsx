"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type {
  WhoFormData,
  ChaptersFormData,
  MoodsFormData,
  PreferencesFormData,
  BookingFormData,
} from "./story-form-schema";

interface StoryFormState {
  currentStep: number;
  who: WhoFormData | null;
  chapters: ChaptersFormData | null;
  moods: MoodsFormData | null;
  preferences: PreferencesFormData | null;
  booking: BookingFormData | null;
}

interface StoryFormContextType extends StoryFormState {
  setStep: (step: number) => void;
  setWho: (data: WhoFormData) => void;
  setChapters: (data: ChaptersFormData) => void;
  setMoods: (data: MoodsFormData) => void;
  setPreferences: (data: PreferencesFormData) => void;
  setBooking: (data: BookingFormData) => void;
  nextStep: () => void;
  prevStep: () => void;
  totalSteps: number;
}

const STORAGE_KEY = "scent-stories-form";

function loadFromStorage(): Partial<StoryFormState> {
  if (typeof window === "undefined") return {};
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function saveToStorage(state: Partial<StoryFormState>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

const StoryFormContext = createContext<StoryFormContextType | null>(null);

const TOTAL_STEPS = 6;

export function StoryFormProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoryFormState>(() => {
    const saved = loadFromStorage();
    return {
      currentStep: 0,
      who: saved.who ?? null,
      chapters: saved.chapters ?? null,
      moods: saved.moods ?? null,
      preferences: saved.preferences ?? null,
      booking: saved.booking ?? null,
    };
  });

  const updateState = useCallback(
    (partial: Partial<StoryFormState>) => {
      setState((prev) => {
        const next = { ...prev, ...partial };
        saveToStorage(next);
        return next;
      });
    },
    []
  );

  const setStep = useCallback(
    (step: number) => updateState({ currentStep: step }),
    [updateState]
  );

  const setWho = useCallback(
    (data: WhoFormData) => updateState({ who: data }),
    [updateState]
  );

  const setChapters = useCallback(
    (data: ChaptersFormData) => updateState({ chapters: data }),
    [updateState]
  );

  const setMoods = useCallback(
    (data: MoodsFormData) => updateState({ moods: data }),
    [updateState]
  );

  const setPreferences = useCallback(
    (data: PreferencesFormData) => updateState({ preferences: data }),
    [updateState]
  );

  const setBooking = useCallback(
    (data: BookingFormData) => updateState({ booking: data }),
    [updateState]
  );

  const nextStep = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, currentStep: Math.min(prev.currentStep + 1, TOTAL_STEPS - 1) };
      saveToStorage(next);
      return next;
    });
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, currentStep: Math.max(prev.currentStep - 1, 0) };
      saveToStorage(next);
      return next;
    });
  }, []);

  return (
    <StoryFormContext.Provider
      value={{
        ...state,
        setStep,
        setWho,
        setChapters,
        setMoods,
        setPreferences,
        setBooking,
        nextStep,
        prevStep,
        totalSteps: TOTAL_STEPS,
      }}
    >
      {children}
    </StoryFormContext.Provider>
  );
}

export function useStoryForm() {
  const context = useContext(StoryFormContext);
  if (!context) {
    throw new Error("useStoryForm must be used within a StoryFormProvider");
  }
  return context;
}
