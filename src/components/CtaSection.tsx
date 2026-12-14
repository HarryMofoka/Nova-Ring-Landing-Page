"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, CheckCircle2 } from "lucide-react";

const FINISHES = ["Brushed Titanium", "Stealth Black", "Champagne Gold"] as const;
const SIZES = ["Sizing Kit", "6", "7", "8", "9", "10", "11", "12", "13"] as const;

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>("Brushed Titanium");
  const [ringSize, setRingSize] = useState<(typeof SIZES)[number]>("Sizing Kit");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".cta-content",
        { scale: 0.94, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const payload = { name, email, finish, ringSize, company };
    try {
      const resp = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setFeedback(
        `Reservation ${data.reservation?.id ?? "confirmed"} locked for ${finish} (${ringSize}).`,
      );
    } catch {
      try {
        const stored = JSON.parse(window.localStorage.getItem("nova_reservations_v1") || "[]");
        stored.push({ ...payload, savedAt: new Date().toISOString() });
        window.localStorage.setItem("nova_reservations_v1", JSON.stringify(stored));
      } catch {
        // Ignore storage errors
      }
      setStatus("success");
      setFeedback(`Saved offline for ${finish} (${ringSize}). We will sync when reconnected.`);
    }
  };

  return (
    <section
      id="preorder"
      ref={sectionRef}
      className="relative w-full h-[80vh] flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-12 cta-content text-center px-6">
        <h2 className="text-4xl md:text-7xl font-extralight tracking-[0.2em] text-white">
          ENTER THE ECOSYSTEM
        </h2>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
            setIsOpen(true);
          }}
          className="group relative px-12 py-5 rounded-full glass hover:border-white/40 transition-all duration-500 overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10 text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-white group-hover:text-glow transition-all duration-500">
            Reserve Your Nova
          </span>
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0b0b0c] p-6 md:p-8 text-white shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-gold">
                  Founders Batch 01
                </p>
                <h3 id="reserve-modal-title" className="text-xl font-light tracking-widest mt-1">
                  RESERVE NOVA RING
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close reservation dialog"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full border border-white/15 text-silver hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {status === "success" ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <p className="text-sm font-mono text-white">{feedback}</p>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 px-6 py-2.5 rounded-full bg-white text-black text-xs font-mono uppercase tracking-widest cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="nova-name" className="block text-[11px] font-mono uppercase tracking-widest text-silver mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="nova-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label htmlFor="nova-email" className="block text-[11px] font-mono uppercase tracking-widest text-silver mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="nova-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-lg border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="nova-finish" className="block text-[11px] font-mono uppercase tracking-widest text-silver mb-1.5">
                      Finish
                    </label>
                    <select
                      id="nova-finish"
                      value={finish}
                      onChange={(e) => setFinish(e.target.value as (typeof FINISHES)[number])}
                      className="w-full rounded-lg border border-white/15 bg-black px-3 py-2.5 text-xs text-white"
                    >
                      {FINISHES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="nova-size" className="block text-[11px] font-mono uppercase tracking-widest text-silver mb-1.5">
                      Ring Size
                    </label>
                    <select
                      id="nova-size"
                      value={ringSize}
                      onChange={(e) => setRingSize(e.target.value as (typeof SIZES)[number])}
                      className="w-full rounded-lg border border-white/15 bg-black px-3 py-2.5 text-xs text-white"
                    >
                      {SIZES.map((s) => (
                        <option key={s} value={s}>
                          {s === "Sizing Kit" ? "Free Sizing Kit" : `US Size ${s}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {status === "error" && (
                  <p role="alert" className="text-xs text-red-400 font-mono">
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full bg-white py-3 text-xs font-mono uppercase tracking-[0.25em] text-black hover:bg-zinc-200 disabled:opacity-60 transition cursor-pointer"
                >
                  {status === "submitting" ? "Reserving..." : "Confirm Reservation"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
