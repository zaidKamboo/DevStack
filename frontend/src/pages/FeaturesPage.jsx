
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
    HiOutlineLightningBolt,
    HiOutlineChartBar,
    HiOutlineSparkles,
} from "react-icons/hi";

import {
    FaCodeBranch,
    FaTrophy,
    FaUsers,
} from "react-icons/fa";

import { FiArrowRight, FiGithub, FiZap } from "react-icons/fi";

import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: HiOutlineChartBar,
        number: "01",
        title: "Deep Analytics",
        description:
            "Understand your GitHub activity through clear visual insights into commits, languages, repositories, and contributions.",
        tag: "Data Intelligence",
    },
    {
        icon: HiOutlineSparkles,
        number: "02",
        title: "AI Personality",
        description:
            "Discover your developer identity through intelligent analysis of your coding patterns and GitHub activity.",
        tag: "AI Powered",
    },
    {
        icon: HiOutlineLightningBolt,
        number: "03",
        title: "Instant Reports",
        description:
            "Transform your developer journey into visually engaging reports and shareable developer cards.",
        tag: "Quick Insights",
    },
    {
        icon: FaCodeBranch,
        number: "04",
        title: "Project Insights",
        description:
            "Explore your repositories, programming languages, project activity, and contribution patterns.",
        tag: "Code Analysis",
    },
    {
        icon: FaTrophy,
        number: "05",
        title: "Leaderboard",
        description:
            "Discover developer rankings and explore how your GitHub activity compares with others.",
        tag: "Competition",
    },
    {
        icon: FaUsers,
        number: "06",
        title: "Compare Developers",
        description:
            "Compare GitHub profiles side by side and explore differences in activity, skills, and repositories.",
        tag: "Comparison",
    },
];

const highlights = [
    {
        icon: HiOutlineChartBar,
        title: "Visualize",
        description: "Turn raw GitHub activity into meaningful insights.",
    },
    {
        icon: HiOutlineSparkles,
        title: "Discover",
        description: "Understand your unique developer identity.",
    },
    {
        icon: HiOutlineLightningBolt,
        title: "Showcase",
        description: "Present your developer journey with confidence.",
    },
];

