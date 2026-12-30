
import React, { useEffect, useState } from "react";

import {
    FaGithub,
    FaLinkedin,
    FaCode,
} from "react-icons/fa";

import {
    HiSparkles,
} from "react-icons/hi";

import {
    FiArrowUpRight,
    FiClock,
} from "react-icons/fi";

const navigationLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Analytics", href: "#analytics-demo" },
    { name: "Get Started", href: "#get-started" },
];

const socialLinks = [
    {
        name: "GitHub",
        icon: FaGithub,
        href: "https://github.com/",
    },
    {
        name: "LinkedIn",
        icon: FaLinkedin,
        href: "https://www.linkedin.com/",
    },
];

const Footer = () => {
    const [time, setTime] = useState("");

    // Update clock once per minute
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();

            setTime(
                now.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZoneName: "short",
                })
            );
        };

        updateTime();

        const interval = setInterval(updateTime, 60000);

        return () => clearInterval(interval);
    }, []);

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative isolate overflow-hidden border-t border-green-500/15 bg-[#050807] px-4 pt-16 text-white sm:px-6 sm:pt-20">

            {/* Background Effects */}
            <div className="pointer-events-none absolute inset-0 -z-10">

                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(34,197,94,0.10),transparent_65%)]" />

                <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-green-500/[0.06] blur-[120px]" />

                <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-emerald-500/[0.06] blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(34,197,94,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.5) 1px, transparent 1px)",
                        backgroundSize: "55px 55px",
                    }}
                />

            </div>

            {/* Top Accent */}
            <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-green-400/70 to-transparent shadow-[0_0_15px_rgba(34,197,94,0.5)]" />

            <div className="mx-auto max-w-7xl">

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

                    {/* Brand Section */}
                    <div className="text-center sm:text-left lg:col-span-5">

                        {/* Logo */}
                        <a
                            href="#home"
                            aria-label="DevStack home"
                            className="group inline-flex items-center justify-center gap-3 sm:justify-start"
                        >
                            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-green-500/25 bg-gradient-to-br from-[#0b1c11] to-[#050807] shadow-[0_0_25px_rgba(34,197,94,0.12)] transition duration-300 group-hover:border-green-400/50 group-hover:shadow-[0_0_35px_rgba(34,197,94,0.2)]">

                                <div className="absolute inset-0 bg-green-500/10 opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />

                                <FaCode className="relative z-10 text-xl text-green-400" />

                            </div>

                            <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-2xl font-black tracking-tight text-transparent">
                                DevStack
                            </span>
                        </a>

                        {/* Description */}
                        <p className="mx-auto mt-6 max-w-sm text-sm leading-7 text-gray-400 sm:mx-0">
                            Analyze your GitHub profile, discover developer
                            insights, visualize engineering patterns, and
                            showcase your coding identity with DevStack.
                        </p>

                        {/* Live Clock */}
                        <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-green-500/15 bg-green-500/[0.04] px-4 py-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/10">
                                <FiClock className="text-green-400" />
                            </div>

                            <div className="text-left">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                                    Local Time
                                </p>

                                <p className="mt-1 text-xs font-medium text-green-400">
                                    {time || "--:--"}
                                </p>
                            </div>

                            <span className="ml-2 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />

                        </div>

                    </div>

                    {/* Navigation */}
                    <div className="text-center sm:text-left lg:col-span-3">

                        <div className="mb-6 flex items-center justify-center gap-3 sm:justify-start">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/[0.08]">
                                <HiSparkles className="text-lg text-green-400" />
                            </div>

                            <h3 className="text-base font-semibold text-white">
                                Explore
                            </h3>

                        </div>

                        <ul className="space-y-4">

                            {navigationLinks.map((link) => (
                                <li key={link.name}>

                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-gray-400 transition duration-200 hover:translate-x-1 hover:text-green-400 focus-visible:outline-none focus-visible:text-green-400"
                                    >

                                        <span className="h-1.5 w-1.5 rounded-full bg-green-500/50 transition group-hover:bg-green-400 group-hover:shadow-[0_0_8px_rgba(34,197,94,0.8)]" />

                                        {link.name}

                                        <FiArrowUpRight className="text-xs opacity-0 transition group-hover:opacity-100" />

                                    </a>

                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Social Section */}
                    <div className="text-center sm:text-left lg:col-span-4">

                        <div className="mb-6 flex items-center justify-center gap-3 sm:justify-start">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/[0.08]">
                                <FaGithub className="text-lg text-green-400" />
                            </div>

                            <h3 className="text-base font-semibold text-white">
                                Connect With Us
                            </h3>

                        </div>

                        <p className="mb-6 max-w-xs text-sm leading-6 text-gray-400">
                            Follow the journey, explore the code, and stay
                            connected with the developer community.
                        </p>

                        {/* Social Links */}
                        <div className="flex justify-center gap-3 sm:justify-start">

                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit DevStack on ${social.name} `}
                                        className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400 hover:shadow-[0_8px_25px_rgba(34,197,94,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                                    >
                                        <Icon className="text-xl transition-transform duration-300 group-hover:scale-110" />
                                    </a>
                                );
                            })}

                        </div>

                        {/* Community Badge */}
                        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-green-500/15 bg-green-500/[0.05] px-3 py-2">

                            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />

                            <span className="text-[10px] font-medium tracking-wide text-green-400">
                                BUILT FOR DEVELOPERS
                            </span>

                        </div>

                    </div>

                </div>

                {/* Brand Marquee - Static for better performance */}
                <div className="relative overflow-hidden border-y border-green-500/10 py-5">

                    <p className="text-center text-[10px] font-semibold uppercase leading-7 tracking-[0.25em] text-green-400/50 sm:text-xs sm:tracking-[0.35em]">
                        DEVSTACK <span className="mx-2 text-green-500">•</span>
                        ANALYZE <span className="mx-2 text-green-500">•</span>
                        SHARE <span className="mx-2 text-green-500">•</span>
                        GROW <span className="mx-2 text-green-500">•</span>
                        BUILD <span className="mx-2 text-green-500">•</span>
                        CODE <span className="mx-2 text-green-500">•</span>
                        REPEAT
                    </p>

                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-gray-500">
                        © {currentYear}{" "}
                        <span className="font-semibold text-gray-300">
                            DevStack
                        </span>
                        . All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />

                        Building smarter developer identities.
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
