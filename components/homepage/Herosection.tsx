import Image from "next/image";
import SwipeButton from "../layout/swipe-button";
import RotatingWord from "../layout/rotating-word";
import ScrambleGreeting from "../layout/scramble-greeting";

const PORTRAIT = "/me.jpg";
const NAME = "Arnold Amani";
const TAGLINE = { start: "I ship", end: "people can rely on, from the first click to the last." };

export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-16">
  

<div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-8">
  <Image
    src={PORTRAIT}
    alt={`Portrait of ${NAME}`}
    width={160}
    height={160}
    priority
    className="h-36 w-36 rounded-lg object-cover md:h-40 md:w-40"
  />

  <div className="flex flex-col items-center gap-3 md:items-start">
    <h1 className="text-5xl font-bold leading-none tracking-tight text-white md:pt-2 md:text-7xl">
      {NAME}
    </h1>
    <ScrambleGreeting className="text-xl text-white/60 md:text-2xl" />
  </div>
</div>

      <p className="mt-10 text-center text-base text-white/70">
        &quot;{TAGLINE.start} <RotatingWord /> {TAGLINE.end}&quot;
      </p>

      <SwipeButton />
    </section>
  );
}