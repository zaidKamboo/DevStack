
import React, { useEffect, useState } from "react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import {
    FaCode,
    FaStar,
    FaProjectDiagram,
    FaBug,
    FaChartPie,
    FaGitAlt,
    FaTimes,
    FaExpandAlt,
} from "react-icons/fa";

import { FiTrendingUp } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import { BsActivity } from "react-icons/bs";

const COLORS = {
    green: "#22c55e",
    emerald: "#10b981",
    lime: "#84cc16",
    teal: "#14b8a6",
    background: "#050807",
};

const PIE_COLORS = [
    "#22c55e",
    "#10b981",
    "#84cc16",
];

const tooltipStyle = {
    backgroundColor: "#07100b",
    border: "1px solid rgba(34,197,94,0.3)",
    borderRadius: "12px",
    color: "#fff",
    boxShadow: "0 10px 35px rgba(0,0,0,0.4)",
    fontSize: "12px",
};

const axisStyle = {
    fill: "#6b7280",
    fontSize: 11,
};

// ------------------------------------
// Demo Analytics Data
// ------------------------------------

const commitsData = [
    { name: "Jan", value: 20 },
    { name: "Feb", value: 40 },
    { name: "Mar", value: 30 },
    { name: "Apr", value: 60 },
    { name: "May", value: 45 },
    { name: "Jun", value: 75 },
];

const starsData = [
    { name: "Jan", value: 12 },
    { name: "Feb", value: 25 },
    { name: "Mar", value: 21 },
    { name: "Apr", value: 42 },
    { name: "May", value: 38 },
    { name: "Jun", value: 58 },
];

const reposData = [
    { name: "Frontend", value: 12 },
    { name: "Backend", value: 18 },
    { name: "Fullstack", value: 10 },
    { name: "Others", value: 8 },
];

const prsData = [
    { name: "Jan", value: 8 },
    { name: "Feb", value: 15 },
    { name: "Mar", value: 12 },
    { name: "Apr", value: 25 },
    { name: "May", value: 20 },
    { name: "Jun", value: 34 },
];

const issuesData = [
    { name: "Open", value: 18 },
    { name: "Closed", value: 35 },
    { name: "Pending", value: 12 },
];

const languagesData = [
    { name: "JavaScript", value: 60 },
    { name: "Python", value: 25 },
    { name: "Other", value: 15 },
];

// ------------------------------------
// Chart Configuration
// ------------------------------------

const charts = [
    {
        id: "commits",
        title: "Commits",
        subtitle: "Coding activity",
        type: "area",
        data: commitsData,
        icon: FaGitAlt,
        metric: "75",
        trend: "+18.5%",
    },
    {
        id: "stars",
        title: "Stars",
        subtitle: "Community recognition",
        type: "line",
        data: starsData,
        icon: FaStar,
        metric: "58",
        trend: "+12.4%",
    },
    {
        id: "repos",
        title: "Repositories",
        subtitle: "Project distribution",
        type: "bar",
        data: reposData,
        icon: FaProjectDiagram,
        metric: "48",
        trend: "Projects",
    },
    {
        id: "prs",
        title: "Pull Requests",
        subtitle: "Contribution activity",
        type: "area",
        data: prsData,
        icon: FiTrendingUp,
        metric: "34",
        trend: "+22.8%",
    },
    {
        id: "issues",
        title: "Issues",
        subtitle: "Issue management",
        type: "bar",
        data: issuesData,
        icon: FaBug,
        metric: "65",
        trend: "Tracked",
    },
    {
        id: "languages",
        title: "Languages",
        subtitle: "Technology distribution",
        type: "pie",
        data: languagesData,
        icon: FaChartPie,
        metric: "03",
        trend: "Technologies",
    },
];

// ------------------------------------
// Reusable Chart Renderer
// ------------------------------------

