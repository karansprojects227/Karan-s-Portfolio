"use client";

import { useRouter } from "next/navigation"; // note: next/navigation for App Router
import React from "react";
import {
  Dancing_Script,
  Cinzel,
  Permanent_Marker,
  Playwrite_CZ,
} from "next/font/google";

// fonts for different text
const dancing = Dancing_Script({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const cinzel = Cinzel({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const permanent = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
});

// Fixed particle coordinates keep the decorative motion consistent between renders.
// The original randomly placed particles remain visually equivalent.
const heroAtoms = [
  [11, 8, 3.6, 0.2],
  [24, 94, 5.4, 1.1],
  [36, 23, 4.5, 2.1],
  [44, 82, 6.0, 1.7],
  [59, 11, 4.2, 0.8],
  [73, 90, 5.7, 2.5],
  [84, 20, 3.8, 1.3],
  [92, 73, 6.2, 0.4],
  [18, 57, 5.1, 2.2],
  [66, 47, 4.7, 1.9],
  [49, 96, 6.4, 0.7],
];
const heroShards = [
  [18, 26, 0],
  [34, 72, 0.7],
  [69, 25, 1.4],
  [86, 74, 2.1],
  [51, 9, 2.8],
  [12, 55, 1.2],
  [75, 54, 3.1],
  [46, 88, 1.8],
];

export default function Home() {
  // contants variables
  const router = useRouter();

  const goToProjects = () => {
    router.push("/projects");
  };

  const goToContact = () => {
    router.push("/contact");
  };

  const milestones = [
    {
      year: "April 2021",
      title: "Completed 10th Grade",
      description: "Passed 10th from R.J.K High School, Begusarai, Bihar.",
    },
    {
      year: "March 2025",
      title: "Completed 12th Grade",
      description:
        "Passed 12th in Commerce from N.N. Sinha High School in Mansurchak, Begusarai.",
    },
    {
      year: "Sep 2025",
      title: "Web Dev Course",
      description:
        "Completed Web Development course (22 Sep 2025) with A grade, gaining full-stack skills.",
    },
    {
      year: "July 2025 - Dec 2025",
      title: "Internship at CFO CRAFT",
      description:
        "6 months hands-on experience with industry-level architecture, finance-related web applications, and innovative solutions.",
    },
  ];

  const differences = [
    {
      icon: "code",
      title: "Software Engineering",
      desc: "I build maintainable full-stack applications with a focus on clear architecture, reliable workflows, and thoughtful implementation.",
    },
    {
      icon: "workflow",
      title: "AI & Automation",
      desc: "I explore AI-assisted development and automation to simplify repetitive work, improve workflows, and build practical solutions.",
    },
    {
      icon: "lightbulb",
      title: "Product Thinking & Problem Solving",
      desc: "I focus on understanding real problems, designing useful experiences, and validating solutions through testing and iteration.",
    },
  ];

  const projects = [
    {
      img: "/featured-handoff-software.webp",
      alt: "Handoff Intelligence software access portal with organization registration and workspace sign-in",
      title: "Handoff Intelligence — Software",
      desc: "A role-based engineering platform for work ownership, structured handoffs, incident tracking, and auditable workflows.",
      caseStudyHref: "/projects#handoff-software",
      liveUrl: "https://handoff-intelligence-app.vercel.app/access",
    },
    {
      img: "/featured-handoff-landing.webp",
      alt: "Handoff Intelligence landing page with engineering continuity hero and illustrated handoff flow",
      title: "Handoff Intelligence — Landing Website",
      desc: "A responsive product website introducing Handoff Intelligence through clear feature storytelling, interactive visuals, and accessible navigation.",
      caseStudyHref: "/projects#handoff-landing",
      liveUrl: "https://handoff-intelligence.vercel.app",
    },
    {
      img: "/featured-cfocraft.webp",
      alt: "CFO CRAFT homepage showing the fractional finance service introduction",
      title: "CFO CRAFT",
      desc: "A business-focused website with consultation booking, event registrations, career applications, and client access workflows.",
      caseStudyHref: "/projects#cfo-craft",
      liveUrl: "https://cfocraft.com",
    },
  ];

  return (
    <main className="relative bg-gray-900 min-h-screen text-white font-sans">
      {/* Consistent mobile gutters, compact section transitions, and a gentle visual boundary. */}
      <style>{`
        #different, #projects-preview, #skills {
          border-top: 1px solid rgba(148, 163, 184, 0.09);
        }
        @media (max-width: 767px) {
          .home-balanced-section {
            padding-inline: 20px !important;
            padding-top: 36px !important;
            padding-bottom: 40px !important;
            min-height: 0 !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .home-balanced-section { min-height: 0 !important; }
        }
      `}</style>
      {/* hero main section */}
      <section
        id="hero"
        className="home-balanced-section min-h-screen flex flex-col justify-center items-center text-center px-4 py-12 md:py-8 relative overflow-hidden bg-gradient-to-b from-black via-[#050505] to-black"
      >
        {/* Micro Floating Atoms */}
        {heroAtoms.map(([top, left, duration, delay], i) => (
          <div
            key={i}
            className="absolute w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] bg-white/40 rounded-full blur-[1.5px]"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animation: `atomFloat ${duration}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          ></div>
        ))}

        {/* Desktop framing adds context without changing the profile photo. */}
        <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-center justify-items-center gap-0 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-12">
          <div
            className="hidden xl:flex w-full max-w-[225px] justify-self-end flex-col items-end text-right gap-3"
            aria-label="Engineering focus"
          >
            <div className="hero-identity-panel w-full rounded-2xl border border-cyan-400/25 bg-[#07131b]/75 px-5 py-4 shadow-[0_0_26px_rgba(0,208,230,0.09)] backdrop-blur-md">
              <span className="block text-[10px] font-semibold tracking-[0.22em] text-cyan-300/80">
                01 / ENGINEERING
              </span>
              <span className="mt-2 block text-base font-semibold text-white">
                Full-Stack Systems
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-300">
                Frontend · Backend · APIs
              </span>
            </div>
            <span
              className="mr-2 h-px w-16 bg-gradient-to-l from-cyan-400/60 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Profile Hologram: preserve original image path, morph, glow and hover behavior. */}
          <div className="relative w-36 h-36 sm:w-56 sm:h-56 md:w-62 md:h-62 group mb-4 perspective-[1200px] -mt-4 sm:mt-2">
            {/* Outer Liquid Holo Edge */}
            <div
              className="absolute inset-0 rounded-[36%_64%_46%_54%/58%_42%_58%_42%]
                          bg-gradient-to-br from-[#00f0ff]/25 via-[#7b5bff]/20 to-[#00eaff]/15
                          shadow-[0_0_35px_rgba(0,255,255,0.35)]
                          transition-all duration-700
                          group-hover:shadow-[0_0_70px_rgba(0,255,255,0.7)]
                          overflow-hidden"
            >
              {/* Morphing hologram gradient */}
              <div className="absolute inset-0 animate-[holoMorph_8s_linear_infinite] bg-[conic-gradient(from_0deg,_#00eaff,_#7b5bff,_#00eaff)] opacity-25 blur-[20px] rounded-full"></div>
            </div>

            {/* Inner Image Mask */}
            <div
              className="absolute inset-[5px] sm:inset-[6px] rounded-[38%_62%_48%_52%/55%_45%_60%_40%]
                          bg-black/20 backdrop-blur-xl shadow-inner shadow-cyan-400/25
                          group-hover:shadow-inner group-hover:shadow-cyan-300/50
                          transition-all duration-700"
            >
              <img
                src="/Karan-SDE.img"
                alt="Portrait of Karan Kumar"
                className="w-full h-full object-cover rounded-[38%_62%_48%_52%/55%_45%_60%_40%]
                         transition-all duration-[900ms] group-hover:scale-[1.1] group-hover:rotate-[1.5deg]"
              />
            </div>

            {/* Micro Floating Plasma Shards on Hover */}
            <div className="absolute inset-0 pointer-events-none">
              {heroShards.map(([top, left, delay], i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-80
                                      animate-[shardFloat_4s_linear_infinite]"
                  style={{
                    top: `${top}%`,
                    left: `${left}%`,
                    animationDelay: `${delay}s`,
                  }}
                ></div>
              ))}
            </div>

            {/* Edge Neon Ring */}
            <div
              className="absolute inset-0 rounded-[38%_62%_48%_52%/55%_45%_60%_40%]
                          ring-0 ring-cyan-400/0 group-hover:ring-[5px] sm:group-hover:ring-[6px] group-hover:ring-cyan-400/50
                          transition-all duration-700"
            ></div>
          </div>

          <div
            className="hidden xl:flex w-full max-w-[225px] justify-self-start flex-col items-start text-left gap-3"
            aria-label="Automation focus"
          >
            <div className="hero-identity-panel w-full rounded-2xl border border-purple-400/25 bg-[#110c1c]/75 px-5 py-4 shadow-[0_0_26px_rgba(147,91,255,0.1)] backdrop-blur-md">
              <span className="block text-[10px] font-semibold tracking-[0.19em] text-purple-300/80">
                02 / BUILDING WITH AI
              </span>
              <span className="mt-2 block text-base font-semibold text-white">
                AI &amp; Automation
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-300">
                Practical workflows
              </span>
            </div>
            <span
              className="ml-2 h-px w-16 bg-gradient-to-r from-purple-400/60 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Name */}
        <h1
          className="relative z-10 mt-4 text-[clamp(1.55rem,8vw,2rem)] sm:text-[clamp(2.7rem,6vw,5.25rem)] whitespace-nowrap font-black tracking-tight leading-none select-none"
          style={{
            fontFamily: "Poppins, Inter, sans-serif",
            color: "transparent",
            WebkitBackgroundClip: "text",
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(180,220,255,0.7) 40%, rgba(140,140,140,0.4) 70%, rgba(255,255,255,0.9) 100%)",
            WebkitTextStroke: "1.8px rgba(255,255,255,0.2)",
            textShadow: `
              0 0 12px rgba(200,220,255,0.18),
              0 0 25px rgba(170,200,255,0.12),
              inset 0 0 18px rgba(255,255,255,0.25)
            `,
            filter:
              "drop-shadow(0 0 20px rgba(255,255,255,0.08)) drop-shadow(0 0 6px rgba(120,120,255,0.15))",
            backdropFilter: "blur(2px)",
            animation: "glassPulse 5s ease-in-out infinite",
            lineHeight: "0.9",
          }}
        >
          KARAN KUMAR
        </h1>

        {/* Subtitle */}
        <p
          className="relative z-10 mt-3 max-w-5xl px-1 text-[clamp(1rem,2.4vw,1.9rem)] font-bold select-none uppercase leading-snug"
          style={{
            fontFamily: "Inter, Poppins, sans-serif",
            backgroundImage:
              "linear-gradient(90deg, #f5f5f5 0%, #c7c7c7 45%, #dfdfdf 80%)",
            color: "transparent",
            WebkitBackgroundClip: "text",
            WebkitTextStroke: "1.5px rgba(255,255,255,0.22)",
            textShadow: "0 0 18px rgba(255,255,255,0.25)",
            letterSpacing: "1px",
            lineHeight: "1",
          }}
        >
          Software Engineer • Full-Stack Developer
        </p>

        {/* Description */}
        <p
          className={`${cinzel.className} relative z-10 mt-2 max-w-xl sm:max-w-2xl px-2 text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed`}
        >
          I build reliable, scalable digital products by combining software
          engineering, thoughtful design, and real-world problem solving.
        </p>

        {/* CTA Buttons */}
        <div className="relative z-10 flex w-full max-w-sm flex-col gap-4 mt-6 sm:w-auto sm:max-w-none sm:flex-row sm:gap-6">
          <button
            onClick={goToProjects}
            className="w-full sm:w-auto px-10 sm:px-12 py-3 sm:py-4 rounded-xl text-black font-bold tracking-wide shadow-xl transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(255,255,255,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transform-none"
            style={{
              background:
                "linear-gradient(90deg, #ffffff 0%, #ececec 50%, #ffffff 100%)",
              fontFamily: "Inter, Poppins, sans-serif",
            }}
          >
            View My Work <span aria-hidden="true">↗</span>
          </button>
          <button
            onClick={goToContact}
            className="w-full sm:w-auto px-10 sm:px-12 py-3 sm:py-4 rounded-xl border border-cyan-400/60 hover:border-cyan-300 hover:shadow-[0_0_22px_rgba(34,211,238,0.16)] text-gray-200 font-bold tracking-wide transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transform-none"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Contact Me <span aria-hidden="true">↗</span>
          </button>
        </div>

        {/* Reduced-motion support affects only the hero; default photo effects stay intact. */}
        <style>{`
          @media (prefers-reduced-motion: reduce) {
            #hero [class*="animate-"],
            #hero [style*="animation"],
            #hero .hero-identity-panel,
            #hero h1 { animation: none !important; transition: none !important; }
            #hero .hero-identity-panel { transform: none !important; }
          }

          @keyframes atomFloat {
            0% { transform: translateY(0px); opacity: 0.3; }
            50% { transform: translateY(-15px); opacity: 0.6; }
            100% { transform: translateY(0px); opacity: 0.3; }
          }
        
          @keyframes glassPulse {
            0% {
              text-shadow:
                0 0 12px rgba(200,220,255,0.15),
                0 0 25px rgba(170,200,255,0.1),
                inset 0 0 15px rgba(255,255,255,0.1);
            }
            100% {
              text-shadow:
                0 0 18px rgba(200,220,255,0.22),
                0 0 32px rgba(170,200,255,0.18),
                inset 0 0 22px rgba(255,255,255,0.22);
            }
          }
        
          @keyframes holoMorph {
            0% { transform: rotate(0deg); }
            50% { transform: rotate(180deg) scale(1.05); }
            100% { transform: rotate(360deg); }
          }
        
          @keyframes shardFloat {
            0% { transform: translateY(0px) scale(0.8); opacity: 0.2; }
            50% { transform: translateY(-15px) scale(1.2); opacity: 1; }
            100% { transform: translateY(0px) scale(0.8); opacity: 0.2; }
          }
        `}</style>
      </section>

      {/* what make me different */}
      <section
        id="different"
        className="home-balanced-section min-h-screen flex flex-col justify-center items-center text-center px-4 py-12 md:py-20 relative overflow-hidden bg-gradient-to-b from-black via-[#050505] to-black"
      >
        {/* Micro Floating Atoms */}
        {heroAtoms.map(([top, left, duration, delay], i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute pointer-events-none w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] bg-white/40 rounded-full blur-[1.5px]"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animation: `atomFloat ${duration}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}

        {/* Section Title */}
        <h2
          className="text-[clamp(1.5rem,6vw,2.5rem)] sm:text-[5vw] md:text-[4.5vw] font-black tracking-tight leading-snug select-none"
          style={{
            fontFamily: "Poppins, Inter, sans-serif",
            color: "transparent",
            WebkitBackgroundClip: "text",
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(180,220,255,0.7) 40%, rgba(140,140,140,0.4) 70%, rgba(255,255,255,0.9) 100%)",
            WebkitTextStroke: "1.8px rgba(255,255,255,0.2)",
            textShadow: `
              0 0 12px rgba(200,220,255,0.18),
              0 0 25px rgba(170,200,255,0.12),
              inset 0 0 18px rgba(255,255,255,0.25)
            `,
            filter:
              "drop-shadow(0 0 20px rgba(255,255,255,0.08)) drop-shadow(0 0 6px rgba(120,120,255,0.15))",
            backdropFilter: "blur(2px)",
            animation: "glassPulse 5s ease-in-out infinite",
            lineHeight: "1.2",
          }}
        >
          What Makes Me Different?
        </h2>

        {/* Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 md:mt-10 w-full lg:w-[calc(100%-13rem)] max-w-[1120px] items-stretch">
          {differences.map((skill, i) => (
            <div
              key={i}
              className={`difference-card flex h-full sm:min-h-[255px] min-w-0 flex-col items-center backdrop-blur-md rounded-3xl p-4 sm:p-6 border shadow-lg hover:scale-[1.025] motion-reduce:hover:scale-100 transition-all duration-500 motion-reduce:transition-none ${i === 2 ? "sm:col-span-2 sm:w-[calc(50%-1rem)] sm:justify-self-center lg:col-span-1 lg:w-full" : ""}`}
              style={{
                backgroundColor: ["rgba(9, 23, 31, .70)", "rgba(20, 15, 31, .70)", "rgba(10, 25, 23, .70)"][i],
                borderColor: ["rgba(81, 203, 231, .22)", "rgba(175, 139, 238, .22)", "rgba(100, 215, 187, .22)"][i],
                "--accent-color": ["#69d5ee", "#bba1f1", "#79dbc1"][i],
                "--accent-glow": ["rgba(64, 200, 230, .16)", "rgba(169, 129, 241, .16)", "rgba(92, 209, 178, .16)"][i],
              }}
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 mb-3 shrink-0 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: ["rgba(61, 198, 231, .19)", "rgba(166, 124, 235, .19)", "rgba(92, 205, 175, .19)"][i] }} >
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: "var(--accent-color)" }}
                  aria-hidden="true"
                >
                  {skill.icon === "code" && (
                    <>
                      <path d="m8 17-5-5 5-5" />
                      <path d="m16 7 5 5-5 5" />
                      <path d="m14 4-4 16" />
                    </>
                  )}
                  {skill.icon === "workflow" && (
                    <>
                      <rect x="3" y="3" width="7" height="7" rx="1.5" />
                      <rect x="14" y="14" width="7" height="7" rx="1.5" />
                      <path d="M10 6.5h5a3 3 0 0 1 3 3V14" />
                      <path d="m15 11 3 3 3-3" />
                    </>
                  )}
                  {skill.icon === "lightbulb" && (
                    <>
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                      <path d="M15 14.5c0-1.6 4-3.4 4-7.1a7 7 0 0 0-14 0c0 3.7 4 5.5 4 7.1V16h6v-1.5Z" />
                    </>
                  )}
                </svg>
              </div>
              <h3 className={`${cinzel.className} text-base sm:text-lg font-semibold text-white leading-snug mb-3`}>
                {skill.title}
              </h3>
              <span className="difference-divider mb-4 h-[2px] w-10 rounded-full" aria-hidden="true" />
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-[35ch]">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle card accent glow; existing section motion stays intact. */}
        <style>{`
          #different .difference-card:hover {
            border-color: var(--accent-color);
            box-shadow: 0 12px 32px var(--accent-glow);
          }
          #different .difference-divider { background: var(--accent-color); opacity: .85; }
          @media (prefers-reduced-motion: reduce) {
            #different .difference-card { transition: none !important; }
          }
          @keyframes atomFloat {
            0% { transform: translateY(0px); opacity: 0.3; }
            50% { transform: translateY(-15px); opacity: 0.6; }
            100% { transform: translateY(0px); opacity: 0.3; }
          }
        
          @keyframes glassPulse {
            0% {
              text-shadow:
                0 0 12px rgba(200,220,255,0.15),
                0 0 25px rgba(170,200,255,0.1),
                inset 0 0 15px rgba(255,255,255,0.1);
            }
            100% {
              text-shadow:
                0 0 18px rgba(200,220,255,0.22),
                0 0 32px rgba(170,200,255,0.18),
                inset 0 0 22px rgba(255,255,255,0.22);
            }
          }
        `}</style>
      </section>

      {/* projects */}
      <section
        id="projects-preview"
        className="home-balanced-section min-h-screen flex flex-col justify-center items-center text-center px-4 py-10 md:py-8 xl:py-6 relative overflow-hidden bg-gradient-to-b from-black via-[#050505] to-black"
      >
        {/* Micro Floating Atoms */}
        {heroAtoms.map(([top, left, duration, delay], i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute pointer-events-none w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] bg-white/40 rounded-full blur-[1.5px]"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animation: `atomFloat ${duration}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}

        {/* Cinematic Edge Gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(0,200,255,0.04),transparent)]"></div>

        {/* ================= TITLE ================= */}
        <h2
          className="text-[clamp(1.6rem,7vw,2.5rem)] sm:text-[6vw] md:text-[4vw] font-black tracking-tight leading-snug select-none"
          style={{
            fontFamily: "Poppins, Inter, sans-serif",
            color: "transparent",
            WebkitBackgroundClip: "text",
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(180,220,255,0.7) 40%, rgba(140,140,140,0.4) 70%, rgba(255,255,255,0.9) 100%)",
            WebkitTextStroke: "1.8px rgba(255,255,255,0.2)",
            textShadow: `
              0 0 12px rgba(200,220,255,0.18),
              0 0 25px rgba(170,200,255,0.12),
              inset 0 0 18px rgba(255,255,255,0.25)
            `,
            filter:
              "drop-shadow(0 0 20px rgba(255,255,255,0.08)) drop-shadow(0 0 6px rgba(120,120,255,0.15))",
            backdropFilter: "blur(2px)",
            animation: "glassPulse 5s ease-in-out infinite",
            lineHeight: "1.2",
          }}
        >
          Featured Projects
        </h2>

        {/* ================= PROJECT CARDS ================= */}
        <div className="relative z-20 mt-7 grid w-full max-w-6xl grid-cols-1 items-stretch justify-items-center gap-5 px-0 sm:px-4 md:mt-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`relative flex h-full w-full max-w-[390px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-gray-950/60 p-4 text-center shadow-[0_0_25px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/40 hover:shadow-[0_0_50px_rgba(0,200,255,0.25)] motion-reduce:transform-none sm:p-5 ${i === 2 ? "md:col-span-2 md:justify-self-center lg:col-span-1" : ""}`}
            >
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent" aria-hidden="true" />

              <a
                href="/projects"
                className="relative mb-3 block aspect-video w-full overflow-hidden rounded-2xl bg-[#101522] shadow-[0_0_20px_rgba(255,255,255,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                aria-label={`View Projects page for ${project.title}`}
              >
                <img
                  src={project.img}
                  alt={project.alt}
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </a>

              <h3 className={`${cinzel.className} relative text-base font-semibold leading-snug text-cyan-300 sm:text-lg`}>
                {project.title}
              </h3>

              <p className="relative mt-2 mb-3 flex-1 text-sm leading-relaxed text-gray-300">
                {project.desc}
              </p>

              <div className="relative mt-auto flex w-full flex-col gap-2">
                <a
                  href={project.caseStudyHref}
                  className="flex min-h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-white via-[#ececec] to-white px-4 py-2 text-sm font-bold text-black transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  aria-label={`View case study for ${project.title}`}
                >
                  View Case Study <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-4 w-4 shrink-0">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 w-full items-center justify-center rounded-xl border border-cyan-400/60 px-4 py-2 text-sm font-semibold text-gray-100 transition-all duration-300 hover:border-cyan-300 hover:shadow-[0_0_18px_rgba(34,211,238,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  aria-label={`Open ${project.title} live website in a new tab`}
                >
                  Live Website <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-4 w-4 shrink-0">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Keyframes */}
        <style>{`
          @keyframes atomFloat {
            0% { transform: translateY(0px); opacity: 0.3; }
            50% { transform: translateY(-15px); opacity: 0.6; }
            100% { transform: translateY(0px); opacity: 0.3; }
          }
        
          @keyframes glassPulse {
            0% {
              text-shadow:
                0 0 12px rgba(200,220,255,0.15),
                0 0 25px rgba(170,200,255,0.1),
                inset 0 0 15px rgba(255,255,255,0.1);
            }
            100% {
              text-shadow:
                0 0 18px rgba(200,220,255,0.22),
                0 0 32px rgba(170,200,255,0.18),
                inset 0 0 22px rgba(255,255,255,0.22);
            }
          }
        `}</style>
      </section>

      {/* skills in shorts */}
      <section
        id="skills"
        className="home-balanced-section relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#0a0a0a] to-black px-4 py-12 sm:py-14 md:py-12"
      >
        {/* Deterministic particles preserve the existing atmosphere without hydration mismatch. */}
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute h-[6px] w-[6px] rounded-full bg-white/40 blur-[1.5px] sm:h-[8px] sm:w-[8px]"
            style={{
              top: `${(i * 37 + 11) % 100}%`,
              left: `${(i * 53 + 17) % 100}%`,
              animation: `atomFloat ${3 + (i % 5) * 0.85}s ease-in-out infinite`,
              animationDelay: `${(i % 7) * 0.55}s`,
            }}
          />
        ))}

        {/* Preserve the existing titanium-frosted heading. */}
        <h2
          className="relative z-10 mb-3 text-center text-[12vw] font-extrabold tracking-tight select-none sm:text-[8vw] md:text-[6vw]"
          style={{
            fontFamily: "Poppins, Inter, sans-serif",
            color: "transparent",
            WebkitBackgroundClip: "text",
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(190,220,255,0.55), rgba(120,120,120,0.45), rgba(255,255,255,0.9))",
            WebkitTextStroke: "1.6px rgba(255,255,255,0.18)",
            textShadow: `
              0 0 15px rgba(200,220,255,0.18),
              0 0 28px rgba(170,200,255,0.12),
              inset 0 0 20px rgba(255,255,255,0.2)
            `,
            animation: "glassPulse 4s ease-in-out infinite",
          }}
        >
          SKILLS
        </h2>

        <p
          className={`${cinzel.className} relative z-10 mb-8 max-w-2xl text-center text-sm leading-relaxed text-gray-300 sm:mb-10 sm:text-base md:text-lg`}
          style={{ textShadow: "0 0 8px rgba(255,255,255,0.12)" }}
        >
          Technologies and engineering practices behind my work.
        </p>

        {/* No category cards: simple headings and the original frosted-glass pills. */}
        <div className="relative z-10 grid w-full max-w-[1080px] grid-cols-1 items-start gap-x-12 gap-y-7 pb-0 sm:gap-y-9 md:grid-cols-2 md:gap-y-10">
          {[
            {
              title: "Core Development",
              accent: "#75d5ed",
              skills: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "REST APIs", "HTML & CSS"],
            },
            {
              title: "Engineering Practices",
              accent: "#b9a4f2",
              skills: ["System Design", "Testing", "Debugging", "Git & GitHub", "CI/CD"],
            },
            {
              title: "AI & Automation",
              accent: "#80d9c5",
              skills: ["AI-Assisted Development", "Workflow Automation", "Prompt Engineering"],
            },
            {
              title: "Product & Problem Solving",
              accent: "#e4b6d9",
              skills: ["Product Thinking", "Problem Solving", "Responsive Design", "UX Thinking"],
            },
          ].map((group, groupIndex) => (
            <div key={group.title} className="flex min-w-0 flex-col items-center gap-3 text-center sm:gap-4 md:items-start md:text-left">
              <h3
                className="text-sm font-semibold tracking-wide sm:text-base"
                style={{ color: group.accent }}
              >
                <span className="mr-2 text-xs opacity-70">{String(groupIndex + 1).padStart(2, "0")} /</span>
                {group.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5 md:justify-start md:gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="group relative inline-flex items-center rounded-full px-4 py-2.5 text-sm font-medium tracking-wide select-none transition-transform duration-500 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:px-5 sm:py-3 sm:text-base"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      backdropFilter: "blur(12px)",
                      boxShadow: "inset 0 0 8px rgba(255,255,255,0.15), 0 3px 10px rgba(255,255,255,0.05)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                      style={{
                        background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 70%)",
                        filter: "blur(10px)",
                      }}
                    />
                    <span
                      className={`${cinzel.className} relative whitespace-nowrap`}
                      style={{
                        backgroundImage: "linear-gradient(90deg, #ffffff, #e0e0e0, #cfcfcf)",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                        WebkitTextStroke: "0.5px rgba(255,255,255,0.3)",
                        textShadow: "0 0 2px rgba(255,255,255,0.2)",
                      }}
                    >
                      {skill}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes atomFloat {
            0% { transform: translateY(0px); opacity: 0.3; }
            50% { transform: translateY(-15px); opacity: 0.6; }
            100% { transform: translateY(0px); opacity: 0.3; }
          }
          @keyframes glassPulse {
            0% {
              text-shadow:
                0 0 12px rgba(200,220,255,0.2),
                0 0 24px rgba(170,200,255,0.12),
                inset 0 0 15px rgba(255,255,255,0.1);
            }
            100% {
              text-shadow:
                0 0 20px rgba(200,220,255,0.25),
                0 0 32px rgba(170,200,255,0.18),
                inset 0 0 20px rgba(255,255,255,0.25);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            #skills [style*="animation"] { animation: none !important; }
          }
        `}</style>
      </section>
    </main>
  );
}
