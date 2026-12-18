"use client";

import MenuButton from "../layout/menu";
import Hero from "./Herosection";
import MusicPlayer from "./music-player";
import NavBar from "../layout/nav-bar";
import Widgets from "./widgets";
import Background from "./background";

export default function PortfolioHome() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0c0f13] text-white">
      <Background />
      <NavBar />
      <MenuButton />
      <Hero />
      <MusicPlayer />
      <Widgets />
    
    </main>
  );
}