const renderChart = (type, data, id, full = false) => {
    const gradientId = `gradient - ${id} `;

    const commonTooltip = (
        <Tooltip
            contentStyle={tooltipStyle}
            cursor={{
                stroke: "rgba(34,197,94,0.2)",
                strokeDasharray: "4 4",
            }}
        />
    );

    const commonAxis = full
        ? {
            tick: axisStyle,
            axisLine: false,
            tickLine: false,
        }
        : {};

    switch (type) {
        case "area":
            return (
                <AreaChart data={data}>
                    <defs>
                        <linearGradient
                            id={gradientId}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor={COLORS.green}
                                stopOpacity={0.45}
                            />
                            <stop
                                offset="95%"
                                stopColor={COLORS.green}
                                stopOpacity={0}
                            />
                        </linearGradient>
                    </defs>

                    {full && (
                        <>
                            <XAxis dataKey="name" {...commonAxis} />
                            <YAxis {...commonAxis} />
                        </>
                    )}

                    {commonTooltip}

                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={COLORS.green}
                        strokeWidth={3}
                        fill={`url(#${gradientId})`}
                        activeDot={{
                            r: 6,
                            fill: COLORS.green,
                            stroke: "#fff",
                            strokeWidth: 2,
                        }}
                    />
                </AreaChart>
            );

        case "bar":
            return (
                <BarChart data={data}>
                    <defs>
                        <linearGradient
                            id={gradientId}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor={COLORS.green}
                            />
                            <stop
                                offset="100%"
                                stopColor={COLORS.emerald}
                                stopOpacity={0.25}
                            />
                        </linearGradient>
                    </defs>

                    {full && (
                        <>
                            <XAxis dataKey="name" {...commonAxis} />
                            <YAxis {...commonAxis} />
                        </>
                    )}

                    {commonTooltip}

                    <Bar
                        dataKey="value"
                        fill={`url(#${gradientId})`}
                        radius={[6, 6, 0, 0]}
                        maxBarSize={full ? 45 : 28}
                    />
                </BarChart>
            );

        case "line":
            return (
                <LineChart data={data}>
                    <defs>
                        <linearGradient
                            id={gradientId}
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0"
                        >
                            <stop
                                offset="0%"
                                stopColor={COLORS.emerald}
                            />
                            <stop
                                offset="100%"
                                stopColor={COLORS.green}
                            />
                        </linearGradient>
                    </defs>

                    {full && (
                        <>
                            <XAxis dataKey="name" {...commonAxis} />
                            <YAxis {...commonAxis} />
                        </>
                    )}

                    {commonTooltip}

                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke={`url(#${gradientId})`}
                        strokeWidth={3}
                        dot={full ? { r: 4, fill: COLORS.green } : false}
                        activeDot={{
                            r: 7,
                            fill: COLORS.green,
                            stroke: "#fff",
                            strokeWidth: 2,
                        }}
                    />
                </LineChart>
            );

        case "pie":
            return (
                <PieChart>
                    {commonTooltip}

                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={full ? 65 : 30}
                        outerRadius={full ? 105 : 48}
                        paddingAngle={4}
                        stroke="none"
                        label={full}
                        labelLine={full}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={entry.name}
                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                            />
                        ))}
                    </Pie>
                </PieChart>
            );

        default:
            return null;
    }
};

// ------------------------------------
// Main Dashboard Component
// ------------------------------------

