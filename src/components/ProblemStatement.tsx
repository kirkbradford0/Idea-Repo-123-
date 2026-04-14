export default function ProblemStatement() {
  return (
    <section
      className="py-24"
      style={{ background: "#0c1018" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="relative p-10 md:p-14"
          style={{
            border: "1px solid rgba(255,255,255,0.07)",
            background: "#06080d",
          }}
        >
          {/* Corner accent */}
          <div
            className="absolute top-0 left-0 w-16 h-0.5"
            style={{ background: "#ED7824" }}
          />
          <div
            className="absolute top-0 left-0 w-0.5 h-16"
            style={{ background: "#ED7824" }}
          />

          <div
            className="text-xs tracking-widest uppercase mb-6"
            style={{ color: "#ED7824", fontFamily: "monospace" }}
          >
            The Cost of a Record
          </div>

          <h2
            className="font-black uppercase leading-tight mb-8"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Your Record Is Already
            <br />
            Working Against You.
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p
                className="leading-relaxed mb-6"
                style={{ color: "#64748b", fontSize: "1.05rem" }}
              >
                A criminal record costs you{" "}
                <span style={{ color: "#e2e8f0", fontWeight: 700 }}>
                  10 to 40 percent of your lifetime earnings.
                </span>{" "}
                Not a bad year. Not a rough stretch. Your entire economic arc,
                compressed downward, permanently.
              </p>
              <p
                className="leading-relaxed mb-6"
                style={{ color: "#64748b", fontSize: "1.05rem" }}
              >
                Background check companies sell your data to landlords,
                employers, and lenders before you walk in the room. They get a
                file on you. You get rejected without a word spoken.
              </p>
              <p
                className="leading-relaxed"
                style={{ color: "#64748b", fontSize: "1.05rem" }}
              >
                The system wasn&apos;t built to track your growth. It was built
                to track your past. We built FM to{" "}
                <span style={{ color: "#ED7824", fontWeight: 700 }}>
                  change that math.
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {[
                {
                  stat: "10-40%",
                  label: "Lifetime earnings lost due to a record",
                  color: "#ED7824",
                },
                {
                  stat: "75%",
                  label: "Employers screen applicants for criminal history",
                  color: "#e2e8f0",
                },
                {
                  stat: "27M+",
                  label: "Americans blocked from housing due to record",
                  color: "#e2e8f0",
                },
                {
                  stat: "0",
                  label: "Systems built to show your growth — until now",
                  color: "#22c55e",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-4"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <span
                    className="font-black text-2xl shrink-0 w-24 text-right"
                    style={{ color: item.color, fontFamily: "monospace" }}
                  >
                    {item.stat}
                  </span>
                  <span
                    className="text-sm leading-snug pt-1"
                    style={{ color: "#64748b", fontFamily: "monospace" }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
