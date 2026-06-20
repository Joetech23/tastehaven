"use client";
import { useReveal } from "@/hooks/useReveal";
import { Shield, Award, Heart, ChefHat } from "lucide-react";

const credentials = [
  { icon: ChefHat, label: "Executive Chef Led", sub: "Founded by Chef Derin, 2016" },
  { icon: Shield, label: "£10M Insured", sub: "Full public liability cover" },
  { icon: Award, label: "IOSH Certified", sub: "Food Safety & HACCP accredited" },
  { icon: Heart, label: "We Are The Vibe", sub: "Passion in every dish" },
];

export default function AboutSection() {
  const { ref } = useReveal();

  return (
    <section
      id="about"
      className="py-28 md:py-36"
      style={{ background: "#F5F0E8" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div ref={ref}>
            <p
              className="reveal text-xs tracking-[0.3em] uppercase mb-4 font-semibold"
              style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
            >
              Our Story
            </p>
            <h2
              className="reveal delay-100 font-[family-name:var(--font-display)] leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                color: "#1B3A2D",
                fontWeight: 400,
              }}
            >
              We Don&apos;t Just Serve Vibes.{" "}
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
                We Are The Vibe.
              </em>
            </h2>
            <p
              className="reveal delay-200 leading-relaxed mb-5"
              style={{
                color: "#4a4a4a",
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                lineHeight: 1.8,
              }}
            >
              Founded in 2016 by Executive Chef Derin, Taste Haven began as a
              passion project and grew into one of the most trusted names in
              luxury wedding and event catering across London and the South East.
            </p>
            <p
              className="reveal delay-300 leading-relaxed mb-8"
              style={{
                color: "#4a4a4a",
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                lineHeight: 1.8,
              }}
            >
              From our professional kitchen in London, we craft premium African,
              Caribbean, and Afro-fusion cuisine — beautifully presented,
              bursting with flavour, and delivered with the kind of service that
              leaves guests talking months later.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="reveal delay-400 inline-flex items-center gap-3 text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:gap-5"
              style={{
                color: "#1B3A2D",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.12em",
              }}
            >
              Start Your Journey
              <span
                className="w-10 h-px"
                style={{ background: "#C9A84C" }}
              />
            </a>
          </div>

          {/* Image grid */}
          <div className="reveal-right grid grid-cols-2 gap-3">
            <div
              className="col-span-2 h-64 rounded-sm overflow-hidden"
              style={{ background: "#1B3A2D" }}
            >
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #1B3A2D 0%, #2d5a42 50%, #1B3A2D 100%)",
                }}
              >
                <div className="text-center">
                  <div
                    className="font-[family-name:var(--font-display)] text-5xl font-light mb-2"
                    style={{ color: "#C9A84C" }}
                  >
                    TH
                  </div>
                  <div
                    className="text-xs tracking-[0.3em] uppercase"
                    style={{ color: "rgba(232,213,163,0.5)", fontFamily: "var(--font-body)" }}
                  >
                    Est. 2016
                  </div>
                </div>
              </div>
            </div>
            {[
              { label: "Weddings & Events", emoji: "💍" },
              { label: "Corporate Catering", emoji: "🏢" },
            ].map((card) => (
              <div
                key={card.label}
                className="h-40 rounded-sm flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #0D1F17 0%, #1B3A2D 100%)",
                }}
              >
                <div className="text-center px-4">
                  <div className="text-2xl mb-2">{card.emoji}</div>
                  <div
                    className="text-xs tracking-wider uppercase"
                    style={{
                      color: "rgba(232,213,163,0.7)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {card.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-16"
          style={{ borderTop: "1px solid rgba(27,58,45,0.12)" }}
          ref={ref}
        >
          {credentials.map((c, i) => (
            <div
              key={c.label}
              className={`reveal delay-${i * 100} flex flex-col items-center text-center gap-3 p-6 rounded-sm transition-shadow duration-300 hover:shadow-lg`}
              style={{
                background: "rgba(27,58,45,0.04)",
                border: "1px solid rgba(27,58,45,0.08)",
              }}
            >
              <c.icon size={28} style={{ color: "#C9A84C" }} />
              <div>
                <div
                  className="font-semibold text-sm"
                  style={{ color: "#1B3A2D", fontFamily: "var(--font-body)" }}
                >
                  {c.label}
                </div>
                <div
                  className="text-xs mt-1"
                  style={{
                    color: "rgba(27,58,45,0.55)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {c.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
