"use client";

import MenuButton from "../layout/menu";
import Hero from "./Herosection";
import MusicPlayer from "./music-player";
import NavLinks from "../layout/nav-links";
import Widgets from "./widgets";
import Background from "./background";

export default function PortfolioHome() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0c0f13] text-white">
      <Background />
    
      <MenuButton />
      <Hero />
      <MusicPlayer />
      <Widgets />
      <NavLinks />
    </main>
  );
}