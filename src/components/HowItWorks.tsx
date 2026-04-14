const steps = [
  {
    num: "01",
    title: "Check In",
    description:
      "Log your daily actions across 9 life domains. Every step counts toward your score.",
  },
  {
    num: "02",
    title: "Build Receipts",
    description:
      "FM converts your check-ins into verified, timestamped evidence of real-world progress.",
  },
  {
    num: "03",
    title: "Shape Your Story",
    description:
      "Your coach helps you frame your arc into language that lands with gatekeepers.",
  },
  {
    num: "04",
    title: "Present Your Proof",
    description:
      "Export a one-page proof packet. Walk into that room with something they can't ignore.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24" style={{ background: "#0c1018" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "#ED7824", fontFamily: "monospace" }}
          >
            The Process
          </div>
          <h2
            className="font-black uppercase leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Four Steps.
            <br />
            One Direction: Forward.
          </h2>
        </div>

        {/* Desktop: horizontal flow */}
        <div className="hidden md:grid grid-cols-4 gap-0 relative">
          {/* Connecting line */}
          <div
            className="absolute top-8 left-[12.5%] right-[12.5%] h-px"
            style={{ background: "rgba(237,120,36,0.35)" }}
          />

          {steps.map((step) => (
            <div key={step.num} className="relative flex flex-col items-start px-6 pt-0">
              {/* Step number circle */}
              <div
                className="relative z-10 w-16 h-16 flex items-center justify-center mb-6 text-sm font-black"
                style={{
                  background: "#06080d",
                  border: "2px solid #ED7824",
                  color: "#ED7824",
                  fontFamily: "monospace",
                }}
              >
                {step.num}
              </div>

              <h3
                className="font-black uppercase tracking-wide mb-3"
                style={{ color: "#e2e8f0", fontSize: "1rem" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#64748b", fontFamily: "monospace" }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden flex flex-col gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 flex items-center justify-center shrink-0 text-xs font-black"
                  style={{
                    background: "#06080d",
                    border: "2px solid #ED7824",
                    color: "#ED7824",
                    fontFamily: "monospace",
                  }}
                >
                  {step.num}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="w-px flex-1 my-2"
                    style={{ background: "rgba(237,120,36,0.35)", minHeight: "3rem" }}
                  />
                )}
              </div>
              <div className="pb-10">
                <h3
                  className="font-black uppercase tracking-wide mb-2"
                  style={{ color: "#e2e8f0" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#64748b", fontFamily: "monospace" }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
