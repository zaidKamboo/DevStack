
import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
    FaGithub,
    FaChartLine,
    FaShareAlt,
    FaUserCheck,
    FaRocket,
    FaBrain,
    FaArrowRight,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        title: "Enter GitHub Username",
        desc: "Enter your GitHub username and let DevStack fetch your public developer profile instantly.",
        icon: FaGithub,
        tag: "GET STARTED",
    },
    {
        title: "Fetch Repositories",
        desc: "Collect repository information, commits, stars, languages, and contribution activity.",
        icon: FaUserCheck,
        tag: "DATA COLLECTION",
    },
    {
        title: "AI-Powered Analysis",
        desc: "Analyze your coding patterns, technology preferences, repository activity, and development behavior.",
        icon: FaBrain,
        tag: "INTELLIGENCE",
    },
    {
        title: "Generate Insights",
        desc: "Discover your developer strengths, performance score, activity trends, and growth opportunities.",
        icon: FaChartLine,
        tag: "ANALYTICS",
    },
    {
        title: "Create Dev Card",
        desc: "Transform your developer identity into a visually engaging and personalized report.",
        icon: FaRocket,
        tag: "YOUR IDENTITY",
    },
    {
        title: "Share Results",
        desc: "Showcase your developer journey and share your DevStack profile with the community.",
        icon: FaShareAlt,
        tag: "SHOWCASE",
    },
];

const HowItWorks = () => {
    const sectionRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (prefersReducedMotion) return;

        const section = sectionRef.current;

        if (!section) return;

        const ctx = gsap.context(() => {
            const heading = section.querySelector(".how-heading");
            const subtitle = section.querySelector(".how-subtitle");
            const cards = section.querySelectorAll(".step-card");

            // Heading animation
            gsap.fromTo(
                [heading, subtitle],
                {
                    autoAlpha: 0,
                    y: 35,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: heading,
                        start: "top 88%",
                        once: true,
                    },
                }
            );

            // Step cards animation
            gsap.fromTo(
                cards,
                {
                    autoAlpha: 0,
                    y: 55,
                    scale: 0.96,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.75,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: cards[0],
                        start: "top 88%",
                        once: true,
                    },
                }
            );
        }, section);

        return () => ctx.revert();
    }, [prefersReducedMotion]);

    return (
        <section
            ref={sectionRef}
            id="how-it-works"
            className="relative isolate overflow-hidden bg-[#050807] px-4 py-20 text-white sm:px-6 sm:py-24 lg:py-28"
        >
            {/* Background Effects */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.12),transparent_55%)]" />

                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.5))]" />

                <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-green-500/[0.07] blur-[120px]" />

                <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-emerald-400/[0.07] blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(34,197,94,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.5) 1px, transparent 1px)",
                        backgroundSize: "55px 55px",
                    }}
                />
            </div>

            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
                    <div className="how-heading mb-5 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.07] px-4 py-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-[0_0_12px_rgba(34,197,94,0.9)]" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-green-400 sm:text-xs">
                            Simple Process
                        </span>
                    </div>

                    <h2 className="how-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                        How It{" "}
                        <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(34,197,94,0.2)]">
                            Works
                        </span>

                        <span className="ml-2 inline-block text-green-400">
                            <FaChartLine className="text-2xl sm:text-3xl lg:text-4xl" />
                        </span>
                    </h2>

                    <p className="how-subtitle mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                        From your GitHub profile to a complete developer
                        identity. Discover your coding journey in six simple
                        steps.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.title}
                                className="step-card group relative"
                            >
                                {/* Card Glow */}
                                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-green-500/30 via-transparent to-emerald-500/20 opacity-40 blur-sm transition duration-500 group-hover:opacity-100" />

                                {/* Card */}
                                <div className="relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a100d]/90 p-6 backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-green-500/30 group-hover:shadow-[0_15px_50px_rgba(34,197,94,0.09)] sm:p-7">
                                    {/* Decorative Background */}
                                    <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-green-500/[0.06] blur-3xl transition duration-500 group-hover:bg-green-500/[0.13]" />

                                    {/* Top Row */}
                                    <div className="relative mb-7 flex items-center justify-between">
                                        <span className="text-[10px] font-semibold tracking-[0.2em] text-gray-500">
                                            STEP {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="rounded-full border border-green-500/15 bg-green-500/[0.06] px-3 py-1 text-[9px] font-medium tracking-wider text-green-400/80">
                                            {step.tag}
                                        </span>
                                    </div>

                                    {/* Icon */}
                                    <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-green-500/20 bg-gradient-to-br from-green-500/15 to-green-500/[0.03] transition duration-500 group-hover:scale-110 group-hover:border-green-400/40 group-hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]">
                                        <Icon className="text-2xl text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative flex-1">
                                        <h3 className="mb-3 text-lg font-semibold tracking-tight text-gray-100 transition-colors duration-300 group-hover:text-green-300">
                                            {step.title}
                                        </h3>

                                        <p className="text-sm leading-7 text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
                                            {step.desc}
                                        </p>
                                    </div>

                                    {/* Bottom Indicator */}
                                    <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                                        <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-gray-600">
                                            DevStack Process
                                        </span>

                                        <FaArrowRight className="text-xs text-green-500/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-green-400" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-14 flex flex-col items-center justify-center gap-3 text-center sm:mt-16">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span className="h-px w-8 bg-gradient-to-r from-transparent to-green-500/50" />

                        <span>Ready to discover your developer identity?</span>

                        <span className="h-px w-8 bg-gradient-to-l from-transparent to-green-500/50" />
                    </div>

                    <span className="text-xs font-medium tracking-wider text-green-400">
                        YOUR JOURNEY STARTS WITH GITHUB.
                    </span>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
