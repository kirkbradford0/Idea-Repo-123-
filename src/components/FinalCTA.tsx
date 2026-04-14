"use client";

export default function FinalCTA() {
  return (
    <>
      {/* Final CTA section */}
      <section
        className="relative py-32"
        style={{ background: "#0c1018" }}
      >
        {/* Corner accents */}
        <div
          className="absolute top-0 left-0 w-32 h-0.5"
          style={{ background: "#ED7824" }}
        />
        <div
          className="absolute top-0 left-0 w-0.5 h-32"
          style={{ background: "#ED7824" }}
        />
        <div
          className="absolute bottom-0 right-0 w-32 h-0.5"
          style={{ background: "#ED7824" }}
        />
        <div
          className="absolute bottom-0 right-0 w-0.5 h-32"
          style={{ background: "#ED7824" }}
        />

        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="font-black uppercase leading-tight mb-6"
            style={{
              fontSize: "clamp(2rem, 6vw, 4rem)",
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Your record follows you.
            <br />
            <span style={{ color: "#ED7824" }}>
              Start making your proof follow louder.
            </span>
          </h2>

          <p
            className="mb-10 max-w-xl mx-auto"
            style={{ color: "#64748b", fontFamily: "monospace", fontSize: "1rem" }}
          >
            Free to start. No card required. Built for people who are done
            waiting for a system that was never designed to help them.
          </p>

          <button
            className="px-12 py-5 font-black text-base tracking-widest uppercase transition-all"
            style={{
              background: "#ED7824",
              color: "#06080d",
              fontFamily: "monospace",
            }}
            onMouseEnter={(e) => {
              const btn = e.target as HTMLButtonElement;
              btn.style.transform = "translateY(-2px)";
              btn.style.boxShadow = "0 8px 32px rgba(237,120,36,0.3)";
            }}
            onMouseLeave={(e) => {
              const btn = e.target as HTMLButtonElement;
              btn.style.transform = "translateY(0)";
              btn.style.boxShadow = "none";
            }}
          >
            Build Your Proof File
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12"
        style={{
          background: "#06080d",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="text-xl font-black tracking-widest uppercase"
                  style={{ color: "#ED7824", fontFamily: "monospace" }}
                >
                  FM
                </span>
                <span
                  className="text-sm font-semibold tracking-widest uppercase"
                  style={{ color: "#e2e8f0" }}
                >
                  Felon&apos;s Melon
                </span>
              </div>
              <p
                className="text-xs max-w-xs"
                style={{ color: "#64748b", fontFamily: "monospace" }}
              >
                Proof infrastructure for justice-impacted people.
              </p>
            </div>

            <div className="flex flex-wrap gap-8">
              {[
                ["Product", ["How It Works", "Coaches", "FM Score"]],
                ["Support", ["FAQ", "Contact", "Privacy"]],
              ].map(([section, links]) => (
                <div key={section as string}>
                  <div
                    className="text-xs tracking-widest uppercase mb-3"
                    style={{ color: "#64748b", fontFamily: "monospace" }}
                  >
                    {section as string}
                  </div>
                  <div className="flex flex-col gap-2">
                    {(links as string[]).map((link) => (
                      <button
                        key={link}
                        className="text-sm text-left transition-colors"
                        style={{ color: "#64748b" }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLButtonElement).style.color = "#e2e8f0")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLButtonElement).style.color = "#64748b")
                        }
                      >
                        {link}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-10 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <p
              className="text-xs"
              style={{ color: "#64748b", fontFamily: "monospace" }}
            >
              &copy; 2024 Felon&apos;s Melon. All rights reserved.
            </p>
            <p
              className="text-xs"
              style={{ color: "#64748b", fontFamily: "monospace" }}
            >
              Built for the ones the system forgot.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
