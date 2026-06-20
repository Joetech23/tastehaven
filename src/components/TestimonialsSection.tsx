"use client";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    names: "Adeola & Sullay",
    venue: "Meridian Grand",
    detail: "250 Guests · Bowl Service",
    quote:
      "EVERYONE we speak to even till now, compliments the food. Taste Haven made our wedding unforgettable.",
  },
  {
    names: "Anita & John",
    venue: "Fairmont Windsor Park",
    detail: "420 Guests · Family Style Service",
    quote:
      "Your attention to detail, delicious dishes, and exceptional service made our special day even more memorable.",
  },
  {
    names: "Chinelo & Ashley",
    venue: "Prince Regent Chigwell",
    detail: "180 Guests · Family Style Service",
    quote:
      "SENSATIONAL, TASTY and CONSISTENT!! I kid you not, 2 months later people still call us about the food.",
  },
  {
    names: "Amanda Kerr",
    venue: "The Drum Wembley",
    detail: "NHS & Social Care Awards · 400 Guests",
    quote:
      "Taste haven is unmatched!! I look forward to many many many more events with Derin and her team.",
  },
  {
    names: "Susie & Wale",
    venue: "Fennes Wedding Venue",
    detail: "250 Guests · Buffet Style",
    quote:
      "It's been a month now since our wedding day and we've been inundated with compliments from our guests.",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const { ref } = useReveal();

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      className="py-28 md:py-36 relative overflow-hidden"
      style={{ background: "#1B3A2D" }}
    >
      {/* Decorative */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
        style={{ background: "#C9A84C", filter: "blur(80px)" }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center" ref={ref}>
        <p
          className="reveal text-xs tracking-[0.3em] uppercase mb-4 font-semibold"
          style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
        >
          What Our Clients Say
        </p>
        <h2
          className="reveal delay-100 font-[family-name:var(--font-display)] leading-tight mb-14"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            color: "#F5F0E8",
            fontWeight: 400,
          }}
        >
          Still Talking About{" "}
          <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
            The Food
          </em>
        </h2>

        {/* Testimonial card */}
        <div
          className="reveal delay-200 relative px-8 py-12 rounded-sm"
          style={{
            background: "rgba(13,31,23,0.5)",
            border: "1px solid rgba(201,168,76,0.15)",
          }}
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill="#C9A84C" style={{ color: "#C9A84C" }} />
            ))}
          </div>

          {/* Quote */}
          <blockquote
            className="font-[family-name:var(--font-display)] leading-relaxed mb-8"
            style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              color: "#F5F0E8",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          {/* Attribution */}
          <div>
            <div
              className="font-semibold mb-1"
              style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
            >
              {t.names}
            </div>
            <div
              className="text-sm"
              style={{ color: "rgba(232,213,163,0.5)", fontFamily: "var(--font-body)" }}
            >
              {t.venue} · {t.detail}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
            style={{
              border: "1px solid rgba(201,168,76,0.3)",
              color: "#C9A84C",
            }}
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? 24 : 8,
                  height: 8,
                  background: i === active ? "#C9A84C" : "rgba(201,168,76,0.3)",
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
            style={{
              border: "1px solid rgba(201,168,76,0.3)",
              color: "#C9A84C",
            }}
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
