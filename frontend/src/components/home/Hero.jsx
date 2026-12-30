import React, {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    motion,
    useReducedMotion,
} from "framer-motion";

import {
    FaGithub,
} from "react-icons/fa";

import {
    FiArrowRight,
    FiTerminal,
} from "react-icons/fi";

import {
    HiSparkles,
} from "react-icons/hi";

import { gsap } from "gsap";

import { useNavigate } from "react-router-dom";


const Hero = () => {

    const navigate = useNavigate();

    const containerRef = useRef(null);

    const prefersReducedMotion = useReducedMotion();

    const [githubUsername, setGithubUsername] = useState("");
    const [error, setError] = useState("");

    // =====================================
    // GSAP BACKGROUND ANIMATIONS
    // =====================================

    useEffect(() => {

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {

            gsap.to(".hero-orb-1", {
                y: 45,
                x: 20,
                duration: 7,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            gsap.to(".hero-orb-2", {
                y: -40,
                x: -20,
                duration: 8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            gsap.to(".hero-orb-3", {
                scale: 1.15,
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

        }, containerRef);

        return () => ctx.revert();

    }, [prefersReducedMotion]);


    // =====================================
    // ANALYZE GITHUB PROFILE
    // =====================================

    const handleAnalyze = (e) => {

        e.preventDefault();

        const username = githubUsername.trim();

        if (!username) {
            setError("Please enter your GitHub username.");
            return;
        }

        // GitHub username validation
        const githubRegex = /^(?!-)[a-zA-Z0-9-]{1,39}(?<!-)$/;

        if (!githubRegex.test(username)) {
            setError("Please enter a valid GitHub username.");
            return;
        }

        setError("");

        navigate(
            `/dashboard?github_username=${encodeURIComponent(
                username.toLowerCase()
            )}`
        );

    };


    // =====================================
    // ANIMATION VARIANTS
    // =====================================

    const fadeUp = {
        hidden: {
            opacity: 0,
            y: 25,
        },

        visible: {
            opacity: 1,
            y: 0,
        },
    };


    const transition = {
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
    };


    // =====================================
    // JSX
    // =====================================

    return (

        <section
            ref={containerRef}
            className="
                relative isolate
                min-h-[calc(100svh-76px)]
                flex items-center justify-center
                overflow-hidden

                bg-[#050807]
                text-white

                px-4 sm:px-6 lg:px-8
                py-24 sm:py-28 lg:py-32
            "
        >

            {/* =====================================
                BACKGROUND EFFECTS
            ===================================== */}

            {/* RADIAL GRADIENT */}

            <div className="
                absolute inset-0 -z-30
                bg-[radial-gradient(ellipse_at_50%_0%,rgba(34,197,94,0.15),transparent_55%)]
            " />


            {/* BOTTOM GRADIENT */}

            <div className="
                absolute inset-0 -z-30
                bg-gradient-to-b
                from-transparent
                via-transparent
                to-[#050807]
            " />


            {/* GRID */}

            <div className="
                absolute inset-0 -z-20
                opacity-[0.035]

                bg-[linear-gradient(to_right,#22c55e_1px,transparent_1px),linear-gradient(to_bottom,#22c55e_1px,transparent_1px)]

                bg-[size:55px_55px]

                [mask-image:linear-gradient(to_bottom,black,transparent_90%)]
            " />


            {/* FLOATING ORBS */}

            <div className="
                hero-orb-1
                absolute -z-10
                top-10 -left-32

                w-64 sm:w-96
                h-64 sm:h-96

                rounded-full
                bg-green-500/[0.09]
                blur-[100px]

                pointer-events-none
            " />


            <div className="
                hero-orb-2
                absolute -z-10
                bottom-0 -right-32

                w-72 sm:w-[450px]
                h-72 sm:h-[450px]

                rounded-full
                bg-emerald-400/[0.08]
                blur-[110px]

                pointer-events-none
            " />


            <div className="
                hero-orb-3
                absolute -z-10
                top-1/2 left-1/2
                -translate-x-1/2
                -translate-y-1/2

                w-64 h-64
                rounded-full

                bg-green-400/[0.025]
                blur-[100px]

                pointer-events-none
            " />


            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <div className="
                relative z-10
                w-full max-w-6xl
                mx-auto
                text-center
            ">


                {/* =====================================
                    TOP BADGE
                ===================================== */}

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={transition}

                    className="
                        inline-flex
                        items-center gap-2.5

                        px-4 sm:px-5
                        py-2.5

                        rounded-full

                        bg-green-400/[0.06]
                        border border-green-400/15

                        text-green-400

                        text-[10px] sm:text-xs
                        font-semibold
                        tracking-[1px]

                        shadow-[0_0_30px_rgba(34,197,94,0.06)]

                        mb-8 sm:mb-10
                    "
                >

                    <span className="
                        relative flex items-center justify-center
                        w-2 h-2
                    ">

                        <span className="
                            absolute
                            w-full h-full
                            rounded-full
                            bg-green-400
                            animate-ping
                            opacity-60
                        " />

                        <span className="
                            relative
                            w-1.5 h-1.5
                            rounded-full
                            bg-green-400
                        " />

                    </span>


                    <HiSparkles className="text-base" />

                    AI-POWERED DEVELOPER IDENTITY PLATFORM

                </motion.div>


                {/* =====================================
                    MAIN HEADING
                ===================================== */}

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{
                        ...transition,
                        delay: 0.1,
                    }}

                    className="space-y-2"
                >

                    <h1 className="
                        font-black
                        tracking-[-0.055em]
                        leading-[1.05]

                        text-5xl
                        sm:text-6xl
                        md:text-7xl
                        lg:text-8xl
                        xl:text-9xl
                    ">

                        <span className="
                            block

                            bg-gradient-to-r
                            from-green-300
                            via-green-400
                            to-emerald-500

                            bg-clip-text
                            text-transparent

                            drop-shadow-[0_0_35px_rgba(34,197,94,0.16)]
                        ">
                            DevStack
                        </span>


                        <span className="
                            inline-flex
                            items-center
                            justify-center
                            gap-2 sm:gap-4

                            text-white
                            mt-2
                        ">

                            Analyzer

                            <HiSparkles className="
                                text-green-400
                                text-3xl
                                sm:text-5xl
                                md:text-6xl

                                drop-shadow-[0_0_20px_rgba(34,197,94,0.7)]
                            " />

                        </span>

                    </h1>

                </motion.div>


                {/* =====================================
                    DESCRIPTION
                ===================================== */}

                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"

                    transition={{
                        ...transition,
                        delay: 0.2,
                    }}

                    className="
                        max-w-2xl
                        mx-auto

                        mt-7 sm:mt-8

                        text-gray-400

                        text-sm
                        sm:text-base
                        md:text-lg

                        leading-7 sm:leading-8

                        px-2
                    "
                >

                    Turn your GitHub activity into your developer identity.
                    Discover your coding personality, visualize your
                    engineering strengths, and unlock AI-powered insights
                    from the way you build.

                </motion.p>


                {/* =====================================
                    GITHUB INPUT
                ===================================== */}

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"

                    transition={{
                        ...transition,
                        delay: 0.35,
                    }}

                    className="
                        w-full
                        max-w-2xl
                        mx-auto

                        mt-10 sm:mt-12
                    "
                >

                    <form
                        onSubmit={handleAnalyze}
                        className="w-full"
                    >

                        {/* INPUT CONTAINER */}

                        <div className="
                            relative group

                            rounded-2xl

                            p-[1px]

                            bg-gradient-to-r
                            from-green-500/30
                            via-green-400/10
                            to-emerald-500/30

                            hover:from-green-400/60
                            hover:via-green-400/20
                            hover:to-emerald-400/60

                            transition-all duration-500
                        ">

                            <div className="
                                relative

                                flex flex-col
                                sm:flex-row

                                items-stretch
                                sm:items-center

                                gap-3

                                p-2.5 sm:p-3

                                rounded-2xl

                                bg-[#080e0a]/95
                                backdrop-blur-2xl

                                shadow-[0_15px_60px_rgba(0,0,0,0.35)]

                                group-hover:shadow-[0_15px_70px_rgba(34,197,94,0.10)]

                                transition-all duration-500
                            ">


                                {/* INPUT ICON */}

                                <div className="
                                    hidden sm:flex

                                    w-12 h-12
                                    shrink-0

                                    items-center
                                    justify-center

                                    rounded-xl

                                    bg-green-400/[0.08]
                                    border border-green-400/10

                                    text-green-400

                                    ml-1
                                ">

                                    <FaGithub className="text-2xl" />

                                </div>


                                {/* INPUT */}

                                <div className="
                                    flex-1
                                    min-w-0
                                    text-left
                                    px-2 sm:px-1
                                ">

                                    <label
                                        htmlFor="github-username"
                                        className="
                                            block
                                            text-[10px]
                                            uppercase
                                            tracking-[1.5px]
                                            font-bold
                                            text-gray-500
                                            mb-1
                                        "
                                    >
                                        GitHub Username
                                    </label>


                                    <input
                                        id="github-username"

                                        type="text"

                                        name="githubUsername"

                                        autoComplete="off"

                                        spellCheck="false"

                                        maxLength={39}

                                        value={githubUsername}

                                        onChange={(e) => {

                                            setGithubUsername(
                                                e.target.value
                                            );

                                            if (error) {
                                                setError("");
                                            }

                                        }}

                                        placeholder="e.g. torvalds"

                                        aria-invalid={Boolean(error)}

                                        aria-describedby={
                                            error
                                                ? "github-error"
                                                : "github-hint"
                                        }

                                        className="
                                            w-full

                                            bg-transparent
                                            outline-none

                                            text-white
                                            text-sm sm:text-base

                                            placeholder:text-gray-600

                                            font-medium
                                        "
                                    />

                                </div>


                                {/* ANALYZE BUTTON */}

                                <motion.button
                                    type="submit"

                                    whileHover={
                                        prefersReducedMotion
                                            ? {}
                                            : {
                                                scale: 1.025,
                                                y: -1,
                                            }
                                    }

                                    whileTap={{
                                        scale: 0.97,
                                    }}

                                    className="
                                        relative
                                        overflow-hidden

                                        flex
                                        items-center
                                        justify-center

                                        gap-2

                                        w-full
                                        sm:w-auto

                                        min-h-12

                                        px-7
                                        py-3

                                        rounded-xl

                                        bg-green-400
                                        hover:bg-green-300

                                        text-black

                                        font-bold
                                        text-sm

                                        shadow-[0_0_25px_rgba(34,197,94,0.18)]

                                        transition-colors duration-300

                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-green-400
                                        focus-visible:ring-offset-2
                                        focus-visible:ring-offset-black
                                    "
                                >

                                    <span className="relative z-10">
                                        Analyze Profile
                                    </span>

                                    <FiArrowRight className="
                                        relative z-10
                                        text-lg
                                    " />

                                </motion.button>

                            </div>

                        </div>


                        {/* INPUT ERROR */}

                        {error && (

                            <p
                                id="github-error"
                                role="alert"
                                className="
                                    mt-3
                                    text-sm
                                    text-red-400
                                    text-left
                                    px-2
                                "
                            >
                                {error}
                            </p>

                        )}


                        {!error && (

                            <p
                                id="github-hint"
                                className="
                                    mt-3
                                    text-xs
                                    text-gray-600
                                    text-center
                                "
                            >
                                <FiTerminal className="
                                    inline mr-1
                                    text-green-500
                                " />

                                Enter your public GitHub username to get started.

                            </p>

                        )}

                    </form>

                </motion.div>


                {/* =====================================
                    FEATURE INDICATORS
                ===================================== */}

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"

                    transition={{
                        ...transition,
                        delay: 0.5,
                    }}

                    className="
                        mt-10 sm:mt-14

                        flex
                        flex-wrap
                        items-center
                        justify-center

                        gap-3 sm:gap-4
                    "
                >

                    {[
                        "GitHub Insights",
                        "Developer Personality",
                        "AI-Powered Analysis",
                    ].map((item, index) => (

                        <div
                            key={item}

                            className="
                                flex
                                items-center
                                gap-2

                                px-3 sm:px-4
                                py-2.5

                                rounded-full

                                bg-white/[0.025]
                                border border-white/[0.06]

                                text-gray-400

                                text-[11px] sm:text-xs
                                font-medium

                                hover:text-green-400
                                hover:border-green-400/20
                                hover:bg-green-400/[0.04]

                                transition-all duration-300
                            "
                        >

                            <HiSparkles className="
                                text-green-400
                                text-sm
                            " />

                            {item}

                        </div>

                    ))}

                </motion.div>


                {/* =====================================
                    BOTTOM DECORATION
                ===================================== */}

                <motion.div
                    initial={{
                        opacity: 0,
                    }}

                    animate={{
                        opacity: 1,
                    }}

                    transition={{
                        delay: 0.8,
                        duration: 1,
                    }}

                    className="
                        mt-16 sm:mt-20

                        flex
                        items-center
                        justify-center

                        gap-3

                        text-gray-600
                        text-[10px]
                        uppercase
                        tracking-[3px]
                    "
                >

                    <span className="
                        w-8 h-[1px]
                        bg-gradient-to-r
                        from-transparent
                        to-green-500/40
                    " />

                    BUILT FOR DEVELOPERS

                    <span className="
                        w-8 h-[1px]
                        bg-gradient-to-l
                        from-transparent
                        to-green-500/40
                    " />

                </motion.div>

            </div>

        </section>

    );

};

export default Hero;