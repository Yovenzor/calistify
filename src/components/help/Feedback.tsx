import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { useLanguage } from "@/i18n";

type Step = "ask" | "yes" | "no" | "thanks";

/**
 * "Was this page helpful?" — a two-step panel. Picking a thumb opens a short
 * question with the options for that answer plus an optional comment; sending
 * it swaps the panel for an animated thank-you.
 */
export function Feedback() {
  const { dict } = useLanguage();
  const copy = dict.help.feedback;
  const [step, setStep] = useState<Step>("ask");
  const [choice, setChoice] = useState<string | null>(null);
  const [comment, setComment] = useState("");

  const options = step === "no" ? copy.noOptions : copy.yesOptions;

  const restart = () => {
    setStep("ask");
    setChoice(null);
    setComment("");
  };

  return (
    <section className="border-border/70 relative mt-12 overflow-hidden rounded-xl border">
      <AnimatePresence mode="wait" initial={false}>
        {step === "ask" ? (
          <motion.div
            key="ask"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm font-semibold">{dict.help.helpful}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("yes")}
                className="border-border/70 text-muted-foreground hover:border-primary/60 hover:text-foreground inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors"
              >
                <ThumbsUp className="size-3.5" />
                {dict.help.yes}
              </button>
              <button
                type="button"
                onClick={() => setStep("no")}
                className="border-border/70 text-muted-foreground hover:border-primary/60 hover:text-foreground inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors"
              >
                <ThumbsDown className="size-3.5" />
                {dict.help.no}
              </button>
            </div>
          </motion.div>
        ) : step === "thanks" ? (
          <motion.div
            key="thanks"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="flex flex-col items-center gap-2 px-5 py-10 text-center"
          >
            <motion.span
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 16, delay: 0.05 }}
              className="bg-primary/15 text-primary flex size-12 items-center justify-center rounded-full"
            >
              <Check className="size-6" />
            </motion.span>
            <p className="text-base font-semibold">{copy.thanksTitle}</p>
            <p className="text-muted-foreground max-w-sm text-sm">{copy.thanksBody}</p>
            <button
              type="button"
              onClick={restart}
              className="text-muted-foreground hover:text-foreground mt-1 text-xs underline underline-offset-4"
            >
              {copy.cancel}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onSubmit={(event) => {
              event.preventDefault();
              setStep("thanks");
            }}
            className="p-5"
          >
            <p className="text-lg font-bold tracking-tight">
              {step === "yes" ? copy.yesTitle : copy.noTitle}
            </p>

            <fieldset className="mt-4">
              <legend className="sr-only">{step === "yes" ? copy.yesTitle : copy.noTitle}</legend>
              <div className="space-y-2.5">
                {options.map((option) => (
                  <label
                    key={option}
                    className="text-muted-foreground hover:text-foreground flex cursor-pointer items-center gap-3 text-sm"
                  >
                    <input
                      type="radio"
                      name="help-feedback"
                      value={option}
                      checked={choice === option}
                      onChange={() => setChoice(option)}
                      className="accent-primary size-4"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block">
              <span className="sr-only">{copy.comment}</span>
              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                rows={3}
                placeholder={copy.comment}
                className="border-border/70 bg-card/50 placeholder:text-muted-foreground/70 focus:border-primary/60 w-full resize-y rounded-lg border px-3 py-2 text-sm outline-none transition-colors"
              />
            </label>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={restart}
                className="border-border/70 text-muted-foreground hover:text-foreground rounded-lg border px-3 py-2 text-sm font-medium transition-colors"
              >
                {copy.cancel}
              </button>
              <button
                type="submit"
                disabled={!choice}
                className="bg-primary text-primary-foreground rounded-lg px-3 py-2 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copy.submit}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
