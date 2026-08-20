import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function JourneyModal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 99999,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(5px)",
        padding: "1rem",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel animate-j-scale-in rounded-3xl px-6 py-7 text-center"
        style={{ maxWidth: "90%", width: "26rem", maxHeight: "80vh", overflowY: "auto" }}
      >
        <h3 className="font-display text-2xl leading-snug text-foreground">{title}</h3>
        <div className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {children}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform duration-200 active:scale-95"
          style={{
            background: "var(--gradient-love)",
            boxShadow: "0 12px 30px -12px oklch(0.65 0.22 350 / 80%)",
          }}
        >
          Tutup 🤍
        </button>
      </div>
    </div>,
    document.body,
  );
}