const FeaturesPage = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);

    const scrollToFeatures = () => {
        document.getElementById("features-grid")?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "start",
        });
    };

    const handleAnalyze = () => {
        navigate("/dashboard");
    };

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add(
                {
                    reduceMotion: "(prefers-reduced-motion: reduce)",
                    noPreference: "(prefers-reduced-motion: no-preference)",
                },
                (context) => {
                    const { reduceMotion } = context.conditions;

                    if (reduceMotion) return;

                    // Hero entrance
                    gsap.from(".hero-content > *", {
                        opacity: 0,
                        y: 28,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: "power3.out",
                        clearProps: "all",
                    });

                    // Section heading reveal
                    gsap.utils.toArray(".section-reveal").forEach((element) => {
                        gsap.from(element, {
                            opacity: 0,
                            y: 35,
                            duration: 0.7,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: element,
                                start: "top 88%",
                                once: true,
                            },
                        });
                    });

                    // Feature card reveal
                    ScrollTrigger.batch(".feature-card", {
                        start: "top 88%",
                        once: true,
                        onEnter: (elements) => {
                            gsap.fromTo(
                                elements,
                                {
                                    opacity: 0,
                                    y: 35,
                                },
                                {
                                    opacity: 1,
                                    y: 0,
                                    duration: 0.65,
                                    stagger: 0.12,
                                    ease: "power2.out",
                                    overwrite: true,
                                }
                            );
                        },
                    });

                    // CTA reveal
                    gsap.from(".cta-content > *", {
                        opacity: 0,
                        y: 25,
                        duration: 0.7,
                        stagger: 0.12,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: ".cta-section",
                            start: "top 75%",
                            once: true,
                        },
                    });
                }
            );

            return () => mm.revert();
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className="min-h-screen overflow-hidden bg-[#050807] text-white selection:bg-green-500/30 selection:text-green-200"
        >
            <Navbar />

            {/* HERO SECTION */}
            <section
                className="relative flex min-h-[calc(100svh-76px)] items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
                aria-labelledby="features-heading"
            >
                {/* Background */}
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.14),transparent_55%)]" />

                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#050807_100%)]" />

                    <div
                        className="absolute inset-0 opacity-[0.035]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                            backgroundSize: "55px 55px",
                        }}
                    />

                    <div className="absolute left-[-150px] top-24 h-80 w-80 rounded-full bg-green-500/10 blur-[120px]" />

                    <div className="absolute bottom-0 right-[-120px] h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />
                </div>

                <div className="hero-content relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
                    {/* Eyebrow */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.07] px-4 py-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                        </span>

                        <span className="text-xs font-semibold tracking-[0.18em] text-green-300 sm:text-sm">
                            EXPLORE DEVSTACK
                        </span>
                    </div>

                    {/* Icon */}
                    <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/10 text-3xl text-green-400 shadow-[0_0_45px_rgba(34,197,94,0.12)] sm:h-20 sm:w-20 sm:text-4xl">
                        <HiOutlineLightningBolt />
                    </div>

                    {/* Heading */}
                    <h1
                        id="features-heading"
                        className="text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
                    >
                        Your GitHub.
                        <br />

                        <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                            Reimagined.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 md:text-lg">
                        More than numbers and repositories. Discover your developer
                        identity, understand your coding journey, and turn your GitHub
                        activity into meaningful insights.
                    </p>

                    {/* CTA */}
                    <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
                        <button
                            onClick={scrollToFeatures}
                            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-green-500 px-7 py-4 font-bold text-black shadow-[0_0_30px_rgba(34,197,94,0.2)] transition duration-300 hover:bg-green-400 hover:shadow-[0_0_45px_rgba(34,197,94,0.35)] focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-[#050807]"
                        >
                            Explore Features

                            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                        </button>

                        <button
                            onClick={handleAnalyze}
                            className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold text-gray-200 transition duration-300 hover:border-green-500/40 hover:bg-green-500/[0.08] hover:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                        >
                            <FiGithub className="text-lg" />
                            Analyze GitHub
                        </button>
                    </div>

                    {/* Bottom indicator */}
                    <div className="mt-20 flex flex-col items-center gap-3">
                        <span className="text-[10px] font-semibold tracking-[0.3em] text-gray-600">
                            DISCOVER WHAT'S POSSIBLE
                        </span>

                        <div className="h-10 w-px bg-gradient-to-b from-green-400/70 to-transparent" />
                    </div>
                </div>
            </section>

            {/* VALUE PROPOSITION */}
            <section className="relative border-y border-white/[0.06] bg-white/[0.015] px-5 py-20 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="section-reveal mb-12 text-center">
                        <span className="text-xs font-bold tracking-[0.25em] text-green-400">
                            THE DEVSTACK EXPERIENCE
                        </span>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                            From GitHub data to{" "}
                            <span className="text-green-400">developer identity.</span>
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                            Everything you need to understand your progress, explore your
                            strengths, and showcase your development journey.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {highlights.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="section-reveal group rounded-2xl border border-white/[0.07] bg-[#0a100d] p-7 transition duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-green-500/[0.035]"
                                >
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-2xl text-green-400 transition duration-300 group-hover:bg-green-500/15">
                                        <Icon />
                                    </div>

                                    <div className="mb-2 text-xs font-bold tracking-widest text-gray-600">
                                        0{index + 1}
                                    </div>

                                    <h3 className="text-xl font-bold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FEATURES GRID */}
            <section
                id="features-grid"
                className="relative scroll-mt-24 px-5 py-24 sm:px-8 md:py-32"
                aria-labelledby="feature-grid-heading"
            >
                <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-green-500/[0.04] blur-[130px]" />

                <div className="relative mx-auto max-w-7xl">
                    {/* Section Header */}
                    <div className="section-reveal mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
                        <div>
                            <span className="text-xs font-bold tracking-[0.25em] text-green-400">
                                BUILT FOR DEVELOPERS
                            </span>

                            <h2
                                id="feature-grid-heading"
                                className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
                            >
                                Powerful features.
                                <br />

                                <span className="text-green-400">Meaningful insights.</span>
                            </h2>
                        </div>

                        <p className="max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                            Explore the tools that help transform your GitHub profile into a
                            complete picture of your developer journey.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <article
                                    key={feature.number}
                                    className="feature-card group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0a100d] p-7 opacity-100 transition duration-300 hover:-translate-y-1 hover:border-green-500/35 hover:bg-[#0c1510] sm:p-8"
                                >
                                    {/* Hover accent */}
                                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-green-500/0 blur-[70px] transition duration-500 group-hover:bg-green-500/15" />

                                    <div className="relative">
                                        {/* Top row */}
                                        <div className="mb-9 flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/[0.08] text-2xl text-green-400 transition duration-300 group-hover:border-green-400/40 group-hover:bg-green-500/15">
                                                <Icon />
                                            </div>

                                            <span className="font-mono text-sm text-gray-700">
                                                / {feature.number}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <span className="inline-flex rounded-full border border-green-500/15 bg-green-500/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-green-400">
                                            {feature.tag}
                                        </span>

                                        <h3 className="mt-5 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-green-300 sm:text-2xl">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-gray-500">
                                            {feature.description}
                                        </p>

                                        {/* Bottom accent */}
                                        <div className="mt-8 h-px w-full bg-gradient-to-r from-green-500/30 via-white/[0.05] to-transparent" />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="cta-section relative overflow-hidden px-5 py-28 sm:px-8 md:py-36">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.12),transparent_65%)]" />

                    <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-green-500/20 to-transparent" />
                </div>

                <div className="cta-content relative mx-auto flex max-w-4xl flex-col items-center text-center">
                    <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-green-500/20 bg-green-500/10 text-3xl text-green-400 shadow-[0_0_45px_rgba(34,197,94,0.12)]">
                        <FiZap />
                    </div>

                    <span className="text-xs font-bold tracking-[0.25em] text-green-400">
                        YOUR JOURNEY STARTS HERE
                    </span>

                    <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        Ready to discover
                        <br />

                        <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                            your developer identity?
                        </span>
                    </h2>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                        Your GitHub profile tells a story. Let DevStack help you explore
                        the data, understand your strengths, and showcase your journey.
                    </p>

                    <button
                        onClick={handleAnalyze}
                        className="group mt-10 inline-flex items-center gap-3 rounded-xl bg-green-500 px-8 py-4 font-bold text-black shadow-[0_0_35px_rgba(34,197,94,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-green-400 hover:shadow-[0_0_55px_rgba(34,197,94,0.35)] focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-[#050807]"
                    >
                        Analyze Your GitHub

                        <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <p className="mt-5 text-xs text-gray-600">
                        Turn your contributions into your identity.
                    </p>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default FeaturesPage;
