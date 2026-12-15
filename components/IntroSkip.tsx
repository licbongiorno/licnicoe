"use client";

import { useEffect } from "react";

const remember = () => {
  try {
    sessionStorage.setItem("intro-seen", "1");
  } catch {}
};

const done = () => {
  document.documentElement.classList.add("intro-done");
  remember();
};

/** Saltar: en vez de cortar en seco, adelanta la apertura del suelo y luego retira la capa. */
const skip = () => {
  const root = document.documentElement;
  if (root.classList.contains("intro-done") || root.classList.contains("intro-leaving")) return;
  root.classList.add("intro-leaving");
  remember();
  window.setTimeout(done, 900);
};

export function IntroSkip() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    const intro = document.querySelector(".intro");
    intro?.addEventListener("click", skip);
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(done, 5700); // al terminar, no vuelve a mostrarse en la sesión
    return () => {
      document.removeEventListener("keydown", onKey);
      intro?.removeEventListener("click", skip);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <button type="button" className="intro-skip btn btn-outline !min-h-10 !px-4 !py-2 !text-sm" onClick={skip}>
      Saltar introducción
    </button>
  );
}
