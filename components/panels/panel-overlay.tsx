"use client";

import { useEffect, type ComponentType } from "react";
import { X } from "lucide-react";
import Bio from "../homepage/BioSection";
import Experience from "../homepage/Experience";
import Contact from "../homepage/Contact";
import Projects from "../homepage/Projects";
import Certificates from "../homepage/Certs";
import { usePanel, type PanelId } from "./panel-context";
import Ask from "./ask";



const PANELS: Record<PanelId, ComponentType> = {
  bio: Bio,
  experience: Experience,
  contact: Contact,
  projects: Projects,
  certificates: Certificates,
    ask: Ask,
};

export default function PanelOverlay() {
  const { active, close } = usePanel();
  const isOpen = active !== null;
  const Content = active ? PANELS[active] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      onClick={close}
      className={`fixed inset-0 z-40 overflow-y-auto bg-neutral-950/90 backdrop-blur-sm transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <button
  type="button"
  aria-label="Close"
  onClick={(e) => {
    e.stopPropagation();
    close();
  }}
  className="fixed right-6 top-6 z-100 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-neutral-900 text-white transition-colors hover:bg-neutral-700"
>
        <X className="h-4 w-4" />
      </button>

      <div onClick={(e) => e.stopPropagation()}>
      
        {Content && <Content key={active} />}
      </div>
    </div>
  );
}