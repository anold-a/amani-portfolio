import Image from "next/image";

import Hero from "@/components/homepage/Herosection";
import Bio from "@/components/homepage/BioSection";
import Experience from "@/components/homepage/Experience";

import Projects from "@/components/homepage/Projects";
import Contact from "@/components/homepage/Contact";
import { Analytics } from "@vercel/analytics/next"
import Footer from "@/components/homepage/Footer";
import Cursor from "@/components/homepage/Cursor";

import Certs from "@/components/homepage/Certs";
import PortfolioHome from "@/components/homepage/portfolio-home";



export default function Home() {
  return (
    <>
  <PortfolioHome />
 
    </>
    
  );
}
