"use client";

const freeFeatures = [
  "Access the full FM system",
  "Start building your proof",
  "Check in across all 9 domains",
  "View your FM Score",
  "1 coach assigned",
  "Limited proof packet exports",
];

const proFeatures = [
  "Everything in Free",
  "Full proof packet exports (PDF)",
  "Advanced narrative tools",
  "All 5 coaches unlocked",
  "Priority document review",
  "Employer / landlord letter templates",
  "Monthly progress report",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24" style={{ background: "#06080d" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "#ED7824", fontFamily: "monospace" }}
          >
            Access
          </div>
          <h2
            className="font-black uppercase leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Start Free.
            <br />
            Go Further When You&apos;re Ready.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <div
            className="p-8"
            style={{
              background: "#0c1018",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div
              className="text-xs tracking-widest uppercase mb-2"
              style={{ color: "#64748b", fontFamily: "monospace" }}
            >
              Free
            </div>
            <div
              className="font-black text-4xl mb-1"
              style={{ color: "#e2e8f0", fontFamily: "monospace" }}
            >
              $0
            </div>
            <div
              className="text-xs mb-8"
              style={{ color: "#64748b", fontFamily: "monospace" }}
            >
              Always free. No card required.
            </div>

            <div className="flex flex-col gap-3 mb-10">
              {freeFeatures.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <span
                    className="text-xs mt-0.5 shrink-0"
                    style={{ color: "#64748b", fontFamily: "monospace" }}
                  >
                    [+]
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "#64748b" }}
                  >
                    {f}
                  </span>
                </div>
              ))}
            </div>

            <button
              className="w-full py-4 text-sm font-black tracking-widest uppercase transition-all"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#e2e8f0",
                background: "transparent",
                fontFamily: "monospace",
              }}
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
              Start Free
            </button>
          </div>

          {/* Pro */}
          <div
            className="relative p-8"
            style={{
              background: "#0c1018",
              border: "1px solid rgba(237,120,36,0.35)",
            }}
          >
            {/* Top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: "#ED7824" }}
            />

            <div className="flex items-center gap-3 mb-2">
              <div
                className="text-xs tracking-widest uppercase"
                style={{ color: "#ED7824", fontFamily: "monospace" }}
              >
                Pro
              </div>
              <span
                className="text-xs px-2 py-0.5 font-bold tracking-widest uppercase"
                style={{
                  background: "rgba(237,120,36,0.10)",
                  color: "#ED7824",
                  border: "1px solid rgba(237,120,36,0.35)",
                  fontFamily: "monospace",
                }}
              >
                Recommended
              </span>
            </div>

            <div
              className="font-black text-4xl mb-1"
              style={{ color: "#ED7824", fontFamily: "monospace" }}
            >
              $9
              <span
                className="text-base font-normal ml-1"
                style={{ color: "#64748b" }}
              >
                /mo
              </span>
            </div>
            <div
              className="text-xs mb-8"
              style={{ color: "#64748b", fontFamily: "monospace" }}
            >
              Or refer 5 people and unlock for free.
            </div>

            <div className="flex flex-col gap-3 mb-10">
              {proFeatures.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <span
                    className="text-xs mt-0.5 shrink-0"
                    style={{ color: "#ED7824", fontFamily: "monospace" }}
                  >
                    [+]
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "#e2e8f0" }}
                  >
                    {f}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button
                className="w-full py-4 text-sm font-black tracking-widest uppercase transition-all"
                style={{
                  background: "#ED7824",
                  color: "#06080d",
                  fontFamily: "monospace",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLButtonElement).style.opacity = "0.85")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLButtonElement).style.opacity = "1")
                }
              >
                Unlock Pro
              </button>
              <button
                className="w-full py-3 text-xs tracking-widest uppercase transition-all"
                style={{
                  border: "1px solid rgba(237,120,36,0.35)",
                  color: "#ED7824",
                  background: "transparent",
                  fontFamily: "monospace",
                }}
              >
                Refer 5, Unlock Free
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
