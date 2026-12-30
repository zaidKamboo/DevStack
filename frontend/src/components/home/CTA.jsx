
import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FiArrowRight, FiGithub } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

const CTA = ({ onAnalyze }) => {
    const sectionRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (prefersReducedMotion) return;

        const section = sectionRef.current;

        if (!section) return;

        const ctx = gsap.context(() => {
            const heading = section.querySelector(".cta-heading");
            const subtitle = section.querySelector(".cta-subtext");
            const button = section.querySelector(".cta-btn");
            const note = section.querySelector(".cta-note");
            const badge = section.querySelector(".cta-badge");

            // Section content animation
            gsap.fromTo(
                [badge, heading, subtitle, button, note],
                {
                    autoAlpha: 0,
                    y: 30,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 85%",
                        once: true,
                    },
                }
            );

        }, section);

        return () => ctx.revert();
    }, [prefersReducedMotion]);

    const handleAnalyze = () => {
        if (typeof onAnalyze === "function") {
            onAnalyze();
            return;
        }

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "instant" : "smooth",
        });
    };

    return (
        <section
            ref={sectionRef}
            id="get-started"
            className="relative isolate flex min-h-[85svh] flex-col items-center justify-center overflow-hidden bg-[#050807] px-4 py-24 text-center text-white sm:px-6 lg:py-32"
        >
            {/* Background Effects */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                {/* Main Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.14),transparent_60%)]" />

                {/* Bottom Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

                {/* Ambient Orbs */}
                <div className="absolute -left-40 top-10 h-80 w-80 rounded-full bg-green-500/[0.08] blur-[120px]" />

                <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/[0.08] blur-[130px]" />

                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-500/[0.06]" />

                <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-500/[0.04]" />

                {/* Grid */}
                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(34,197,94,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.5) 1px, transparent 1px)",
                        backgroundSize: "55px 55px",
                    }}
                />
            </div>

            {/* Main Content */}
            <div className="relative z-10 mx-auto max-w-4xl">

                {/* Badge */}
                <div className="cta-badge mb-8 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.07] px-4 py-2 backdrop-blur-xl">
                    <HiSparkles className="text-green-400" />

                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-green-400 sm:text-xs">
                        Your Developer Journey Starts Here
                    </span>

                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.9)]" />
                </div>

                {/* Heading */}
                <h2 className="cta-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                    Ready to Analyze Your{" "}
                    <span className="relative inline-block">
                        <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(34,197,94,0.2)]">
                            Developer Profile?
                        </span>
                    </span>
                </h2>

                {/* Description */}
                <p className="cta-subtext mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-sm leading-7 text-gray-400 sm:text-base md:text-lg">
                    <HiSparkles className="shrink-0 text-lg text-green-400" />

                    Discover your coding patterns, explore your GitHub
                    insights, and showcase your unique developer identity.
                </p>

                {/* CTA Button */}
                <div className="mt-10 flex justify-center">
                    <div className="group relative inline-flex">

                        {/* Glow */}
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 opacity-50 blur-lg transition duration-500 group-hover:opacity-90 group-hover:blur-xl" />

                        <button
                            type="button"
                            onClick={handleAnalyze}
                            className="cta-btn relative inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-xl border border-green-300/30 bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-bold text-black shadow-[0_0_30px_rgba(34,197,94,0.25)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(34,197,94,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050807] active:scale-[0.98] sm:px-10 sm:text-lg"
                        >
                            <FiGithub className="text-xl" />

                            <span>Analyze My GitHub</span>

                            <FiArrowRight className="text-xl transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>

                {/* Trust Indicators */}
                <div className="cta-note mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-gray-500 sm:gap-x-8">
                    <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                        Instant Analysis
                    </span>

                    <span className="hidden h-3 w-px bg-gray-700 sm:block" />

                    <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                        No Signup Required
                    </span>

                    <span className="hidden h-3 w-px bg-gray-700 sm:block" />

                    <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                        Free Access
                    </span>
                </div>

                {/* Bottom Message */}
                <div className="mt-16 border-t border-white/[0.07] pt-7">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-600">
                        Built for developers. Powered by your code.
                    </p>

                    <p className="mt-3 text-sm font-semibold text-green-400/80">
                        Your Code. Your Identity. Your DevStack.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CTA;
