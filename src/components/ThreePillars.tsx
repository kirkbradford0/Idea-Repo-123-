const pillars = [
  {
    icon: "[ P ]",
    title: "PROOF",
    subtitle: "Outward-Facing Evidence",
    description:
      "Every completed program, every clean drug test, every job held — documented, verified, exportable. Your paper trail, built by you, for them.",
    status: "Active",
    statusColor: "#22c55e",
  },
  {
    icon: "[ N ]",
    title: "NARRATIVE",
    subtitle: "Shape Your Story",
    description:
      "Gatekeepers decide in 30 seconds. Your narrative tools help you frame your arc for employers, landlords, and courts before they frame it for you.",
    status: "Beta",
    statusColor: "#ED7824",
  },
  {
    icon: "[ T ]",
    title: "FM TOOLS",
    subtitle: "Private Workspace",
    description:
      "A secure personal workspace to organize your documents, track your domains, run your coaches, and build the packet that opens doors.",
    status: "Coming Q3",
    statusColor: "#64748b",
  },
];

export default function ThreePillars() {
  return (
    <section className="py-24" style={{ background: "#06080d" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "#ED7824", fontFamily: "monospace" }}
          >
            The System
          </div>
          <h2
            className="font-black uppercase leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Three Pillars.
            <br />
            One File That Travels With You.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="relative flex flex-col p-8"
              style={{
                background: "#0c1018",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: "rgba(237,120,36,0.35)" }}
              />

              <div
                className="text-2xl font-black mb-6"
                style={{ color: "#ED7824", fontFamily: "monospace" }}
              >
                {p.icon}
              </div>

              <div
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: p.statusColor, fontFamily: "monospace" }}
              >
                {p.status}
              </div>

              <h3
                className="text-xl font-black uppercase tracking-wide mb-1"
                style={{ color: "#e2e8f0" }}
              >
                {p.title}
              </h3>
              <div
                className="text-xs tracking-widest uppercase mb-5"
                style={{ color: "#64748b", fontFamily: "monospace" }}
              >
                {p.subtitle}
              </div>

              <p
                className="text-sm leading-relaxed flex-1"
                style={{ color: "#64748b" }}
              >
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
