/**
 * Invisible YouTube audio ("Penjaga Hati"). Mounted once at the journey root so
 * playback continues seamlessly across all 3 steps. `started` flips to true on
 * the very first user interaction (tapping the rose), which is the gesture that
 * lets the browser autoplay with sound.
 */
export function HiddenAudio({ started }: { started: boolean }) {
  if (!started) return null;
  return (
    <iframe
      title="background-audio"
      aria-hidden
      tabIndex={-1}
      src="https://www.youtube.com/embed/pp1kLRmBabs?autoplay=1&loop=1&playlist=pp1kLRmBabs&controls=0&playsinline=1&modestbranding=1&rel=0"
      allow="autoplay; encrypted-media"
      style={{
        position: "fixed",
        width: 1,
        height: 1,
        opacity: 0,
        pointerEvents: "none",
        border: 0,
        bottom: 0,
        left: 0,
      }}
    />
  );
}