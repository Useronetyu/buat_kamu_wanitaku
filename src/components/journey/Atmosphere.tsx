import { useMemo } from "react";

function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
}

export function Atmosphere({ tone = "rose" }: { tone?: "rose" | "sun" | "love" }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: rand(i + 1) * 100,
        top: rand(i + 21) * 100,
        size: 1 + rand(i + 41) * 2.2,
        delay: rand(i + 61) * 5,
        dur: 2.5 + rand(i + 81) * 4,
      })),
    [],
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: rand(i + 101) * 100,
        delay: rand(i + 131) * 14,
        dur: 13 + rand(i + 161) * 12,
        drift: (rand(i + 191) - 0.5) * 220,
        size: 7 + rand(i + 211) * 9,
      })),
    [],
  );

  const motes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: rand(i + 301) * 100,
        delay: rand(i + 331) * 10,
        dur: 9 + rand(i + 361) * 9,
        drift: (rand(i + 391) - 0.5) * 140,
        size: 3 + rand(i + 411) * 4,
      })),
    [],
  );

  const moteColor =
    tone === "sun"
      ? "var(--sun)"
      : tone === "love"
        ? "var(--petal-pink)"
        : "var(--rose-glow)";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            tone === "sun"
              ? "radial-gradient(60% 45% at 50% 40%, oklch(0.85 0.17 88 / 18%), transparent 70%)"
              : "radial-gradient(60% 45% at 50% 45%, oklch(0.6 0.24 18 / 16%), transparent 70%)",
        }}
      />
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          className="absolute rounded-full bg-foreground"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animation: `j-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
      {motes.map((m, i) => (
        <span
          key={`m${i}`}
          className="absolute bottom-0 rounded-full blur-[1px]"
          style={{
            left: `${m.left}%`,
            width: m.size,
            height: m.size,
            background: moteColor,
            boxShadow: `0 0 12px ${moteColor}`,
            ["--drift" as string]: `${m.drift}px`,
            animation: `j-float-up ${m.dur}s linear ${m.delay}s infinite`,
          }}
        />
      ))}
      {petals.map((p, i) => (
        <span
          key={`p${i}`}
          className="absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.5,
            borderRadius: "60% 40% 60% 40%",
            background:
              tone === "sun"
                ? "linear-gradient(140deg, var(--sun), var(--sun-deep))"
                : "linear-gradient(140deg, var(--petal-pink), var(--rose))",
            opacity: 0.6,
            ["--drift" as string]: `${p.drift}px`,
            animation: `j-petal-fall ${p.dur}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}