"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: "rgba(6,8,13,0.92)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="flex items-center gap-2">
        <span
          className="text-lg font-black tracking-widest uppercase"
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

      <div className="hidden md:flex items-center gap-8">
        {["How It Works", "Coaches", "Pricing"].map((item) => (
          <button
            key={item}
            onClick={() => {
              const id = item.toLowerCase().replace(/\s+/g, "-");
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-sm tracking-wide uppercase transition-colors"
            style={{ color: "#64748b", fontFamily: "monospace" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLButtonElement).style.color = "#e2e8f0")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLButtonElement).style.color = "#64748b")
            }
          >
            {item}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Link
          href="/dashboard"
          className="px-4 py-2 text-sm font-bold tracking-widest uppercase transition-all"
          style={{
            background: "transparent",
            color: "#00FF41",
            fontFamily: "monospace",
            border: "1px solid rgba(0,255,65,0.4)",
            textDecoration: "none",
          }}
        >
          LAUNCH APP
        </Link>
        <button
          className="px-4 py-2 text-sm font-bold tracking-widest uppercase transition-all"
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
          Start Free
        </button>
      </div>
    </nav>
  );
}
