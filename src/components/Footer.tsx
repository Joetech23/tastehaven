"use client";
import { Instagram } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "#070F0A",
        borderTop: "1px solid rgba(201,168,76,0.1)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div>
            <div
              className="font-[family-name:var(--font-display)] text-2xl font-semibold mb-3"
              style={{ color: "#C9A84C" }}
            >
              Taste Haven
            </div>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{
                color: "rgba(232,213,163,0.45)",
                fontFamily: "var(--font-body)",
                maxWidth: 240,
              }}
            >
              The UK&apos;s leading African, Caribbean &amp; Afro-fusion wedding
              and event caterer. Est. 2016.
            </p>
            <div className="flex gap-3">
              {[
                {
                  href: "https://www.instagram.com/tastehaven/",
                  label: "Instagram",
                  icon: <Instagram size={16} />,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-sm transition-all duration-200 hover:scale-110"
                  style={{
                    border: "1px solid rgba(201,168,76,0.2)",
                    color: "rgba(232,213,163,0.5)",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase font-semibold mb-4"
              style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
            >
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Gallery", href: "#gallery" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm transition-colors duration-200 w-fit"
                  style={{ color: "rgba(232,213,163,0.45)", fontFamily: "var(--font-body)" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#C9A84C")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(232,213,163,0.45)")
                  }
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Coverage */}
          <div>
            <h4
              className="text-xs tracking-[0.2em] uppercase font-semibold mb-4"
              style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
            >
              Coverage Area
            </h4>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(232,213,163,0.45)", fontFamily: "var(--font-body)" }}
            >
              London · Kent · Essex · Hampshire
              <br />
              Milton Keynes · Oxfordshire
              <br />
              Hertfordshire · East Sussex
              <br />
              Surrey · Southampton · Guildford
              <br />
              &amp; Beyond
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10 pt-8"
          style={{ borderTop: "1px solid rgba(201,168,76,0.08)" }}
        >
          <p
            className="text-xs"
            style={{ color: "rgba(232,213,163,0.3)", fontFamily: "var(--font-body)" }}
          >
            © {year} Taste Haven. All rights reserved. IOSH Certified · Food Safety Accredited · £10M Insured
          </p>
          <a
            href="https://tastehaven.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors"
            style={{ color: "rgba(232,213,163,0.3)", fontFamily: "var(--font-body)" }}
          >
            tastehaven.co.uk
          </a>
        </div>
      </div>
    </footer>
  );
}
