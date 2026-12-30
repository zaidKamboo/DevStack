import React, { useEffect, useRef } from "react";

import { motion, useReducedMotion } from "framer-motion";

import {
    FaGithub,
    FaChartBar,
    FaShareAlt,
    FaUserAstronaut,
    FaCodeBranch,
    FaFire,
} from "react-icons/fa";

import {
    HiSparkles,
    HiOutlineLightningBolt,
} from "react-icons/hi";

import {
    FiTrendingUp,
    FiArrowUpRight,
} from "react-icons/fi";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


// =====================================
// ICON STYLES
// =====================================

const iconClass = `
    text-2xl
    text-green-400
    transition-transform duration-300
    group-hover:scale-110
`;


// =====================================
// FEATURES DATA
// =====================================

const features = [
    {
        title: "GitHub Analyzer",
        desc: "Deep analysis of repositories, languages, commits, stars and your overall GitHub presence.",
        icon: FaGithub,
        tag: "CORE ANALYTICS",
    },
    {
        title: "Language Insights",
        desc: "Discover your technology preferences through detailed programming language breakdowns.",
        icon: FaChartBar,
        tag: "TECH STACK",
    },
    {
        title: "Dev Personality",
        desc: "Understand your coding behavior, development patterns and unique developer identity.",
        icon: FaUserAstronaut,
        tag: "IDENTITY",
    },
    {
        title: "Repo Intelligence",
        desc: "Explore your repository ecosystem and uncover patterns behind your development journey.",
        icon: FaCodeBranch,
        tag: "REPOSITORIES",
    },
    {
        title: "Activity Tracking",
        desc: "Visualize your commits, pushes and contribution activity to understand your consistency.",
        icon: FiTrendingUp,
        tag: "PRODUCTIVITY",
    },
    {
        title: "Viral Dev Cards",
        desc: "Transform your developer statistics into visually appealing cards ready to share.",
        icon: FaShareAlt,
        tag: "SOCIAL SHARING",
    },
    {
        title: "Performance Score",
        desc: "Get a comprehensive developer score based on your GitHub activity and engineering impact.",
        icon: FaFire,
        tag: "PERFORMANCE",
    },
    {
        title: "Smart Insights",
        desc: "Explore AI-powered recommendations and actionable suggestions to improve your profile.",
        icon: HiSparkles,
        tag: "AI INTELLIGENCE",
    },
    {
        title: "Real-time Analysis",
        desc: "Process GitHub information and transform development activity into meaningful visual insights.",
        icon: HiOutlineLightningBolt,
        tag: "FAST PROCESSING",
    },
];


// =====================================
// FEATURES COMPONENT
// =====================================

