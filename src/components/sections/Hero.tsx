"use client";
import { useEffect, useRef, useState } from "react";
import { useRive } from "@rive-app/react-canvas";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import Stats from "../ui/stats";
import { gsap } from "gsap";

export default function Hero({ onVisibilityChange }: { onVisibilityChange?: (outOfView: boolean) => void }) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isHeroOutOfView, setIsHeroOutOfView] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const STATE_MACHINE = "State Machine 1";

    const { rive, RiveComponent } = useRive({
        src: "/portfolio.riv", // your file path
        stateMachines: STATE_MACHINE,
        autoplay: true,
    });

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                const outOfView = !entry.isIntersecting;
                setIsHeroOutOfView(outOfView);
                onVisibilityChange?.(outOfView); // Notify parent
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, [onVisibilityChange]);

    useEffect(() => {
        if (!buttonRef.current) return; // button not yet in DOM

        if (isHeroOutOfView) {
            gsap.fromTo(
                buttonRef.current,
                { scale: 1, opacity: 1, y: 0 },
                { scale: 0, opacity: 0, y: 20, duration: 0.6, ease: "power2.inOut" },
            );
        } else {
            gsap.to(buttonRef.current, {
                scale: 1,
                opacity: 1,
                y: 20,
                duration: 0.4,
                ease: "back.out(1.7)",
            });
        }
    }, [isHeroOutOfView]);

    useEffect(() => {
        if (!rive) return;

        const handleMouseMove = (e: MouseEvent) => {
            // Here, we’ll just control the animation playback manually
            // since we can't use inputs inside the state machine
            const { innerWidth, innerHeight } = window;
            const x = e.clientX / innerWidth;
            const y = e.clientY / innerHeight;

            rive.play(STATE_MACHINE);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [rive]);

    return (
        <section className="h-screen flex flex-col justify-center snap-center">
            <div className="max-w-4xl mx-auto">
                {/* Rive animation */}
                <div ref={sectionRef}
                    style={{
                        aspectRatio: "1512 / 982",
                        border: "3px solid var(--border)",
                        borderRadius: "1rem",
                        overflow: "hidden",
                    }}
                >
                    <RiveComponent />
                </div>

                {/* Headings */}
                <h1 className="mt-10 font-bold text-6xl">
                    Hi I'm <span className="text-secondary">Thibault</span>
                </h1>
                <h2 className="mt-2 text-4xl">
                    <span className="text-secondary">Fullstack</span> developer
                </h2>
                <p className="mt-7 text-2xl font-extralight" >
                    A passionate <b>fullstack developer</b>, searching for a new
                    opportunity in the web development in <b>Toulouse</b>.
                </p>

                <InteractiveHoverButton ref={buttonRef} className="text-lg mt-7">
                    <a href="mailto:thibault.bienvenu.pro@gmail.com?subject=Let's%20Discuss%20a%20Project" target="_blank" rel="noopener noreferrer">
                        Let's discuss
                    </a>
                </InteractiveHoverButton>
            </div>

            <div className="absolute right-8">
                <Stats />
            </div>
        </section>
    );
}
