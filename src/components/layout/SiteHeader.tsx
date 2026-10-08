"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "./Navbar";
import { Menu } from "./Menu";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const { stop, start } = useSmoothScroll();
  const pathname = usePathname();

  const toggle = useCallback((o: { x: number; y: number }) => {
    setOrigin(o);
    setOpen((v) => !v);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (open) stop();
    else start();
  }, [open, stop, start]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <Navbar menuOpen={open} onMenuToggle={toggle} />
      <Menu open={open} origin={origin} onClose={close} />
    </>
  );
}
