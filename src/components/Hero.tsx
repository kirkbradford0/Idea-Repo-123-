"use client";

"use client";

const stats = [
  { value: "12,400+", label: "Verified Users" },
  { value: "9", label: "Domains Tracked" },
  { value: "840K+", label: "Actions Logged" },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-0"
      style={{ background: "#06080d" }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 mb-8 px-3 py-1 text-xs tracking-widest uppercase"
          style={{
            border: "1px solid rgba(237,120,36,0.35)",
            color: "#ED7824",
            fontFamily: "monospace",
            background: "rgba(237,120,36,0.05)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ background: "#ED7824" }}
          />
          Justice-Impacted. Not Justice-Defined.
        </div>

        {/* Main headline */}
        <h1
          className="font-black uppercase leading-none tracking-tight mb-6"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            color: "#e2e8f0",
            letterSpacing: "-0.02em",
            lineHeight: "0.92",
          }}
        >
          PROOF.
          <br />
          <span style={{ color: "#ED7824" }}>RECEIPTS.</span>
          <br />
          READINESS.
        </h1>

        {/* Subhead */}
        <p
          className="max-w-2xl mb-10 leading-relaxed"
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "#64748b",
            fontFamily: "monospace",
          }}
        >
          Every landlord and employer gets a printout of your past.
          <br />
          <span style={{ color: "#e2e8f0" }}>
            Here is how you shut them up with yours.
          </span>
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-20">
          <button
            className="px-8 py-4 font-black text-sm tracking-widest uppercase transition-all"
            style={{
              background: "#ED7824",
              color: "#06080d",
              fontFamily: "monospace",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLButtonElement).style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLButtonElement).style.transform = "translateY(0)")
            }
          >
            Start Building Proof
          </button>
          <button
            className="px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all"
            style={{
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#e2e8f0",
              background: "transparent",
              fontFamily: "monospace",
            }}
            onClick={() =>
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            onMouseEnter={(e) => {
              const btn = e.target as HTMLButtonElement;
              btn.style.borderColor = "rgba(237,120,36,0.35)";
              btn.style.color = "#ED7824";
            }}
            onMouseLeave={(e) => {
              const btn = e.target as HTMLButtonElement;
              btn.style.borderColor = "rgba(255,255,255,0.15)";
              btn.style.color = "#e2e8f0";
            }}
          >
            See How It Works
          </button>
        </div>

        {/* Stat strip */}
        <div
          className="flex flex-wrap gap-0 border-t"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="flex-1 min-w-[120px] py-6 pr-8"
              style={{
                borderRight:
                  i < stats.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
                paddingLeft: i === 0 ? "0" : "2rem",
              }}
            >
              <div
                className="text-2xl font-black tracking-tight"
                style={{ color: "#ED7824", fontFamily: "monospace" }}
              >
                {s.value}
              </div>
              <div
                className="text-xs tracking-widest uppercase mt-1"
                style={{ color: "#64748b", fontFamily: "monospace" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
