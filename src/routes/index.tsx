import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Atmosphere } from "@/components/journey/Atmosphere";
import { HiddenAudio } from "@/components/journey/HiddenAudio";
import { RoseStep } from "@/components/journey/RoseStep";
import { SunflowerStep } from "@/components/journey/SunflowerStep";
import { HappinessBox } from "@/components/journey/HappinessBox";

const TITLE = "Website khusu untuk kamu sayang";
const DESC =
  "Perjalanan tiga langkah: rose yang mekar, bunga matahari yang hangat, dan kotak kebahagiaan penuh pesan sayang.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Index,
});

function Index() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [leaving, setLeaving] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);

  const advance = useCallback((next: 2 | 3) => {
    setLeaving(true);
    setTimeout(() => {
      setStep(next);
      setLeaving(false);
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 950);
  }, []);

  const handleBloom = useCallback(() => {
    setAudioStarted(true);
    setTimeout(() => advance(2), 3600);
  }, [advance]);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="relative min-h-screen text-foreground">
      <Atmosphere tone={step === 2 ? "sun" : step === 3 ? "love" : "rose"} />
      <HiddenAudio started={audioStarted} />
      <div className="relative z-10">
        {step === 1 && <RoseStep onBloom={handleBloom} leaving={leaving} />}
        {step === 2 && <SunflowerStep onDone={() => advance(3)} leaving={leaving} />}
        {step === 3 && <HappinessBox />}
      </div>
    </main>
  );
}
