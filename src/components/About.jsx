import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen bg-blue-50">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-xs uppercase md:text-[10px] text-blue-200">
          Welcome to Zentry
        </p>

        <AnimatedTitle
          title="disc<b>o</b>ver the world's <br /> l<b>a</b>rgest shared adventure"
          containerClass="mt-5 text-center text-black"
        />

        <div className="about-subtext font-circular-web text-blue-200">
          <p>The Game of Games begins—your life, now an epic MMORPG</p>
          <p className="text-gray-500 mt-2">
            Zentry unites the fragmented play economy of Web3 into a unified
            superlayer, turning your gaming achievements into real value.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path absolute-center z-20 h-[60vh] w-[30vw] overflow-hidden rounded-3xl bg-blue-100 transition-all duration-75">
          <img
            src="/img/about.webp"
            alt="Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
