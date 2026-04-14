const domains = [
  { label: "Employment", score: 72, color: "#ED7824" },
  { label: "Housing", score: 58, color: "#ED7824" },
  { label: "Financial", score: 41, color: "#64748b" },
  { label: "Education", score: 85, color: "#22c55e" },
  { label: "Mental Health", score: 33, color: "#64748b" },
  { label: "Substance", score: 90, color: "#22c55e" },
  { label: "Legal", score: 65, color: "#ED7824" },
  { label: "Family", score: 48, color: "#64748b" },
  { label: "Community", score: 77, color: "#ED7824" },
];

export default function FMScore() {
  return (
    <section className="py-24" style={{ background: "#0c1018" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "#ED7824", fontFamily: "monospace" }}
            >
              FM Score
            </div>
            <h2
              className="font-black uppercase leading-tight mb-6"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "#e2e8f0",
                letterSpacing: "-0.02em",
              }}
            >
              Your Proof Score.
              <br />
              Built From Real
              <br />
              Verified Actions.
            </h2>
            <p
              className="leading-relaxed mb-8"
              style={{ color: "#64748b", fontSize: "1rem", fontFamily: "monospace" }}
            >
              Nine domains. One score. It doesn&apos;t measure who you were —
              it measures what you&apos;ve done since.
            </p>

            <div
              className="inline-flex items-center gap-3 px-4 py-3"
              style={{
                border: "1px solid rgba(237,120,36,0.35)",
                background: "rgba(237,120,36,0.05)",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <rect
                  x="1"
                  y="1"
                  width="14"
                  height="14"
                  stroke="#ED7824"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <path d="M5 8h6M8 5v6" stroke="#ED7824" strokeWidth="1" />
              </svg>
              <span
                className="text-xs tracking-wide"
                style={{ color: "#ED7824", fontFamily: "monospace" }}
              >
                Full score visible after onboarding
              </span>
            </div>
          </div>

          {/* Score mockup */}
          <div
            className="p-8"
            style={{
              background: "#06080d",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {/* Ring mockup */}
            <div className="flex items-center gap-6 mb-8">
              <div className="relative w-24 h-24 shrink-0">
                <svg viewBox="0 0 96 96" className="w-full h-full -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke="#ED7824"
                    strokeWidth="8"
                    strokeDasharray="251"
                    strokeDashoffset="75"
                    strokeLinecap="butt"
                  />
                </svg>
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center"
                  style={{ transform: "rotate(0deg)" }}
                >
                  <span
                    className="text-xl font-black leading-none"
                    style={{ color: "#ED7824", fontFamily: "monospace" }}
                  >
                    62
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "#64748b", fontFamily: "monospace" }}
                  >
                    /100
                  </span>
                </div>
              </div>
              <div>
                <div
                  className="text-xs tracking-widest uppercase mb-1"
                  style={{ color: "#64748b", fontFamily: "monospace" }}
                >
                  Overall FM Score
                </div>
                <div
                  className="font-black text-2xl"
                  style={{ color: "#e2e8f0" }}
                >
                  Building
                </div>
                <div
                  className="text-xs mt-1"
                  style={{ color: "#64748b", fontFamily: "monospace" }}
                >
                  +8 pts this month
                </div>
              </div>
            </div>

            {/* Domain grid */}
            <div className="flex flex-col gap-2">
              {domains.map((d) => (
                <div key={d.label} className="flex items-center gap-3">
                  <span
                    className="text-xs w-24 shrink-0"
                    style={{ color: "#64748b", fontFamily: "monospace" }}
                  >
                    {d.label}
                  </span>
                  <div
                    className="flex-1 h-1.5 rounded-none"
                    style={{ background: "rgba(255,255,255,0.07)" }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${d.score}%`,
                        background: d.color,
                      }}
                    />
                  </div>
                  <span
                    className="text-xs w-8 text-right"
                    style={{ color: d.color, fontFamily: "monospace" }}
                  >
                    {d.score}
                  </span>
                </div>
              ))}
            </div>

            {/* Locked overlay hint */}
            <div
              className="mt-6 flex items-center justify-center gap-2 py-3"
              style={{
                border: "1px dashed rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: "#64748b", fontFamily: "monospace" }}
              >
                Complete onboarding to unlock your real score
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