const Features = () => {

    const sectionRef = useRef(null);

    const prefersReducedMotion = useReducedMotion();


    // =====================================
    // GSAP SCROLL ANIMATIONS
    // =====================================

    useEffect(() => {

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {

            // HEADING ANIMATION

            gsap.fromTo(
                ".features-heading",
                {
                    autoAlpha: 0,
                    y: 35,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".features-heading",
                        start: "top 85%",
                        once: true,
                    },
                }
            );


            // DESCRIPTION ANIMATION

            gsap.fromTo(
                ".features-description",
                {
                    autoAlpha: 0,
                    y: 20,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.7,
                    delay: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".features-description",
                        start: "top 88%",
                        once: true,
                    },
                }
            );


            // CARD ANIMATIONS

            const cards = gsap.utils.toArray(".feature-card");

            ScrollTrigger.batch(cards, {

                start: "top 90%",

                once: true,

                onEnter: (elements) => {

                    gsap.fromTo(
                        elements,
                        {
                            autoAlpha: 0,
                            y: 45,
                            scale: 0.97,
                        },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.65,
                            stagger: 0.1,
                            ease: "power3.out",
                            overwrite: true,
                        }
                    );

                },

            });

        }, sectionRef);


        return () => {
            ctx.revert();
        };

    }, [prefersReducedMotion]);


    // =====================================
    // JSX
    // =====================================

    return (

        <section
            ref={sectionRef}
            id="features"

            className="
                relative isolate
                w-full

                overflow-hidden

                bg-[#050807]
                text-white

                px-4 sm:px-6 lg:px-8

                py-20 sm:py-24 lg:py-32
            "
        >

            {/* =====================================
                BACKGROUND EFFECTS
            ===================================== */}

            {/* RADIAL BACKGROUND */}

            <div className="
                absolute inset-0 -z-30

                bg-[radial-gradient(ellipse_at_50%_0%,rgba(34,197,94,0.12),transparent_60%)]

                pointer-events-none
            " />


            {/* BOTTOM GRADIENT */}

            <div className="
                absolute inset-0 -z-30

                bg-gradient-to-b
                from-transparent
                via-transparent
                to-[#050807]

                pointer-events-none
            " />


            {/* GRID */}

            <div className="
                absolute inset-0 -z-20

                opacity-[0.025]

                bg-[linear-gradient(to_right,#22c55e_1px,transparent_1px),linear-gradient(to_bottom,#22c55e_1px,transparent_1px)]

                bg-[size:55px_55px]

                pointer-events-none
            " />


            {/* LEFT GLOW */}

            <div className="
                absolute top-40 -left-40

                w-80 h-80

                rounded-full

                bg-green-500/[0.07]
                blur-[110px]

                pointer-events-none
            " />


            {/* RIGHT GLOW */}

            <div className="
                absolute bottom-20 -right-40

                w-96 h-96

                rounded-full

                bg-emerald-500/[0.06]
                blur-[120px]

                pointer-events-none
            " />


            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <div className="
                relative z-10

                max-w-7xl
                mx-auto
            ">


                {/* =====================================
                    SECTION HEADER
                ===================================== */}

                <div className="
                    max-w-3xl
                    mx-auto

                    text-center

                    mb-14 sm:mb-16 lg:mb-20
                ">


                    {/* BADGE */}

                    <div className="
                        inline-flex
                        items-center
                        gap-2

                        px-4 py-2

                        mb-6

                        rounded-full

                        bg-green-400/[0.06]
                        border border-green-400/15

                        text-green-400

                        text-[10px] sm:text-xs

                        font-semibold
                        tracking-[1.5px]
                    ">

                        <HiSparkles className="text-base" />

                        WHAT MAKES DEVSTACK DIFFERENT

                    </div>


                    {/* HEADING */}

                    <motion.h2
                        initial={false}

                        className="
                            features-heading

                            text-3xl
                            sm:text-4xl
                            md:text-5xl
                            lg:text-6xl

                            font-black

                            tracking-tight
                            leading-tight
                        "
                    >

                        Everything You Need

                        <span className="
                            block mt-2

                            bg-gradient-to-r
                            from-green-300
                            via-green-400
                            to-emerald-500

                            bg-clip-text
                            text-transparent
                        ">
                            To Understand Your Code
                        </span>

                    </motion.h2>


                    {/* DESCRIPTION */}

                    <p className="
                        features-description

                        mt-6

                        text-gray-400

                        text-sm
                        sm:text-base

                        leading-7

                        max-w-2xl
                        mx-auto
                    ">

                        Go beyond commits and repositories.
                        Discover your developer identity through
                        powerful analytics, intelligent insights
                        and meaningful visualizations.

                    </p>

                </div>


                {/* =====================================
                    FEATURES GRID
                ===================================== */}

                <div className="
                    grid

                    grid-cols-1
                    sm:grid-cols-2
                    lg:grid-cols-3

                    gap-4
                    sm:gap-5
                    lg:gap-6
                ">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (

                            <div
                                key={feature.title}

                                className="
                                    feature-card

                                    group

                                    relative

                                    min-h-[220px]

                                    rounded-2xl

                                    p-[1px]

                                    bg-gradient-to-br
                                    from-white/[0.09]
                                    via-white/[0.02]
                                    to-green-500/[0.12]

                                    hover:from-green-400/40
                                    hover:via-green-500/10
                                    hover:to-emerald-400/30

                                    transition-all duration-500
                                "
                            >

                                {/* CARD INNER */}

                                <div className="
                                    relative

                                    flex flex-col

                                    h-full

                                    min-h-[218px]

                                    overflow-hidden

                                    rounded-2xl

                                    p-5 sm:p-6 lg:p-7

                                    bg-[#090f0b]

                                    border border-white/[0.025]

                                    transition-all duration-500

                                    group-hover:bg-[#0b140e]

                                    group-hover:shadow-[0_15px_45px_rgba(34,197,94,0.08)]
                                ">


                                    {/* TOP ACCENT */}

                                    <div className="
                                        absolute top-0 left-0

                                        w-full h-[1px]

                                        bg-gradient-to-r
                                        from-transparent
                                        via-green-400/50
                                        to-transparent

                                        opacity-0

                                        group-hover:opacity-100

                                        transition-opacity duration-500
                                    " />


                                    {/* DECORATIVE GLOW */}

                                    <div className="
                                        absolute

                                        -top-16
                                        -right-16

                                        w-40 h-40

                                        rounded-full

                                        bg-green-500/[0.07]

                                        blur-[65px]

                                        opacity-0

                                        group-hover:opacity-100

                                        transition-opacity duration-500

                                        pointer-events-none
                                    " />


                                    {/* CARD HEADER */}

                                    <div className="
                                        relative z-10

                                        flex items-center
                                        justify-between

                                        mb-7
                                    ">


                                        {/* ICON */}

                                        <div className="
                                            flex items-center
                                            justify-center

                                            w-12 h-12

                                            rounded-xl

                                            bg-green-400/[0.07]

                                            border border-green-400/10

                                            transition-all duration-300

                                            group-hover:bg-green-400/[0.12]

                                            group-hover:border-green-400/25

                                            group-hover:shadow-[0_0_25px_rgba(34,197,94,0.12)]
                                        ">

                                            <Icon className={iconClass} />

                                        </div>


                                        {/* INDEX */}

                                        <span className="
                                            text-xs

                                            font-mono

                                            text-gray-600

                                            group-hover:text-green-500/60

                                            transition-colors duration-300
                                        ">

                                            {String(index + 1).padStart(2, "0")}

                                        </span>

                                    </div>


                                    {/* CARD CONTENT */}

                                    <div className="
                                        relative z-10
                                        flex-1
                                    ">

                                        {/* TAG */}

                                        <p className="
                                            text-[9px]

                                            uppercase

                                            tracking-[1.7px]

                                            font-bold

                                            text-green-500/60

                                            mb-2
                                        ">

                                            {feature.tag}

                                        </p>


                                        {/* TITLE */}

                                        <h3 className="
                                            text-lg
                                            sm:text-xl

                                            font-bold

                                            text-gray-100

                                            tracking-tight

                                            group-hover:text-green-300

                                            transition-colors duration-300
                                        ">

                                            {feature.title}

                                        </h3>


                                        {/* DESCRIPTION */}

                                        <p className="
                                            mt-3

                                            text-sm

                                            text-gray-500

                                            leading-6

                                            group-hover:text-gray-400

                                            transition-colors duration-300
                                        ">

                                            {feature.desc}

                                        </p>

                                    </div>


                                    {/* BOTTOM DECORATION */}

                                    <div className="
                                        relative z-10

                                        mt-6

                                        pt-4

                                        border-t border-white/[0.05]

                                        flex items-center
                                        justify-between
                                    ">

                                        <span className="
                                            text-[10px]

                                            font-medium

                                            tracking-wide

                                            text-gray-600

                                            group-hover:text-green-500/70

                                            transition-colors duration-300
                                        ">

                                            DEVSTACK FEATURE

                                        </span>


                                        <FiArrowUpRight className="
                                            text-gray-600

                                            text-lg

                                            group-hover:text-green-400

                                            group-hover:-translate-y-0.5

                                            group-hover:translate-x-0.5

                                            transition-all duration-300
                                        " />

                                    </div>

                                </div>

                            </div>

                        );

                    })}

                </div>


                {/* =====================================
                    BOTTOM CALLOUT
                ===================================== */}

                <div className="
                    mt-12 sm:mt-16

                    flex flex-col
                    sm:flex-row

                    items-center
                    justify-center

                    gap-3 sm:gap-4

                    text-center
                ">

                    <div className="
                        flex items-center
                        justify-center

                        w-9 h-9

                        rounded-full

                        bg-green-400/10

                        border border-green-400/10
                    ">

                        <HiSparkles className="
                            text-green-400
                            text-lg
                        " />

                    </div>


                    <p className="
                        text-gray-500

                        text-xs sm:text-sm

                        leading-relaxed
                    ">

                        One platform. Multiple insights.
                        <span className="text-green-400 font-semibold ml-1">
                            A clearer picture of your developer journey.
                        </span>

                    </p>

                </div>


            </div>

        </section>

    );

};

export default Features;