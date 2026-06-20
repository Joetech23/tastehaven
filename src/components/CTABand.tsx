"use client";
import { useReveal } from "@/hooks/useReveal";

export default function CTABand() {
  const { ref } = useReveal();
  return (
    <section
      className="py-20 md:py-24 relative overflow-hidden"
      style={{ background: "#C9A84C" }}
    >
      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 11px)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center" ref={ref}>
        <p
          className="reveal text-xs tracking-[0.3em] uppercase mb-4 font-semibold opacity-60"
          style={{ color: "#0D1F17", fontFamily: "var(--font-body)" }}
        >
          Ready to Begin?
        </p>
        <h2
          className="reveal delay-100 font-[family-name:var(--font-display)] leading-tight mb-4"
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
            color: "#0D1F17",
            fontWeight: 400,
          }}
        >
          Let&apos;s Make Your Celebration
          <br />
          <em style={{ fontStyle: "italic", fontWeight: 500 }}>
            Truly Unforgettable
          </em>
        </h2>
        <p
          className="reveal delay-200 mb-10 max-w-lg mx-auto"
          style={{
            color: "rgba(13,31,23,0.7)",
            fontFamily: "var(--font-body)",
            fontSize: "1rem",
          }}
        >
          From intimate gatherings of 50 to grand weddings of 500+ — we tailor
          every detail to your vision. Get in touch today.
        </p>
        <div className="reveal delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center px-10 py-4 text-sm tracking-widest uppercase font-bold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "#0D1F17",
              color: "#C9A84C",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.12em",
            }}
          >
            Get Your Free Quote
          </a>
          <a
            href="tel:+44"
            className="inline-flex items-center justify-center px-10 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
            style={{
              border: "2px solid rgba(13,31,23,0.4)",
              color: "#0D1F17",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.12em",
            }}
          >
            Call Us Today
          </a>
        </div>
      </div>
    </section>
  );
}
