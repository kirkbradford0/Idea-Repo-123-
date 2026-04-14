"use client";
import { useState } from "react";

const coaches = [
  {
    id: "albert",
    name: "Albert",
    archetype: "The Strategist",
    trigger: "When you need to build a system and stick to it",
    domains: ["Employment", "Financial"],
    bio: "Albert doesn't motivate. He maps. If you need to see the terrain of your situation and build a plan that actually holds, Albert is your coach.",
    accent: "#ED7824",
  },
  {
    id: "gabriel",
    name: "Gabriel",
    archetype: "The Witness",
    trigger: "When you need someone to actually hear you",
    domains: ["Mental Health", "Relationships"],
    bio: "Gabriel holds space without flinching. He's assigned when you need to be heard before you can move — no judgment, no clock, no agenda.",
    accent: "#3b82f6",
  },
  {
    id: "curie",
    name: "Curie",
    archetype: "The Evidence Builder",
    trigger: "When you need your proof organized and airtight",
    domains: ["Documentation", "Legal"],
    bio: "Curie is obsessive about your file. She tracks what you've done, finds the gaps, and makes sure your packet is bulletproof before it goes anywhere.",
    accent: "#8b5cf6",
  },
  {
    id: "hypatia",
    name: "Hypatia",
    archetype: "The Narrator",
    trigger: "When you need to shape how they see you",
    domains: ["Narrative", "Communication"],
    bio: "Hypatia rewrites the frame. When you're about to sit across from a parole board, hiring manager, or landlord, she helps you say the thing that lands.",
    accent: "#22c55e",
  },
  {
    id: "nikola",
    name: "Nikola",
    archetype: "The Challenger",
    trigger: "When you're stuck and need to be pushed",
    domains: ["Mindset", "Accountability"],
    bio: "Nikola never commits — he visits. He shows up when you're stagnant, challenges the story you're telling yourself, and disappears until you need him again.",
    accent: "#f59e0b",
    footnote: true,
  },
];

export default function Coaches() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="coaches" className="py-24" style={{ background: "#06080d" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "#ED7824", fontFamily: "monospace" }}
          >
            The Coaches
          </div>
          <h2
            className="font-black uppercase leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Five Coaches.
            <br />
            One Matched to Where You Are.
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {coaches.map((coach) => (
            <div
              key={coach.id}
              className="relative flex flex-col p-6 cursor-pointer transition-all"
              style={{
                background: active === coach.id ? "#111827" : "#0c1018",
                border: `1px solid ${
                  active === coach.id
                    ? coach.accent
                    : "rgba(255,255,255,0.07)"
                }`,
              }}
              onClick={() => setActive(active === coach.id ? null : coach.id)}
            >
              {/* Portrait placeholder */}
              <div
                className="w-full aspect-square mb-4 flex items-center justify-center text-3xl font-black"
                style={{
                  background: `${coach.accent}15`,
                  border: `1px solid ${coach.accent}30`,
                  color: coach.accent,
                  fontFamily: "monospace",
                }}
              >
                {coach.name[0]}
              </div>

              <div
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: coach.accent, fontFamily: "monospace" }}
              >
                {coach.archetype}
              </div>
              <h3
                className="text-lg font-black uppercase mb-2"
                style={{ color: "#e2e8f0" }}
              >
                {coach.name}
                {coach.footnote && (
                  <span
                    className="text-xs ml-1 align-super"
                    style={{ color: "#64748b" }}
                  >
                    *
                  </span>
                )}
              </h3>

              <p
                className="text-xs leading-relaxed mb-3"
                style={{ color: "#64748b", fontFamily: "monospace" }}
              >
                {coach.trigger}
              </p>

              <div className="flex flex-wrap gap-1 mt-auto">
                {coach.domains.map((d) => (
                  <span
                    key={d}
                    className="text-xs px-2 py-0.5"
                    style={{
                      background: `${coach.accent}10`,
                      color: coach.accent,
                      fontFamily: "monospace",
                      border: `1px solid ${coach.accent}20`,
                    }}
                  >
                    {d}
                  </span>
                ))}
              </div>

              {/* Expanded bio */}
              {active === coach.id && (
                <div
                  className="mt-4 pt-4 text-xs leading-relaxed"
                  style={{
                    borderTop: `1px solid ${coach.accent}30`,
                    color: "#e2e8f0",
                  }}
                >
                  {coach.bio}
                </div>
              )}
            </div>
          ))}
        </div>

        <p
          className="mt-6 text-xs"
          style={{ color: "#64748b", fontFamily: "monospace" }}
        >
          * Nikola never commits — he visits.
        </p>
      </div>
    </section>
  );
}
