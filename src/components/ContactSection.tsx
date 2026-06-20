"use client";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { Send, CheckCircle, Instagram, Phone, Mail } from "lucide-react";

const eventTypes = [
  "Wedding",
  "Corporate Event",
  "Birthday / Milestone",
  "Award Ceremony",
  "Other",
];

export default function ContactSection() {
  const { ref } = useReveal();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
    guests: "",
    date: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="py-28 md:py-36"
      style={{ background: "#0D1F17" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left info */}
          <div ref={ref}>
            <p
              className="reveal text-xs tracking-[0.3em] uppercase mb-4 font-semibold"
              style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
            >
              Get In Touch
            </p>
            <h2
              className="reveal delay-100 font-[family-name:var(--font-display)] leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                color: "#F5F0E8",
                fontWeight: 400,
              }}
            >
              Your Dream Event{" "}
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
                Starts Here
              </em>
            </h2>
            <p
              className="reveal delay-200 leading-relaxed mb-10"
              style={{
                color: "rgba(232,213,163,0.6)",
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                lineHeight: 1.8,
              }}
            >
              Tell us about your event and we&apos;ll craft a personalised menu and
              proposal just for you. We cover London and the South East —
              wherever your celebration takes place.
            </p>

            {/* Contact options */}
            <div className="reveal delay-300 flex flex-col gap-5 mb-10">
              <a
                href="https://www.instagram.com/tastehaven/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-sm shrink-0 transition-all duration-200 group-hover:scale-110"
                  style={{ background: "rgba(201,168,76,0.12)" }}
                >
                  <Instagram size={20} style={{ color: "#C9A84C" }} />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "#E8D5A3", fontFamily: "var(--font-body)" }}
                  >
                    @tastehaven
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "rgba(232,213,163,0.45)", fontFamily: "var(--font-body)" }}
                  >
                    DM us on Instagram
                  </div>
                </div>
              </a>
              <a
                href="https://tastehaven.co.uk/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-sm shrink-0 transition-all duration-200 group-hover:scale-110"
                  style={{ background: "rgba(201,168,76,0.12)" }}
                >
                  <Mail size={20} style={{ color: "#C9A84C" }} />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "#E8D5A3", fontFamily: "var(--font-body)" }}
                  >
                    tastehaven.co.uk
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "rgba(232,213,163,0.45)", fontFamily: "var(--font-body)" }}
                  >
                    Visit our website
                  </div>
                </div>
              </a>
            </div>

            {/* Coverage */}
            <div
              className="reveal delay-400 p-5 rounded-sm"
              style={{ background: "rgba(27,58,45,0.4)", border: "1px solid rgba(201,168,76,0.1)" }}
            >
              <p
                className="text-xs tracking-widest uppercase mb-2 font-semibold"
                style={{ color: "#C9A84C", fontFamily: "var(--font-body)" }}
              >
                We Cover
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(232,213,163,0.6)", fontFamily: "var(--font-body)" }}
              >
                London · Kent · Essex · Hampshire · Milton Keynes · Oxfordshire ·
                Hertfordshire · East Sussex · Surrey · Southampton ·
                Northampton · Guildford &amp; Beyond
              </p>
            </div>
          </div>

          {/* Form */}
          <div ref={ref}>
            {submitted ? (
              <div
                className="reveal h-full flex flex-col items-center justify-center text-center gap-6 py-16"
                style={{
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "2px",
                  background: "rgba(27,58,45,0.3)",
                }}
              >
                <CheckCircle size={56} style={{ color: "#C9A84C" }} />
                <div>
                  <h3
                    className="font-[family-name:var(--font-display)] text-3xl mb-2"
                    style={{ color: "#F5F0E8" }}
                  >
                    Thank You!
                  </h3>
                  <p
                    style={{ color: "rgba(232,213,163,0.6)", fontFamily: "var(--font-body)" }}
                  >
                    We&apos;ve received your enquiry and will be in touch shortly to
                    craft something special for you.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="reveal flex flex-col gap-5"
              >
                <div className="grid grid-cols-2 gap-5">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      placeholder=" "
                      required
                      value={form.name}
                      onChange={handleChange}
                    />
                    <label htmlFor="name">Your Name *</label>
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder=" "
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                    <label htmlFor="email">Email Address *</label>
                  </div>
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    placeholder=" "
                    value={form.phone}
                    onChange={handleChange}
                  />
                  <label htmlFor="phone">Phone Number</label>
                </div>
                <div className="form-group">
                  <select
                    name="event"
                    id="event"
                    value={form.event}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled />
                    {eventTypes.map((t) => (
                      <option key={t} value={t} style={{ background: "#0D1F17" }}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="event">Event Type *</label>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div className="form-group">
                    <input
                      type="number"
                      name="guests"
                      id="guests"
                      placeholder=" "
                      value={form.guests}
                      onChange={handleChange}
                    />
                    <label htmlFor="guests">Guest Count</label>
                  </div>
                  <div className="form-group">
                    <input
                      type="date"
                      name="date"
                      id="date"
                      placeholder=" "
                      value={form.date}
                      onChange={handleChange}
                    />
                    <label htmlFor="date">Event Date</label>
                  </div>
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    id="message"
                    placeholder=" "
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    style={{ resize: "none" }}
                  />
                  <label htmlFor="message">Tell Us About Your Vision</label>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-3 py-4 text-sm tracking-widest uppercase font-bold transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: loading ? "rgba(201,168,76,0.7)" : "#C9A84C",
                    color: "#0D1F17",
                    borderRadius: "2px",
                    fontFamily: "var(--font-body)",
                    boxShadow: "0 8px 40px rgba(201,168,76,0.2)",
                  }}
                >
                  {loading ? (
                    <>
                      <span
                        className="w-4 h-4 border-2 rounded-full animate-spin"
                        style={{
                          borderColor: "rgba(13,31,23,0.3)",
                          borderTopColor: "#0D1F17",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
