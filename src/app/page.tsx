"use client";

import Hero from "@/components/sections/Hero";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import AboutMe from "@/components/sections/AboutMe";
import TechStack from "@/components/sections/TechStack";
import Experiences from "@/components/sections/Experience";
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { CometIcon } from "@/components/ui/comet-icon";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Project";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);


export default function Home() {
  const [isHeroOutOfView, setIsHeroOutOfView] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const cometRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || !contentRef.current) return;

    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 3, // increase for slower inertia
      effects: false,
    });

    return () => smoother.kill();
  }, []);

  useEffect(() => {
    // Register plugins once client-side
    const comet = cometRef.current;
    if (!comet) return;
    // Diagonal motion animation
    gsap.fromTo(
      comet,
      {
        x: -100,
        y: 0,
        scale: 1,
      },
      {
        x: "100vw", // move to bottom-right
        y: "105vh",
        scale: 1.2,
        ease: "power2.inOut",
        duration: 6,
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true, // ties animation to scroll
        },
      }
    );

  }, []);

  useEffect(() => {
    if (!buttonRef.current) return; // button not yet in DOM

    if (isHeroOutOfView) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" }
      );
    } else {
      gsap.to(buttonRef.current, {
        scale: 0,
        opacity: 0,
        y: 20,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }
  }, [isHeroOutOfView]);

  return (
    <div ref={wrapperRef} id="smooth-wrapper" className=" no-scrollbar">
      <CometIcon ref={cometRef} />
      <div id="smooth-content" ref={contentRef} className="relative z-[1] w-full no-scrollbar">
        <Hero onVisibilityChange={setIsHeroOutOfView} />
        <AboutMe />
        <Education />
        <TechStack />
        <Experiences />
        <Projects />
      </div>

      <BackgroundBeamsWithCollision className="fixed w-full h-dvh top-0 pb-1">
        <div></div>
      </BackgroundBeamsWithCollision>

      <InteractiveHoverButton ref={buttonRef} className="fixed bottom-8 right-8 text-lg z-10 ">
        <a href="mailto:thibault.bienvenu.pro@gmail.com?subject=Let's%20Discuss%20a%20Project" target="_blank" rel="noopener noreferrer">
          Let's discuss
        </a>
      </InteractiveHoverButton>
    </div>

  );
}
