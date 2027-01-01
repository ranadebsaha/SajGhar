"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, Star } from "lucide-react";
import { googleForm, serviceOptions } from "@/data/sajghorData";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "h-12 w-full border border-espresso/25 bg-white px-4 text-[15px] text-espresso placeholder:text-taupe/60 outline-none transition-colors focus:border-burgundy focus:ring-1 focus:ring-burgundy/30";

const labelCls =
  "mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-espresso";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [rating, setRating] = useState(5);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    // Map friendly field names → Google Form entry.* IDs (see sajghorData.ts)
    const payload = new FormData();
    payload.append(googleForm.fields.name, String(data.get("name") ?? ""));
    payload.append(googleForm.fields.phone, String(data.get("phone") ?? ""));
    payload.append(googleForm.fields.service, String(data.get("service") ?? ""));
    payload.append(googleForm.fields.rating, String(rating));
    payload.append(googleForm.fields.feedback, String(data.get("feedback") ?? ""));

    try {
      // no-cors: the response is opaque, but the entry still lands in the
      // linked Google Sheet. Zero backend required.
      await fetch(googleForm.actionUrl, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });
      setStatus("success");
      form.reset();
      setRating(5);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="feedback" className="border-t border-gold/25 bg-champagne/60 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5">
        <Reveal>
          <div className="border-b-2 border-espresso pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-goldText">
              Feedback
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              Share Your Experience
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-taupe">
              For bookings or quick questions, please message us on WhatsApp or
              call directly. Used our services recently? Leave your feedback
              below!
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-9">
          <div className="border border-gold/40 bg-ivory p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <CheckCircle2 className="h-14 w-14 text-burgundy" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-espresso">
                    Thank You So Much
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-taupe">
                    Thank you! Your feedback has been sent. If it doesn&apos;t
                    go through, feel free to message us on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 flex h-11 items-center border border-burgundy px-6 text-sm font-semibold text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
                  >
                    Send Another Feedback
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <label htmlFor="f-name" className={labelCls}>
                      Your Name
                    </label>
                    <input id="f-name" name="name" required placeholder="Your full name" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="f-contact" className={labelCls}>
                      Phone / Email{" "}
                      <span className="font-normal normal-case tracking-normal text-taupe">(optional)</span>
                    </label>
                    <input id="f-contact" name="phone" placeholder="So we can reach you, if needed" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="f-service" className={labelCls}>
                      Service Taken
                    </label>
                    <select id="f-service" name="service" required defaultValue="" className={`${inputCls} appearance-none`}>
                      <option value="" disabled>
                        Select a service…
                      </option>
                      {serviceOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <span id="f-rating-label" className={labelCls}>
                      Rating
                    </span>
                    <div role="radiogroup" aria-labelledby="f-rating-label" className="flex items-center gap-1 sm:gap-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          role="radio"
                          aria-checked={rating === n}
                          aria-label={`${n} star${n > 1 ? "s" : ""}`}
                          onClick={() => setRating(n)}
                          className="flex h-11 min-w-0 flex-1 items-center justify-center text-gold transition-transform hover:scale-110 active:scale-95 sm:w-11 sm:flex-none"
                        >
                          <Star
                            className={`h-6 w-6 sm:h-7 sm:w-7 ${n <= rating ? "fill-current" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                      <span className="ml-1 shrink-0 whitespace-nowrap tabular-nums text-sm text-taupe sm:ml-2">
                        {rating} / 5
                      </span>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="f-feedback" className={labelCls}>
                      Your Feedback / Review
                    </label>
                    <textarea
                      id="f-feedback"
                      name="feedback"
                      required
                      rows={4}
                      placeholder="How was your experience at Saj Ghar?…"
                      className="w-full border border-espresso/25 bg-white px-4 py-3 text-[15px] text-espresso placeholder:text-taupe/60 outline-none transition-colors focus:border-burgundy focus:ring-1 focus:ring-burgundy/30"
                    />
                  </div>

                  {status === "error" && (
                    <p className="border border-burgundy/30 bg-burgundy/5 px-4 py-3 text-sm text-burgundy">
                      Something went wrong while sending. Please try again, or
                      message us on WhatsApp instead.
                    </p>
                  )}

                  <p className="text-xs leading-relaxed text-taupe">
                    Your feedback is submitted via Google Forms and kept only
                    to respond to your review or enquiry.
                  </p>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex h-12 items-center justify-center gap-2 bg-burgundy text-[13px] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-burgundyDeep disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Submit Feedback
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
