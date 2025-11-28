import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import React from "react";

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create("#about h2", { type: "words" });
    const sideText = SplitText.create("#sideText", { type: "lines" });
    const parallexEffect = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top center",
        end: "bottom bottom",
      },
    });

    parallexEffect
      .from(sideText.lines, {
        yPercent: 100,
        opacity: 0,
        stagger: 0.02,
      })
      .from("#badge-1", {
        x: -200,
        ease: "power1.out",
      })
      .from(
        titleSplit.words,
        {
          opacity: 0,
          stagger: 0.02,
          ease: "expo.out",
          duration: 1,
          yPercent: 100,
        },
        "-=0.5"
      )
      .from(
        "#rating",
        {
          yPercent: 100,
          opacity: 0,
          ease: "expo.out",
        },
        "-=0.5"
      )
      .from(
        ".top-grid div, .bottom-grid div",
        {
          opacity: 0,
          stagger: 0.08,
          ease: "power1.inOut",
          duration: 1.5,
        },
        "-=0.5"
      );
  }, []);

  return (
    <div id="about">
      <div className="mb-16 md:px-0 px-5">
        <div className="content">
          <div className="md:col-span-8">
            <p id="badge-1" className="badge">
              Best Cocktails
            </p>
            <h2>
              Where every detail matters <span className=" |text-white">-</span>
              from muddle to garnish
            </h2>
          </div>

          <div className="sub-content">
            <p id="sideText">
              Every cocktail we serve is a reflection of our obsession with
              detail - from the first muddle to the final garnish. That care is
              what turns a simple drink into something truly memorable.
            </p>

            <div id="rating">
              <p className="md:text-3xl text-xl font-bold">
                <span>4.5</span>/5
              </p>
              <p className="text-sm text-white-100">
                More than +12000 customers
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="top-grid">
        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="images/abt1.png" alt="grid-img-1" />
        </div>
        <div className="md:col-span-6">
          <div className="noisy" />
          <img src="images/abt2.png" alt="grid-img-1" />
        </div>
        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="images/abt3.png" alt="grid-img-1" />
        </div>
      </div>

      <div className="bottom-grid">
        <div className="md:col-span-8">
          <div className="noisy" />
          <img src="images/abt4.png" alt="grid-img-1" />
        </div>
        <div className="md:col-span-4">
          <div className="noisy" />
          <img src="images/abt5.png" alt="grid-img-1" />
        </div>
      </div>
    </div>
  );
};

export default About;
