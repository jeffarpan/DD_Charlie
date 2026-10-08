"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const EVENT = "dd:toast";

export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }));
}

/** Global toast (bottom centre). Trigger with `showToast("Copied #50A3A4")`. */
export function Toast() {
  const el = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let hide: gsap.core.Tween | undefined;
    const onToast = (e: Event) => {
      const node = el.current;
      if (!node) return;
      setMessage((e as CustomEvent<string>).detail);
      hide?.kill();
      const reduced = prefersReducedMotion();
      gsap.fromTo(
        node,
        { autoAlpha: 0, y: reduced ? 0 : 24 },
        { autoAlpha: 1, y: 0, duration: reduced ? 0.2 : 0.5, ease: "back.out(2)", overwrite: true },
      );
      hide = gsap.to(node, { autoAlpha: 0, y: reduced ? 0 : 12, duration: 0.3, delay: 1.8 });
    };
    window.addEventListener(EVENT, onToast);
    return () => window.removeEventListener(EVENT, onToast);
  }, []);

  return (
    <div
      ref={el}
      role="status"
      aria-live="polite"
      className="invisible fixed bottom-8 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-ink/10 bg-white px-lg py-sm text-label font-bold text-ink shadow-lg"
    >
      {message}
    </div>
  );
}
