"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type PanelId =
  | "bio"
  | "experience"
  | "contact"
  | "projects"
  | "certificates"
  | "ask";

type Ctx = {
  active: PanelId | null;
  open: (id: PanelId) => void;
  close: () => void;
};

const PanelContext = createContext<Ctx | null>(null);

export function PanelProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<PanelId | null>(null);
  return (
    <PanelContext.Provider
      value={{ active, open: setActive, close: () => setActive(null) }}
    >
      {children}
    </PanelContext.Provider>
  );
}

export function usePanel() {
  const ctx = useContext(PanelContext);
  if (!ctx) throw new Error("usePanel must be used inside PanelProvider");
  return ctx;
}