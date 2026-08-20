import { useEffect, useState } from "react";

export function SunflowerStep({
  onDone,
  leaving,
}: {
  onDone: () => void;
  leaving: boolean;
}) {
  const [greet, setGreet] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setGreet(true), 2200);
    const t2 = setTimeout(onDone, 7200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  const outer = Array.from({ length: 18 });
  const inner = Array.from({ length: 14 });

  return (
    <section
      className={`relative flex min-h-screen flex-col items-center justify-center px-6 py-16 ${
        leaving ? "animate-j-fade-out" : "animate-j-fade-up"
      }`}
    >
      <div className="relative h-[280px] w-[280px] sm:h-[340px] sm:w-[340px]">
        <span
          aria-hidden
          className="absolute inset-4 rounded-full blur-3xl"
          style={{ background: "var(--gradient-sun)", opacity: 0.4 }}
        />
        <div
          className="absolute inset-0"
          style={{ animation: "j-spin-slow 90s linear infinite" }}
        >
          {outer.map((_, i) => {
            const rot = (i / outer.length) * 360;
            return (
              <span
                key={`o${i}`}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: 40,
                  height: 108,
                  marginLeft: -20,
                  marginTop: -108,
                  transformOrigin: "50% 100%",
                  borderRadius: "50% 50% 40% 40% / 60% 60% 40% 40%",
                  background:
                    "linear-gradient(180deg, color-mix(in oklab, var(--sun) 80%, white), var(--sun-deep))",
                  boxShadow: "0 0 24px -6px oklch(0.85 0.17 88 / 60%)",
                  ["--rot" as string]: `${rot}deg`,
                  animation: `j-bloom-petal 1.2s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.06}s both`,
                }}
              />
            );
          })}
          {inner.map((_, i) => {
            const rot = (i / inner.length) * 360 + 12;
            return (
              <span
                key={`i${i}`}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: 30,
                  height: 76,
                  marginLeft: -15,
                  marginTop: -76,
                  transformOrigin: "50% 100%",
                  borderRadius: "50% 50% 40% 40% / 60% 60% 40% 40%",
                  background:
                    "linear-gradient(180deg, var(--sun), color-mix(in oklab, var(--sun-deep) 85%, black))",
                  ["--rot" as string]: `${rot}deg`,
                  animation: `j-bloom-petal 1.1s cubic-bezier(0.22,1,0.36,1) ${0.5 + i * 0.05}s both`,
                }}
              />
            );
          })}
        </div>
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: 104,
            height: 104,
            background:
              "radial-gradient(60% 60% at 40% 35%, color-mix(in oklab, var(--seed) 80%, white 10%), var(--seed) 60%, color-mix(in oklab, var(--seed) 70%, black))",
            boxShadow: "inset 0 0 24px oklch(0.2 0.04 50 / 70%), var(--shadow-glow-sun)",
            animation: "j-scale-in 1s cubic-bezier(0.22,1,0.36,1) 0.1s both",
          }}
        />
      </div>

      {greet && (
        <div className="glass-panel animate-j-fade-up mt-10 max-w-md rounded-3xl px-6 py-7 text-center">
          <h2 className="font-display text-3xl leading-snug text-foreground">
            Hai cantiknya aku ✨🌻
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Bunga matahari ini lambang kehangatan kamu yang selalu bikin aku semangat.
          </p>
        </div>
      )}
    </section>
  );
}