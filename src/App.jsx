import React from "react";
import { useState } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import Cocktails from "./components/Cocktails";
import About from "./components/About";
import Art from "./components/Art";
import Menu from "./components/Menu";

gsap.registerPlugin(SplitText, ScrollTrigger);

function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Cocktails />
      <About />
      <Art />
      <Menu />
    </>
  );
}

export default App;
