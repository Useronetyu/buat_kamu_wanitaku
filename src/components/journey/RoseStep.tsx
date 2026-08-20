import { useMemo, useState } from "react";

const PETAL_LAYERS = [
  { count: 8, radius: 78, w: 46, h: 74, delay: 0.9, color: "var(--rose)", opacity: 1 },
  {
    count: 7,
    radius: 54,
    w: 38,
    h: 58,
    delay: 0.55,
    color: "var(--rose-glow)",
    opacity: 1,
  },
  {
    count: 5,
    radius: 30,
    w: 30,
    h: 42,
    delay: 0.25,
    color: "var(--petal-pink)",
    opacity: 0.98,
  },
];

function Sparkles({ active }: { active: boolean }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => {
        const a = (i / 26) * Math.PI * 2;
        const d = 70 + ((i * 37) % 90);
        return {
          dx: Math.cos(a) * d,
          dy: Math.sin(a) * d - 20,
          delay: 0.4 + (i % 9) * 0.12,
          size: 3 + (i % 4),
        };
      }),
    [],
  );
  if (!active) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {sparks.map((s, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: s.size,
            height: s.size,
            background: i % 2 ? "var(--petal-pink)" : "var(--rose-glow)",
            boxShadow: "0 0 14px var(--rose-glow)",
            ["--dx" as string]: `${s.dx}px`,
            ["--dy" as string]: `${s.dy}px`,
            animation: `j-spark 2.1s ease-out ${s.delay}s both`,
          }}
        />
      ))}
    </div>
  );
}

export function RoseStep({ onBloom, leaving }: { onBloom: () => void; leaving: boolean }) {
  const [bloomed, setBloomed] = useState(false);

  const handle = () => {
    if (bloomed) return;
    setBloomed(true);
    onBloom();
  };

  return (
    <section
      className={`relative flex min-h-screen flex-col items-center justify-center px-6 py-16 ${
        leaving ? "animate-j-fade-out" : "animate-j-fade-up"
      }`}
    >
      <button
        type="button"
        onClick={handle}
        aria-label="Sentuh bunganya untuk mekar"
        className="relative flex h-[300px] w-[300px] items-center justify-center rounded-full outline-none transition-transform duration-500 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] sm:h-[360px] sm:w-[360px]"
      >
        <span
          aria-hidden
          className="absolute inset-6 rounded-full blur-2xl transition-all duration-1000"
          style={{
            background: "var(--gradient-rose)",
            opacity: bloomed ? 0.55 : 0.28,
            transform: bloomed ? "scale(1.12)" : "scale(0.8)",
          }}
        />

        <div
          className={`relative ${bloomed ? "" : "animate-j-breathe"}`}
          style={{ width: 240, height: 300 }}
        >
          {/* stem + leaves */}
          <svg
            viewBox="0 0 240 300"
            className="absolute inset-0"
            style={{ filter: "drop-shadow(0 10px 20px oklch(0.2 0.06 150 / 45%))" }}
          >
            <path
              d="M120 140 C118 200 122 240 120 296"
              stroke="var(--leaf)"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M120 205 C88 196 70 208 58 228 C88 240 110 232 120 212 Z"
              fill="var(--leaf)"
            />
            <path
              d="M120 240 C152 232 172 244 182 264 C152 276 130 268 120 248 Z"
              fill="color-mix(in oklab, var(--leaf) 82%, black)"
            />
          </svg>

          {/* petals */}
          <div
            className="absolute left-1/2 top-[118px] -translate-x-1/2 -translate-y-1/2"
            style={{ filter: "drop-shadow(0 0 26px oklch(0.62 0.26 18 / 55%))" }}
          >
            {PETAL_LAYERS.map((layer, li) =>
              Array.from({ length: layer.count }, (_, pi) => {
                const rot = (pi / layer.count) * 360 + li * 14;
                return (
                  <span
                    key={`${li}-${pi}`}
                    className="absolute left-0 top-0"
                    style={{
                      width: layer.w,
                      height: layer.h,
                      marginLeft: -layer.w / 2,
                      marginTop: -layer.h,
                      transformOrigin: "50% 100%",
                      borderRadius: "50% 50% 44% 44% / 62% 62% 38% 38%",
                      background: `radial-gradient(70% 90% at 50% 100%, color-mix(in oklab, ${layer.color} 70%, black) 0%, ${layer.color} 55%, color-mix(in oklab, ${layer.color} 72%, white) 100%)`,
                      opacity: bloomed ? layer.opacity : 0,
                      ["--rot" as string]: `${rot}deg`,
                      transform: bloomed
                        ? undefined
                        : `rotate(${rot}deg) scale(0.08) translateY(6px)`,
                      animation: bloomed
                        ? `j-bloom-petal 1.25s cubic-bezier(0.22,1,0.36,1) ${layer.delay + pi * 0.07}s both`
                        : undefined,
                    }}
                  />
                );
              }),
            )}
            {/* bud core */}
            <span
              className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000"
              style={{
                width: bloomed ? 34 : 74,
                height: bloomed ? 34 : 96,
                marginLeft: 0,
                borderRadius: bloomed ? "50%" : "50% 50% 45% 45% / 65% 65% 35% 35%",
                background:
                  "radial-gradient(60% 70% at 50% 65%, color-mix(in oklab, var(--rose) 60%, black), var(--rose) 60%, var(--rose-glow) 100%)",
                boxShadow: "var(--shadow-glow-rose)",
              }}
            />
          </div>

          <Sparkles active={bloomed} />
        </div>
      </button>

      {!bloomed && (
        <p className="animate-j-glow-pulse mt-4 text-center font-display text-2xl text-foreground sm:text-3xl">
          Sentuh Bunganya untuk Mekar 🌹
        </p>
      )}
      {bloomed && (
        <p
          className="mt-4 text-center text-sm tracking-[0.3em] text-muted-foreground uppercase"
          style={{ animation: "j-fade-up 1.2s ease-out 1.2s both" }}
        >
          Mekar untuk kamu
        </p>
      )}
    </section>
  );
}