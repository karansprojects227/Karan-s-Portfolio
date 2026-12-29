"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;
    let idleTimeout;
    let active = false;
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let lastX = 0;
    let lastY = 0;

    const hide = () => {
      cursor.style.opacity = "0";
      clearTimeout(idleTimeout);
    };

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.style.opacity = "1";
      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(hide, 300);
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      const dx = cursorX - lastX;
      const dy = cursorY - lastY;
      lastX = cursorX;
      lastY = cursorY;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) rotate(${angle * 0.25}deg)`;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const update = () => {
      const shouldRun = finePointer.matches && !reducedMotion.matches;
      if (shouldRun === active) return;
      active = shouldRun;
      if (active) {
        window.addEventListener("mousemove", move, { passive: true });
        window.addEventListener("mouseleave", hide);
        animationFrame = window.requestAnimationFrame(animate);
      } else {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseleave", hide);
        window.cancelAnimationFrame(animationFrame);
        hide();
      }
    };

    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      active = false;
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
      window.cancelAnimationFrame(animationFrame);
      clearTimeout(idleTimeout);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="portfolio-custom-cursor fixed w-8 h-8 rounded-xl pointer-events-none bg-white/15 backdrop-blur-[8px] shadow-[0_0_20px_rgba(0,255,255,0.4),_0_0_35px_rgba(120,0,255,0.4)] transition-opacity duration-300 z-[9999] opacity-0"
    />
  );
}
