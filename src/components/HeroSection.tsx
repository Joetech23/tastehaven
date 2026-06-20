"use client";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 4,
}));

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const dots: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = Array.from(
      { length: 60 },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      })
    );

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${d.alpha})`;
        ctx.fill();
      });
      // draw lines between close dots
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(201,168,76,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden"
      style={{ background: "#0D1F17" }}
    >
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.7 }}
      />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(27,58,45,0.4) 0%, rgba(13,31,23,0.8) 100%)",
        }}
      />

      {/* Decorative corner lines */}
      <div
        className="absolute top-24 left-8 md:left-16 w-16 h-16"
        style={{
          borderTop: "1px solid rgba(201,168,76,0.4)",
          borderLeft: "1px solid rgba(201,168,76,0.4)",
        }}
      />
      <div
        className="absolute top-24 right-8 md:right-16 w-16 h-16"
        style={{
          borderTop: "1px solid rgba(201,168,76,0.4)",
          borderRight: "1px solid rgba(201,168,76,0.4)",
        }}
      />
      <div
        className="absolute bottom-16 left-8 md:left-16 w-16 h-16"
        style={{
          borderBottom: "1px solid rgba(201,168,76,0.4)",
          borderLeft: "1px solid rgba(201,168,76,0.4)",
        }}
      />
      <div
        className="absolute bottom-16 right-8 md:right-16 w-16 h-16"
        style={{
          borderBottom: "1px solid rgba(201,168,76,0.4)",
          borderRight: "1px solid rgba(201,168,76,0.4)",
        }}
      />

      {/* Floating spice particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `rgba(201,168,76,0.3)`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          className="hero-animate hero-animate-1 text-xs md:text-sm tracking-[0.3em] uppercase mb-6"
          style={{
            color: "#C9A84C",
            fontFamily: "var(--font-body)",
            fontWeight: 500,
          }}
        >
          Founded 2016 · London & South East England
        </p>

        <h1
          className="hero-animate hero-animate-2 font-[family-name:var(--font-display)] leading-none mb-4"
          style={{
            fontSize: "clamp(3rem, 8vw, 7rem)",
            color: "#F5F0E8",
            fontWeight: 300,
            letterSpacing: "-0.01em",
          }}
        >
          Where Every Dish
          <br />
          <em
            className="gold-shimmer"
            style={{ fontStyle: "italic", fontWeight: 400 }}
          >
            Tells a Story
          </em>
        </h1>

        <p
          className="hero-animate hero-animate-3 max-w-2xl mx-auto mt-6 leading-relaxed"
          style={{
            color: "rgba(232,213,163,0.75)",
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
          }}
        >
          The UK&apos;s most celebrated African, Caribbean &amp; Afro-fusion wedding
          caterer. Bold flavours. Elegant presentation. Memories that last a
          lifetime.
        </p>

        <div className="hero-animate hero-animate-4 flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "#C9A84C",
              color: "#0D1F17",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.12em",
              boxShadow: "0 8px 40px rgba(201,168,76,0.3)",
            }}
          >
            Book Your Event
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
            style={{
              border: "1px solid rgba(201,168,76,0.4)",
              color: "#E8D5A3",
              borderRadius: "2px",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.12em",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "rgba(201,168,76,0.9)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)")
            }
          >
            Explore Our Food
          </a>
        </div>

        {/* Stats */}
        <div
          className="hero-animate hero-animate-5 grid grid-cols-3 gap-6 mt-16 pt-10 max-w-lg mx-auto"
          style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}
        >
          {[
            { num: "9+", label: "Years Established" },
            { num: "500+", label: "Events Catered" },
            { num: "£10M", label: "Liability Insured" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold"
                style={{ color: "#C9A84C" }}
              >
                {s.num}
              </div>
              <div
                className="text-xs mt-1 tracking-wider uppercase"
                style={{
                  color: "rgba(232,213,163,0.5)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() =>
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        style={{ color: "rgba(201,168,76,0.5)" }}
        aria-label="Scroll down"
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Discover
        </span>
        <ChevronDown size={16} />
      </button>
    </section>
  );
}
