"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { CipherSymbol } from "./CipherSymbol";
import { formatINR, type CipherEdition } from "@/lib/cipher-editions";

type Stage = "reading" | "sealing" | "open";

export function CipherDemo({ edition }: { edition: CipherEdition }) {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [stage, setStage] = useState<Stage>("reading");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const ready = answers.every((answer) => answer.trim().length > 1);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || stage !== "reading") return;
    setStage("sealing");
    timer.current = setTimeout(() => setStage("open"), 1100);
  }

  function reset() {
    setAnswers(["", "", ""]);
    setStage("reading");
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative bg-charcoal text-cream rounded-2xl border border-brass/20 overflow-hidden">
        <div className="absolute inset-0 book-texture opacity-10" />

        <AnimatePresence initial={false}>
          {stage !== "open" ? (
            <motion.div
              key="form"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-brass text-xs uppercase tracking-[0.3em]">
                  Cipher {String(edition.number).padStart(3, "0")} · Demo
                </p>
                <div className="flex items-center gap-4 text-brass/70">
                  {edition.symbols.map((symbol) => (
                    <CipherSymbol key={symbol} symbol={symbol} size={26} />
                  ))}
                </div>
              </div>

              <p className="mt-5 font-serif text-lg md:text-xl italic leading-relaxed text-cream/80">
                {edition.codedStory}
              </p>

              <div className="mt-6 h-[1px] w-full bg-cream/10" />

              <form onSubmit={submit} className="mt-6">
                <div className="grid grid-cols-1 gap-4">
                  {edition.clues.map((clue, index) => (
                    <label key={clue} className="block">
                      <span className="flex items-center gap-3 text-sm text-cream/70">
                        <span className="shrink-0 w-6 h-6 rounded-full border border-brass/40 text-brass text-xs flex items-center justify-center">
                          {index + 1}
                        </span>
                        {clue}
                      </span>
                      <input
                        value={answers[index]}
                        onChange={(event) =>
                          setAnswers((current) =>
                            current.map((answer, position) =>
                              position === index ? event.target.value : answer
                            )
                          )
                        }
                        disabled={stage === "sealing"}
                        placeholder="Your reading"
                        className="mt-2 w-full h-11 px-3 rounded-lg bg-charcoal-light border border-cream/15 text-cream text-sm placeholder:text-cream/30 focus:outline-none focus:ring-2 focus:ring-brass disabled:opacity-50"
                      />
                    </label>
                  ))}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Button type="submit" variant="primary" disabled={!ready || stage === "sealing"}>
                    {stage === "sealing" ? "Unsealing…" : "Seal and reveal"}
                  </Button>
                  <p className="text-xs text-cream/40">
                    Demo only. No details are stored. In the box, the QR code on
                    the sealed card opens this same reveal.
                  </p>
                </div>
              </form>

              <AnimatePresence>
                {stage === "sealing" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-charcoal/95 flex flex-col items-center justify-center gap-4"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      className="h-[1px] w-40 brass-gradient"
                    />
                    <p className="text-brass text-[10px] uppercase tracking-[0.4em]">
                      Breaking the seal
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative p-7 sm:p-10"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-[2px] w-full brass-gradient origin-left"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-6 text-brass text-xs uppercase tracking-[0.3em]"
              >
                The seal is broken
              </motion.p>

              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-3 font-serif text-3xl md:text-4xl"
              >
                {edition.title}
              </motion.h3>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <motion.h4
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                    className="text-xs uppercase tracking-[0.25em] text-cream/40"
                  >
                    Your clues, answered
                  </motion.h4>
                  <ul className="mt-4 space-y-3">
                    {edition.answers.map((answer, index) => (
                      <motion.li
                        key={answer}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65 + index * 0.12 }}
                        className="flex gap-3 text-cream/75"
                      >
                        <span className="text-brass font-serif">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>
                          {answer}
                          {answers[index].trim() && (
                            <span className="block text-xs text-cream/35 mt-0.5">
                              You wrote: {answers[index]}
                            </span>
                          )}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    className="mt-6 text-sm italic text-cream/50 leading-relaxed"
                  >
                    {edition.inspiration}
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-charcoal-light rounded-xl border border-cream/10 p-6"
                >
                  <h4 className="text-xs uppercase tracking-[0.25em] text-cream/40">
                    The notes
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {edition.notes.map((note) => (
                      <li key={note} className="text-sm text-cream/70 leading-relaxed">
                        {note}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs text-cream/35">
                    {formatINR(edition.price)} · one bottle, made once
                  </p>
                </motion.div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button variant="primary" onClick={reset}>
                  Try another guess
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
