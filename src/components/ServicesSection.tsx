"use client";
import { useReveal } from "@/hooks/useReveal";

const services = [
  {
    title: "Buffet Service",
    desc: "A lavish spread of dishes elegantly laid out for your guests to explore. The most social and budget-conscious option without sacrificing presentation.",
    icon: "🍽️",
    tag: "Most Popular",
  },
  {
    title: "Family Style Bowl",
    desc: "Large, beautiful serving bowls and platters brought directly to each table — sharing the way our cultures were meant to eat.",
    icon: "🥘",
    tag: "Most Festive",
  },
  {
    title: "Plated Service",
    desc: "A classic three-course experience — starter, main, dessert — served individually with the elegance befitting your special occasion.",
    icon: "👨‍🍳",
    tag: "Most Elegant",
  },
  {
    title: "Canapé Service",
    desc: "Bite-sized, flavour-packed appetisers circulated by our team. Perfect for receptions, cocktail hours, and keeping guests talking.",
    icon: "✨",
    tag: "Most Social",
  },
  {
    title: "Bowl Food Service",
    desc: "Generous individual portions served in hand-sized bowls — ideal for standing receptions where guests mingle freely without missing a beat.",
    icon: "🫙",
    tag: "Most Dynamic",
  },
  {
    title: "Corporate Events",
    desc: "From NHS award ceremonies to company milestones — we bring the same premium catering standards that make every corporate event unforgettable.",
    icon: "🏆",
    tag: "Professional",
  },
];

const cuisines = ["African", "Caribbean", "Afro-Fusion", "English", "Halal Options"];

export default function ServicesSection() {
  const { ref } = useReveal();

  return (
    <section
      id="services"
      className="py-28 md:py-36"
      style={{ background: "#0D1F17" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <p
            className="reveal text-xs tracking-[0.3em] uppercase mb-4 font-semibold"
            style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
          >
            What We Offer
          </p>
          <h2
            className="reveal delay-100 font-[family-name:var(--font-display)] leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "#F5F0E8",
              fontWeight: 400,
            }}
          >
            Five Ways to{" "}
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
              Experience Our Food
            </em>
          </h2>
          <p
            className="reveal delay-200 max-w-xl mx-auto mt-4"
            style={{
              color: "rgba(232,213,163,0.6)",
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              lineHeight: 1.7,
            }}
          >
            Every event is unique. We tailor your service style to match your
            vision, venue, and guests.
          </p>

          {/* Cuisine tags */}
          <div className="reveal delay-300 flex flex-wrap justify-center gap-2 mt-8">
            {cuisines.map((c) => (
              <span
                key={c}
                className="px-4 py-1.5 text-xs tracking-widest uppercase"
                style={{
                  border: "1px solid rgba(201,168,76,0.3)",
                  color: "rgba(232,213,163,0.7)",
                  borderRadius: "2px",
                  fontFamily: "var(--font-body)",
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" ref={ref}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`reveal delay-${(i % 3) * 100} group p-8 rounded-sm transition-all duration-400 cursor-default`}
              style={{
                background: "rgba(27,58,45,0.4)",
                border: "1px solid rgba(201,168,76,0.1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(27,58,45,0.7)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.35)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(27,58,45,0.4)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.1)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-3xl">{s.icon}</span>
                <span
                  className="text-xs tracking-wider uppercase px-3 py-1"
                  style={{
                    background: "rgba(201,168,76,0.12)",
                    color: "#C9A84C",
                    borderRadius: "2px",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {s.tag}
                </span>
              </div>
              <h3
                className="font-[family-name:var(--font-display)] text-2xl mb-3"
                style={{ color: "#E8D5A3", fontWeight: 500 }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  color: "rgba(232,213,163,0.55)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                  lineHeight: 1.75,
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14" ref={ref}>
          <p
            className="reveal mb-6"
            style={{
              color: "rgba(232,213,163,0.55)",
              fontFamily: "var(--font-body)",
            }}
          >
            Menus are fully personalised — contact us to discuss your vision.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="reveal delay-100 inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: "#C9A84C",
              color: "#0D1F17",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
              boxShadow: "0 8px 40px rgba(201,168,76,0.25)",
            }}
          >
            Request a Custom Menu
          </a>
        </div>
      </div>
    </section>
  );
}
