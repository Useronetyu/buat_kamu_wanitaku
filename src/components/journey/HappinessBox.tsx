import { useCallback, useRef, useState } from "react";
import { JourneyModal } from "./JourneyModal";

const CARDS = [
  {
    icon: "💌",
    label: "Kamu Lagi Kangen Aku",
    title: "Kalau kangen, baca ini ya 💌",
    body: "Aku juga kangen, selalu. Jarak dan kesibukan cuma tempat, bukan perasaan. Setiap kali kamu kangen, anggap aja itu aku yang lagi mikirin kamu di detik yang sama. Aku nggak ke mana-mana — aku cuma sedang berjuang biar nanti kita bisa lebih lama bareng tanpa harus buru-buru pamit.",
  },
  {
    icon: "🌧️",
    label: "Kamu Lagi Overthinking / Capek",
    title: "Tarik napas dulu, sayang 🌧️",
    body: "Pikiran kamu sedang bekerja terlalu keras, bukan sedang benar. Kamu nggak harus menyelesaikan semuanya malam ini. Letakkan dulu. Tarik napas empat detik, tahan empat detik, buang enam detik. Kamu aman. Aku ada. Dan apa pun yang kamu takutkan, kita hadapi berdua, pelan-pelan.",
  },
  {
    icon: "🌙",
    label: "Kamu Susah Tidur Malam Ini",
    title: "Lullaby buat kamu 🌙",
    body: "Tutup matamu, langit malam ini jaga kamu. Bayangkan aku usap kepalamu perlahan, sambil bilang: hari ini kamu sudah cukup hebat. Biar bintang-bintang yang lanjut mikir, kamu tinggal istirahat. Selamat tidur, cantiknya aku — mimpiin yang manis, aku tunggu di pagi kamu.",
  },
  {
    icon: "✨",
    label: "Kamu Merasa Nggak Cukup Baik",
    title: "Kamu lebih dari cukup ✨",
    body: "Aku bangga sama kamu, bukan karena hasilnya, tapi karena kamu terus berusaha meski lelah. Kamu bukan versi kurang dari siapa pun. Yang kamu sebut kekurangan itu justru bagian yang bikin kamu manusia, hangat, dan nyata. Aku pilih kamu, hari ini dan di hari-hari kamu merasa paling kecil.",
  },
];

const COMPLIMENTS = [
  "Senyum kamu tuh jenis cahaya yang bikin hari terberat aku jadi masuk akal ✨",
  "Dipeluk jauh, tapi rasanya dekat. Nih, satu pelukan lagi biar cukup sampai besok 🫂",
  "Kamu cantik bukan cuma pas rapi – pas berantakan dan lelah pun kamu tetap favoritku 🌹",
  "ngobrol bentar sama kamu langsung bikin bateraiku penuh lagi 🔋",
  "Gak perlu hal mewah, tahu kamu ada dan baik-baik aja udah bikin hariku tenang 🤍",
  "Kamera di tanganku mungkin biasa aja, tapi objeknya kamu ya bakal selalu luar biasa 📸",
  "Istirahat yang nyenyak ya cantikk, mimpi indah dan simpan senyummu buat besok pagi ✨",
  "Terima kasih ya sudah jadi tempat paling nyaman buat pulang 🏡",
  "Terima kasih ya sayang udah nerima cintaku. Percayalah, sebelum bisa ngungkapin semuanya, aku butuh waktu buat ngumpulin keberanian ngomong langsung ke kamu ✨",
];

function Celebration({ id }: { id: number }) {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    left: (i * 37) % 100,
    dx: ((i * 53) % 200) - 100,
    dur: 2.6 + ((i * 17) % 18) / 10,
    delay: ((i * 13) % 12) / 10,
    heart: i % 3 === 0,
    size: 7 + ((i * 11) % 8),
  }));
  return (
    <div
      key={id}
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 60 }}
    >
      {pieces.map((p, i) =>
        p.heart ? (
          <span
            key={i}
            className="absolute top-0 text-lg"
            style={{
              left: `${p.left}%`,
              ["--dx" as string]: `${p.dx}px`,
              animation: `j-confetti ${p.dur + 1}s ease-in ${p.delay}s both`,
            }}
          >
            💗
          </span>
        ) : (
          <span
            key={i}
            className="absolute top-0 rounded-sm"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.6,
              background:
                i % 2 ? "var(--petal-pink)" : i % 5 ? "var(--sun)" : "var(--rose-glow)",
              ["--dx" as string]: `${p.dx}px`,
              animation: `j-confetti ${p.dur}s ease-in ${p.delay}s both`,
            }}
          />
        ),
      )}
    </div>
  );
}

export function HappinessBox() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [compliment, setCompliment] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const hugRef = useRef<HTMLDivElement>(null);

  const hug = useCallback(() => {
    const pick =
      COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)] ?? COMPLIMENTS[0]!;
    setCompliment(null);
    requestAnimationFrame(() => {
      hugRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        setCompliment(pick);
        setBurst((b) => b + 1);
      }, 320);
    });
  }, []);

  return (
    <section className="animate-j-fade-up relative mx-auto w-full max-w-2xl px-5 py-14 sm:py-20">
      <header className="text-center">
        <h1 className="text-gradient-love font-display text-4xl leading-tight sm:text-5xl">
          Emergency Happiness Box 💌
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Bunga-bunga ini nggak akan layu, sama kayak rasa sayangku pas lagi fokus
          berjuang.
        </p>
      </header>

      <p className="mt-10 text-center text-xs tracking-[0.32em] text-muted-foreground uppercase">
        Open when...
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {CARDS.map((c, i) => (
          <button
            key={c.label}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="glass-panel group relative overflow-hidden rounded-3xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 active:scale-[0.98]"
          >
            <span
              aria-hidden
              className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
              style={{
                background:
                  "radial-gradient(120% 90% at 20% 0%, oklch(0.7 0.2 350 / 22%), transparent 70%)",
              }}
            />
            <span className="relative flex items-start gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  boxShadow: "0 0 24px -12px oklch(0.7 0.2 350 / 70%)",
                }}
              >
                {c.icon}
              </span>
              <span>
                <span className="block font-display text-lg leading-snug text-foreground">
                  {c.label}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Ketuk buat buka pesannya
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div ref={hugRef} className="mt-12 flex flex-col items-center">
        <button
          type="button"
          onClick={hug}
          className="w-full max-w-sm rounded-full px-6 py-4 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:scale-[1.02] active:scale-95 sm:text-base"
          style={{
            background: "var(--gradient-love)",
            boxShadow: "0 18px 44px -16px oklch(0.65 0.22 350 / 85%)",
          }}
        >
          💖 Tekan Kalau Butuh Pelukan / Kata Manis
        </button>

        <div className="mt-6 min-h-[7rem] w-full max-w-md">
          {compliment && (
            <div
              className="glass-panel rounded-3xl px-6 py-6 text-center"
              style={{ animation: "j-scale-in 0.7s cubic-bezier(0.22,1,0.36,1) 0.25s both" }}
            >
              <p className="font-display text-xl leading-relaxed text-foreground">
                {compliment}
              </p>
            </div>
          )}
        </div>
      </div>

      {burst > 0 && <Celebration id={burst} />}

      <JourneyModal
        open={openIndex !== null}
        title={openIndex !== null ? (CARDS[openIndex]?.title ?? "") : ""}
        onClose={() => setOpenIndex(null)}
      >
        {openIndex !== null && <p>{CARDS[openIndex]?.body}</p>}
      </JourneyModal>
    </section>
  );
}