const Demo = () => {
    const [activeChart, setActiveChart] = useState(null);

    // Close modal using Escape key
    useEffect(() => {
        if (!activeChart) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setActiveChart(null);
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeChart]);

    return (
        <section
            id="analytics-demo"
            className="relative isolate overflow-hidden bg-[#050807] px-4 py-20 text-white sm:px-6 sm:py-24 lg:py-28"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.12),transparent_55%)]" />

                <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-green-500/[0.07] blur-[120px]" />

                <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-emerald-500/[0.07] blur-[120px]" />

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
                {/* Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.07] px-4 py-2">
                        <HiSparkles className="text-green-400" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-green-400 sm:text-xs">
                            Developer Intelligence
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                        Dev Analytics{" "}
                        <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                            Dashboard
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                        Visualize your development journey through meaningful
                        metrics, contribution patterns, and technology
                        insights.
                    </p>
                </div>

                {/* Dashboard Container */}
                <div className="relative overflow-hidden rounded-3xl border border-green-500/15 bg-[#090e0b]/90 p-4 shadow-[0_0_70px_rgba(34,197,94,0.07)] backdrop-blur-xl sm:p-6 md:p-8">
                    {/* Dashboard Header */}
                    <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10">
                                <BsActivity className="text-xl text-green-400" />
                            </div>

                            <div>
                                <h3 className="text-base font-semibold text-white">
                                    Analytics Overview
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">
                                    Your development activity at a glance
                                </p>
                            </div>
                        </div>

                        <div className="flex w-fit items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/[0.06] px-3 py-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />

                            <span className="text-[10px] font-semibold uppercase tracking-wider text-yellow-400">
                                Demo Data
                            </span>
                        </div>
                    </div>

                    {/* Chart Grid */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {charts.map((chart) => {
                            const Icon = chart.icon;

                            return (
                                <button
                                    key={chart.id}
                                    type="button"
                                    onClick={() => setActiveChart(chart)}
                                    aria-label={`View ${chart.title} analytics details`}
                                    className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d1510]/80 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-[#101c14] hover:shadow-[0_12px_35px_rgba(34,197,94,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                                >
                                    {/* Card Glow */}
                                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-500/[0.05] blur-3xl transition duration-500 group-hover:bg-green-500/[0.12]" />

                                    {/* Card Header */}
                                    <div className="relative mb-5 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/15 bg-green-500/[0.08] transition duration-300 group-hover:border-green-500/30 group-hover:bg-green-500/15">
                                                <Icon className="text-lg text-green-400" />
                                            </div>

                                            <div>
                                                <h4 className="text-sm font-semibold text-gray-100">
                                                    {chart.title}
                                                </h4>

                                                <p className="mt-1 text-[10px] text-gray-500">
                                                    {chart.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        <FaExpandAlt className="text-xs text-gray-600 transition-colors group-hover:text-green-400" />
                                    </div>

                                    {/* Metric */}
                                    <div className="relative mb-3 flex items-end justify-between">
                                        <span className="text-2xl font-bold tracking-tight text-white">
                                            {chart.metric}
                                        </span>

                                        <span className="text-[10px] font-medium text-green-400">
                                            {chart.trend}
                                        </span>
                                    </div>

                                    {/* Chart */}
                                    <div className="relative h-28 w-full min-w-0">
                                        <ResponsiveContainer
                                            width="100%"
                                            height="100%"
                                        >
                                            {renderChart(
                                                chart.type,
                                                chart.data,
                                                chart.id
                                            )}
                                        </ResponsiveContainer>
                                    </div>

                                    {/* Footer */}
                                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                                        <span className="text-[10px] text-gray-500">
                                            Sample visualization
                                        </span>

                                        <span className="text-[10px] font-medium text-green-500 transition-colors group-hover:text-green-300">
                                            Explore details →
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Dashboard Footer */}
                    <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-5 text-center sm:flex-row sm:text-left">
                        <p className="text-xs text-gray-500">
                            Interactive developer analytics preview
                        </p>

                        <div className="flex items-center gap-2 text-xs text-green-400">
                            <FaCode />
                            <span>Built for developers</span>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 text-center">
                    <p className="text-sm text-gray-400">
                        Your GitHub activity tells a story.
                    </p>

                    <p className="mt-2 text-xs font-semibold tracking-[0.15em] text-green-400">
                        LET DEVSTACK VISUALIZE IT.
                    </p>
                </div>
            </div>

            {/* -------------------------------- */}
            {/* Chart Details Modal */}
            {/* -------------------------------- */}

            {activeChart && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-md"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setActiveChart(null);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="chart-modal-title"
                        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-green-500/20 bg-[#090e0b] shadow-[0_0_80px_rgba(34,197,94,0.12)]"
                    >
                        {/* Modal Glow */}
                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-green-500/[0.08] blur-[100px]" />

                        {/* Modal Header */}
                        <div className="relative flex items-center justify-between border-b border-white/[0.07] p-5 sm:p-7">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10">
                                    {React.createElement(
                                        activeChart.icon,
                                        {
                                            className:
                                                "text-xl text-green-400",
                                        }
                                    )}
                                </div>

                                <div>
                                    <h3
                                        id="chart-modal-title"
                                        className="text-lg font-bold text-white"
                                    >
                                        {activeChart.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {activeChart.subtitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setActiveChart(null)}
                                aria-label="Close chart details"
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-gray-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="relative p-5 sm:p-7">
                            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="text-xs text-gray-500">
                                        Total metric
                                    </p>

                                    <p className="mt-1 text-3xl font-bold text-green-400">
                                        {activeChart.metric}
                                    </p>
                                </div>

                                <span className="rounded-full border border-yellow-500/20 bg-yellow-500/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-yellow-400">
                                    Demo Data
                                </span>
                            </div>

                            <div className="h-64 w-full min-w-0 sm:h-80">
                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >
                                    {renderChart(
                                        activeChart.type,
                                        activeChart.data,
                                        `${activeChart.id} -modal`,
                                        true
                                    )}
                                </ResponsiveContainer>
                            </div>

                            <p className="mt-5 text-center text-xs leading-6 text-gray-500">
                                This is a sample visualization. Actual
                                analytics should be populated using GitHub
                                API data.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Demo;
