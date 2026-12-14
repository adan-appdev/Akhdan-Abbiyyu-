import { Intro } from "@/components/layout/Intro";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Portfolio } from "@/components/sections/Portfolio";
import { Activities } from "@/components/sections/Activities";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (<><Intro /><Hero /><About /><Education /><Skills /><Portfolio /><Activities /><Achievements /><Contact /></>);
}
