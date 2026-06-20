"use client";
import { useReveal } from "@/hooks/useReveal";
import { Instagram } from "lucide-react";

const placeholders = [
  { label: "Wedding Feast", size: "large", gradient: "linear-gradient(135deg,#1B3A2D 0%,#2d5a42 100%)" },
  { label: "Plated Course", size: "small", gradient: "linear-gradient(135deg,#0D1F17 0%,#1B3A2D 100%)" },
  { label: "Buffet Spread", size: "small", gradient: "linear-gradient(135deg,#2d5a42 0%,#0D1F17 100%)" },
  { label: "Canapés", size: "small", gradient: "linear-gradient(135deg,#1B3A2D 0%,#3a6b50 100%)" },
  { label: "Bowl Service", size: "large", gradient: "linear-gradient(135deg,#3a6b50 0%,#1B3A2D 100%)" },
  { label: "Family Style", size: "small", gradient: "linear-gradient(135deg,#0D1F17 0%,#2d5a42 100%)" },
];

export default function GallerySection() {
  const { ref } = useReveal();

  return (
    <section
      id="gallery"
      className="py-28 md:py-36"
      style={{ background: "#F5F0E8" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14" ref={ref}>
          <p
            className="reveal text-xs tracking-[0.3em] uppercase mb-4 font-semibold"
            style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
          >
            Visual Feast
          </p>
          <h2
            className="reveal delay-100 font-[family-name:var(--font-display)] leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "#1B3A2D",
              fontWeight: 400,
            }}
          >
            Food Worth{" "}
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
              Remembering
            </em>
          </h2>
          <p
            className="reveal delay-200 mt-4"
            style={{
              color: "rgba(27,58,45,0.6)",
              fontFamily: "var(--font-body)",
            }}
          >
            Follow us on Instagram for the latest from our events
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3" ref={ref}>
          {placeholders.map((p, i) => (
            <a
              key={i}
              href="https://www.instagram.com/tastehaven/"
              target="_blank"
              rel="noopener noreferrer"
              className={`reveal delay-${(i % 3) * 100} group relative overflow-hidden rounded-sm ${
                p.size === "large" ? "row-span-2" : ""
              }`}
              style={{ minHeight: p.size === "large" ? "360px" : "172px" }}
            >
              <div
                className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-110"
                style={{ background: p.gradient }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: "rgba(13,31,23,0.6)" }}
              >
                <div className="text-center">
                  <Instagram size={28} style={{ color: "#C9A84C", margin: "0 auto 8px" }} />
                  <div
                    className="text-xs tracking-widest uppercase"
                    style={{ color: "#E8D5A3", fontFamily: "var(--font-body)" }}
                  >
                    View on Instagram
                  </div>
                </div>
              </div>
              <div
                className="absolute bottom-3 left-3 text-xs tracking-wider uppercase opacity-60 group-hover:opacity-0 transition-opacity"
                style={{ color: "#E8D5A3", fontFamily: "var(--font-body)" }}
              >
                {p.label}
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10" ref={ref}>
          <a
            href="https://www.instagram.com/tastehaven/"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal inline-flex items-center gap-3 px-7 py-3.5 text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
            style={{
              border: "1px solid rgba(27,58,45,0.25)",
              color: "#1B3A2D",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
            }}
          >
            <Instagram size={16} />
            Follow @tastehaven
          </a>
        </div>
      </div>
    </section>
  );
}
