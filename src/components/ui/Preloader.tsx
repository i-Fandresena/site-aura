import { useEffect, useState } from "react";
import { AuraLogo } from "@/components/aura/AuraLogo";

/**
 * Branded curtain shown in the server-rendered HTML until React hydrates.
 * It used to wait for `window.load`, which also waits on fonts and every
 * late asset; the page is usable as soon as it hydrates, so lift it then.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"visible" | "leaving" | "gone">("visible");

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setPhase("leaving");
      document.documentElement.setAttribute("data-aura-ready", "");
    });
    const timer = window.setTimeout(() => setPhase("gone"), 750);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] flex items-center justify-center bg-background transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "leaving" ? "pointer-events-none -translate-y-full opacity-0" : ""
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <AuraLogo className="scale-125" />
        <div className="h-px w-28 overflow-hidden bg-hairline">
          <div className="h-full w-1/2 animate-[preload-bar_1.1s_ease-in-out_infinite] bg-signal" />
        </div>
      </div>
    </div>
  );
}
