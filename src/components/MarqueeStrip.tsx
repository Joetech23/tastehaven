export default function MarqueeStrip({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden py-4"
      style={{
        background: "#C9A84C",
        borderTop: "1px solid rgba(201,168,76,0.5)",
        borderBottom: "1px solid rgba(201,168,76,0.5)",
      }}
    >
      <div className="marquee-track flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 px-8 text-xs tracking-[0.25em] uppercase font-semibold"
            style={{ color: "#0D1F17", fontFamily: "var(--font-body)" }}
          >
            {item}
            <span style={{ color: "rgba(13,31,23,0.4)" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
