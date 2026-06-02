"use client";
import { useState, useEffect } from "react";
import { Menu, X, Instagram } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(13,31,23,0.96)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-wide"
            style={{ color: "#C9A84C" }}
          >
            Taste Haven
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                className="text-sm tracking-widest uppercase transition-colors duration-200 hover:opacity-100"
                style={{
                  color: "rgba(232,213,163,0.7)",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.1em",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#C9A84C")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(232,213,163,0.7)")
                }
              >
                {l.label}
              </button>
            ))}
            <a
              href="https://www.instagram.com/tastehaven/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "rgba(232,213,163,0.7)" }}
              className="hover:text-[#C9A84C] transition-colors"
            >
              <Instagram size={18} />
            </a>
            <button
              onClick={() => handleNav("#contact")}
              className="px-5 py-2.5 text-xs tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: "#C9A84C",
                color: "#0D1F17",
                borderRadius: "2px",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.12em",
              }}
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            style={{ color: "#C9A84C" }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col justify-center items-center transition-all duration-500"
        style={{
          background: "#0D1F17",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transform: open ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <nav className="flex flex-col items-center gap-8">
          {links.map((l, i) => (
            <button
              key={l.label}
              onClick={() => handleNav(l.href)}
              className="font-[family-name:var(--font-display)] text-4xl font-light tracking-wide transition-colors"
              style={{
                color: "#E8D5A3",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contact")}
            className="mt-4 px-8 py-3 text-sm tracking-widest uppercase font-semibold"
            style={{
              background: "#C9A84C",
              color: "#0D1F17",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
            }}
          >
            Book Your Event
          </button>
          <a
            href="https://www.instagram.com/tastehaven/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm"
            style={{ color: "rgba(232,213,163,0.6)" }}
          >
            <Instagram size={16} /> @tastehaven
          </a>
        </nav>
      </div>

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <button
          onClick={() => handleNav("#contact")}
          className="shadow-2xl px-5 py-3 text-xs tracking-widest uppercase font-bold transition-transform active:scale-95"
          style={{
            background: "#C9A84C",
            color: "#0D1F17",
            borderRadius: "2px",
            fontFamily: "var(--font-body)",
            boxShadow: "0 8px 32px rgba(201,168,76,0.4)",
          }}
        >
          Get in Touch
        </button>
      </div>
    </>
  );
}
