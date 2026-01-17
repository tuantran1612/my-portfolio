import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import React from "react";
import { words } from "../constants";

const Hero = () => {
  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars,words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });
    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
    });
    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 40,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
      delay: 1,
    });
  });
  return (
    <section id="about" className="noisy">
      <div className="hero__layout">
        <div className="flex flex-col gap-7">
          <div className="hero__txt max-w-[600px]">
            <h1 className="text-4xl font-extrabold title">
              Design Bold - Build Memorable.
            </h1>
            <p className="subtitle">
              Hello, my name is Anh Tuan. I’m a{" "}
              <span className="font-extrabold">Frontend Developer</span> since
              2018, base on Ho Chi Minh, Viet Nam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
