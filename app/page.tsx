
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const projects = [
  {
    category: "ARTIFICIAL INTELLIGENCE · MACHINE LEARNING",
    title: "Sentinel",
    subtitle: "Finding the unusual, before it becomes a problem.",
    description:
      "An AI-powered credit card fraud detection system that explores anomaly detection to identify suspicious transactions and make digital payments safer.",
    technologies: ["Python", "FastAPI", "Next.js", "Supabase", "Machine Learning"],
    visual: "sentinel",
  },
  {
    category: "FULL STACK DEVELOPMENT",
    title: "FocusFlow",
    subtitle: "A little more focus. A little less chaos.",
    description:
      "A productivity application designed to help users organise their work, manage tasks and build better focus habits through a clean and interactive experience.",
    technologies: ["React", "Vite", "Node.js", "Express", "Claude API"],
    visual: "focusflow",
  },
  {
    category: "GENERATIVE AI",
    title: "Story Generator",
    subtitle: "Turning imagination into visual stories.",
    description:
      "A text-to-image story generation project developed during the GUVI × HCL hackathon, exploring the creative possibilities of generative AI.",
    technologies: ["Python", "Generative AI", "Text-to-Image"],
    visual: "story",
  },
];


const skillGroups = [
  {
    title: "Programming",
    description: "The languages I use to think through problems.",
    skills: ["C", "C++", "Python", "JavaScript"],
  },
  {
    title: "AI & Machine Learning",
    description: "The area I am most curious to explore and build in.",
    skills: ["Machine Learning", "Anomaly Detection", "Generative AI", "Prompt Engineering"],
  },
  {
    title: "Web Development",
    description: "Turning ideas into useful, interactive experiences.",
    skills: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js", "Node.js", "Express", "FastAPI"],
  },
  {
    title: "Tools & Platforms",
    description: "The tools that support my everyday workflow.",
    skills: ["Git", "GitHub", "VS Code", "Supabase", "Google Cloud"],
  },
];

const experiences = [
  {
    type: "INTERNSHIP",
    title: "Labmentix",
    role: "Internship Experience",
    description:
      "An opportunity to gain practical exposure, work on assigned tasks and strengthen my understanding of technology through hands-on learning.",
  },
  {
    type: "INTERNSHIP",
    title: "CodeAlpha",
    role: "Python Development",
    description:
      "Worked on Python-based projects, including a Language Translation Tool built using Streamlit, deep-translator and gTTS, along with an FAQ chatbot.",
  },
  {
    type: "COMMUNITY & LEADERSHIP",
    title: "GDG on Campus, ABESEC",
    role: "PR & Outreach Head",
    description:
      "Working with the community team on outreach, collaborations, communication and event initiatives while helping connect students with technology and opportunities.",
  },
  {
    type: "COMMUNITY & TEAMWORK",
    title: "Connect Karo",
    role: "LinkedIn Taskforce",
    description:
      "Participated in a team-based LinkedIn Taskforce sprint, where our team secured second place through collaboration and consistent effort.",
  },
  {
    type: "HACKATHON",
    title: "GUVI × HCL",
    role: "48-Hour Hackathon",
    description:
      "Collaborated on a Text-to-Image Story Generator, exploring how generative AI can transform written ideas into visual storytelling experiences.",
  },
  {
    type: "CLOUD LEARNING",
    title: "Google Cloud",
    role: "Cloud Labs & Skill Badges",
    description:
      "Explored Google Cloud through hands-on labs and completed learning activities that helped build familiarity with cloud technologies.",
  },
];


type CertificateGroupKey = "recognition" | "learning" | "programs" | "participation";
type CertificateItem = {
  group: CertificateGroupKey;
  type: string;
  title: string;
  original: string;
  preview: string;
  alternateOriginal?: string;
  detail?: string;
};

const certificates: CertificateItem[] = [
  { group: "recognition", type: "AWARD · HACKATHON", title: "GDG Internal Hackathon Winner", original: "/certificates/originals/gdg-winner.jpeg", preview: "/certificates/originals/gdg-winner.jpeg" },
  { group: "recognition", type: "AI CHALLENGE", title: "Gemini Quizoff 2026", original: "/certificates/originals/gemini-quizzoff-2026.pdf", preview: "/certificates/previews/gemini-quizzoff-2026.jpg" },
  { group: "recognition", type: "RECOGNITION", title: "GDG Leadership Appreciation", original: "/certificates/originals/rajshree-leadership-appreciation.pdf", preview: "/certificates/previews/rajshree-leadership-appreciation.jpg" },
  { group: "learning", type: "CLOUD · GENERATIVE AI", title: "AWS Academy Generative AI Foundations", original: "/certificates/originals/awsacademy-aiml-certification.pdf", preview: "/certificates/previews/awsacademy-aiml-certification.jpg", alternateOriginal: "/certificates/originals/aws-aiml.jpeg" },
  { group: "learning", type: "ABTALKS · COMPLETION", title: "60-Day Claude AI Challenge", original: "/certificates/originals/abtalks-claude-challenge-rajshree-abt-cc-9mmhg.pdf", preview: "/certificates/previews/abtalks-claude-challenge-rajshree-abt-cc-9mmhg.jpg" },
  { group: "learning", type: "COMPLETION", title: "1M1B Final Certificate", original: "/certificates/originals/1m1b-final-certificate.pdf", preview: "/certificates/previews/1m1b-final-certificate.jpg" },
  { group: "learning", type: "LEARNING", title: "FutureSkills Certificate", original: "/certificates/originals/certificate-futureskill.pdf", preview: "/certificates/previews/certificate-futureskill.jpg" },
  { group: "learning", type: "AI SKILLS", title: "EY and Microsoft AI Skills Passport", original: "/certificates/originals/certificate-ey-and-microsoft.pdf", preview: "/certificates/previews/certificate-ey-and-microsoft.jpg" },
  { group: "learning", type: "AI · IBM SKILLSBUILD", title: "IBM SkillsBuild · 1M1B · AICTE", original: "/certificates/originals/completion-certificate-skillsbuild-1m1b-aicte-ibm.pdf", preview: "/certificates/previews/completion-certificate-skillsbuild-1m1b-aicte-ibm.jpg" },
  { group: "learning", type: "IBM SKILLS NETWORK · APPLIED AI", title: "IBM Skills Network · Applied AI", detail: "Prompt Engineering for Everyone", original: "/certificates/originals/ibmskillsnetwork-ai0117en-certificate-cognitive-class-applied-ai.pdf", preview: "/certificates/previews/ibmskillsnetwork-ai0117en-certificate-cognitive-class-applied-ai.jpg" },
  { group: "learning", type: "TCS iON · GENERATIVE AI", title: "AI for All · Certificate 52965", original: "/certificates/originals/rajshree-rajshree-52965.pdf", preview: "/certificates/previews/rajshree-rajshree-52965.jpg" },
  { group: "learning", type: "TCS iON · GENERATIVE AI", title: "AI for All · Certificate 53049", original: "/certificates/originals/rajshree-rajshree-53049.pdf", preview: "/certificates/previews/rajshree-rajshree-53049.jpg" },
  { group: "programs", type: "INTERNSHIP", title: "CodeAlpha Certificate", original: "/certificates/originals/certificate-codealpha-rajshree.pdf", preview: "/certificates/previews/certificate-codealpha-rajshree.jpg" },
  { group: "programs", type: "PROJECT COMPLETION", title: "FocusFlow · AB Talks 10-Day Capstone Sprint", original: "/certificates/originals/certificate-of-completion-focusflow.pdf", preview: "/certificates/previews/certificate-of-completion-focusflow.jpg" },
  { group: "programs", type: "TRAINING", title: "GUVI × HCL Python Certificate", original: "/certificates/originals/guvihcl-python-23-july-25.pdf", preview: "/certificates/previews/guvihcl-python-23-july-25.jpg" },
  { group: "participation", type: "PARTICIPATION", title: "Agentforce by Tech4Hack", original: "/certificates/originals/agentforce-by-tech4hack.pdf", preview: "/certificates/previews/agentforce-by-tech4hack.jpg" },
  { group: "participation", type: "HACKATHON · PARTICIPATION", title: "GUVI × HCL Mission Upskill India Techfest", original: "/certificates/originals/genai-guvihcl.jpeg", preview: "/certificates/originals/genai-guvihcl.jpeg" },
  { group: "participation", type: "PARTICIPATION", title: "GDG MTG 2.0", original: "/certificates/originals/mtg-2-0.png", preview: "/certificates/originals/mtg-2-0.png" },
  { group: "participation", type: "WORKSHOP · PARTICIPATION", title: "NxtWave Generative AI Workshop", original: "/certificates/originals/nxt-wave-participation.jpeg", preview: "/certificates/originals/nxt-wave-participation.jpeg" },
];

const certificateGroups: { key: CertificateGroupKey; title: string; items: CertificateItem[] }[] = [
  { key: "recognition", title: "Recognition & challenges", items: certificates.filter((item) => item.group === "recognition") },
  { key: "learning", title: "AI, cloud & learning", items: certificates.filter((item) => item.group === "learning") },
  { key: "programs", title: "Programs & training", items: certificates.filter((item) => item.group === "programs") },
  { key: "participation", title: "Participation & events", items: certificates.filter((item) => item.group === "participation") },
];


const reveal = {
  hidden: {
    opacity: 0,
    y: 82,
    filter: "blur(10px)",
    clipPath: "inset(0 0 18% 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
    },
  },
};

function ProjectVisual({ type, reduceMotion }: { type: string; reduceMotion: boolean }) {
  if (type === "sentinel") {
    return (
      <div className="project-visual sentinel-visual">
        <div className="visual-window">
          <div className="visual-window-top">
            <span className="visual-dots">
              <i />
              <i />
              <i />
            </span>
            <span>sentinel / overview</span>
          </div>

          <div className="sentinel-dashboard">
            <div className="visual-sidebar">
              <span className="visual-brand">S.</span>
              <span className="sidebar-active">⌂</span>
              <span>◫</span>
              <span>⌁</span>
              <span>⚙</span>
            </div>

            <div className="sentinel-main">
              <div className="visual-greeting">
                <div>
                  <small>WORKSPACE / OVERVIEW</small>
                  <h4>Transaction insights</h4>
                </div>
                <span className="visual-avatar">R</span>
              </div>

              <div className="sentinel-stats">
                <div>
                  <small>Transactions</small>
                  <strong>2,480</strong>
                  <span>Analysed records</span>
                </div>
                <div>
                  <small>Risk signals</small>
                  <strong>18</strong>
                  <span>Flagged for review</span>
                </div>
              </div>

              <div className="sentinel-chart">
                <div className="chart-heading">
                  <span>Activity overview</span>
                  <span>Recent activity</span>
                </div>

                <div className="chart-bars">
                  {[36, 55, 43, 76, 49, 87, 61, 72, 48, 94, 65, 80].map(
                    (height, index) => (
                      <motion.i
                        key={index}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.9,
                          delay: reduceMotion ? 0 : index * 0.07,
                          ease: "easeOut",
                        }}
                      />
                    )
                  )}
                </div>
              </div>

              <motion.div
                className="sentinel-alert"
                initial={reduceMotion ? false : { opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduceMotion ? 0 : 0.8, duration: reduceMotion ? 0 : 0.6 }}
              >
                <span className="alert-dot" />
                <span>Unusual activity detected</span>
                <strong>Review</strong>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "focusflow") {
    return (
      <div className="project-visual focusflow-visual">
        <div className="focus-window">
          <div className="focus-topbar">
            <span className="focus-logo">focusflow.</span>
            <span className="focus-profile">R</span>
          </div>

          <div className="focus-content">
            <div className="focus-welcome">
              <small>YOUR PERSONAL WORKSPACE</small>
              <h4>
                Make room for
                <br />
                <em>what matters.</em>
              </h4>
              <p>A calmer way to get things done.</p>
            </div>

            <div className="focus-task-panel">
              <div className="focus-task-heading">
                <strong>Today&apos;s focus</strong>
                <span>03 tasks</span>
              </div>

              {[
                ["Plan project structure", "Done"],
                ["Work on the interface", "In progress"],
                ["Review and refine", "Upcoming"],
              ].map(([task, status], index) => (
                <motion.div
                  className="focus-task"
                  key={task}
                  initial={reduceMotion ? false : { opacity: 0, x: 30, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion ? 0 : 0.25 + index * 0.16,
                  }}
                >
                  <i
                    className={`task-check ${index === 0 ? "checked" : ""}`}
                  />
                  <span>{task}</span>
                  <small>{status}</small>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="focus-sticky-note"
          animate={reduceMotion ? undefined : { rotate: [5, 3, 5], y: [0, -7, 0] }}
          transition={{
            duration: reduceMotion ? 0 : 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          one thing
          <br />
          at a time.
        </motion.div>
      </div>
    );
  }

  return (
    <div className="project-visual story-visual">
      <div className="story-paper">
        <span className="story-overline">A STORY BEGINS WITH AN IDEA</span>

        <h4>
          Where words
          <br />
          become <em>worlds.</em>
        </h4>

        <p>Imagine it. Write it. See it.</p>

        <div className="story-artwork">
          <motion.div
            className="story-sun"
            animate={reduceMotion ? undefined : { y: [0, -12, 0], scale: [1, 1.06, 1] }}
            transition={{
              duration: reduceMotion ? 0 : 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="story-mountain mountain-back"
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: reduceMotion ? 0 : 7, repeat: Infinity }}
          />

          <div className="story-mountain mountain-front" />
          <div className="story-ground" />
        </div>

        <span className="story-caption">
          A little imagination goes a long way.
        </span>
      </div>

      <span className="story-side-word">CREATE</span>
    </div>
  );
}

export default function Home() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [compactNav, setCompactNav] = useState(false);
  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 1199px)");
    const update = () => setCompactNav(breakpoint.matches);
    update();
    breakpoint.addEventListener("change", update);
    return () => breakpoint.removeEventListener("change", update);
  }, []);
  const { scrollY, scrollYProgress } = useScroll();
  const pageProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });
  const portraitY = useTransform(scrollY, [0, 850], shouldReduceMotion ? [0, 0] : [0, 115]);
  const portraitTiltX = useSpring(useMotionValue(0), { stiffness: 130, damping: 18, mass: 0.7 });
  const portraitTiltY = useSpring(useMotionValue(0), { stiffness: 130, damping: 18, mass: 0.7 });
  const portraitRotateX = useTransform(portraitTiltX, [-0.5, 0.5], [5, -5]);
  const portraitRotateY = useTransform(portraitTiltY, [-0.5, 0.5], [-7, 7]);
  const revealProps = shouldReduceMotion
    ? {}
    : {
        variants: reveal,
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.18 },
      };

  return (
    <main className="portfolio" style={!compactNav ? { overflow: "visible" } : undefined}>
      <motion.div className="film-progress" style={{ scaleX: pageProgress }} aria-hidden="true" />
      {/* NAVIGATION */}

      <header
        className="navigation"
        style={!compactNav ? {
          position: "fixed",
          top: "50%",
          left: 22,
          right: "auto",
          transform: "translateY(-50%)",
          width: 112,
          height: "auto",
          minHeight: 338,
          margin: 0,
          padding: "20px 10px",
          flexDirection: "column",
          justifyContent: "flex-start",
          gap: 16,
          borderRadius: 34,
        } : undefined}
      >
        <a href="#home" className="monogram" aria-label="Rajshree home">
          R<span>.</span>
        </a>

        <nav style={!compactNav ? {
          width: "100%",
          maxWidth: "none",
          margin: "auto 0",
          flex: "1 1 auto",
          flexDirection: "column",
          alignItems: "stretch",
          gap: 7,
          overflow: "visible",
        } : undefined}>
          <a href="#about" style={!compactNav ? { justifyContent: "center", textAlign: "center", whiteSpace: "normal", padding: "10px 5px", fontSize: 8, lineHeight: 1.5 } : undefined}>About</a>
          <a href="#work" style={!compactNav ? { justifyContent: "center", textAlign: "center", whiteSpace: "normal", padding: "10px 5px", fontSize: 8, lineHeight: 1.5 } : undefined}>Selected Work</a>
          <a href="#certificates" style={!compactNav ? { justifyContent: "center", textAlign: "center", whiteSpace: "normal", padding: "10px 5px", fontSize: 8, lineHeight: 1.5 } : undefined}>Certifications</a>
          <a href="#footer" style={!compactNav ? { justifyContent: "center", textAlign: "center", whiteSpace: "normal", padding: "10px 5px", fontSize: 8, lineHeight: 1.5 } : undefined}>Footer</a>
        </nav>

        <span className="nav-edition" style={!compactNav ? { display: "block", margin: 0, fontSize: 6, lineHeight: 1.6, textAlign: "center", whiteSpace: "normal" } : undefined}>AI · SOFTWARE · CREATIVE</span>
      </header>

      {/* HERO */}

      <section className="hero" id="home" onPointerMove={(event) => {
        if (shouldReduceMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        portraitTiltX.set((event.clientY - bounds.top) / bounds.height - 0.5);
        portraitTiltY.set((event.clientX - bounds.left) / bounds.width - 0.5);
      }} onPointerLeave={() => { portraitTiltX.set(0); portraitTiltY.set(0); }}>
        <motion.h1
          className="hero-masthead"
          aria-label="Rajshree"
          style={{
            left: 0,
            right: 0,
            width: "100%",
            maxWidth: "100%",
            top: "12%",
            fontSize: "clamp(38px, min(14vw, calc((100vw - 64px) / 5.2)), 150px)",
            lineHeight: 0.9,
            letterSpacing: "-0.075em",
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
          initial={shouldReduceMotion ? false : {
            opacity: 0,
            y: 54,
            scale: 0.94,
            filter: "blur(18px)",
            letterSpacing: "0.12em",
          }}
          animate={{
            opacity: 0.5,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            letterSpacing: "-0.075em",
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 2.1,
            delay: shouldReduceMotion ? 0 : 0.24,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          Rajshree
        </motion.h1>
        <motion.div className="hero-curtain hero-curtain-top" aria-hidden="true" initial={shouldReduceMotion ? { y: "-102%" } : { y: "0%" }} animate={{ y: "-102%" }} transition={{ duration: shouldReduceMotion ? 0 : 1.05, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.76, 0, 0.24, 1] }} />
        <motion.div className="hero-curtain hero-curtain-bottom" aria-hidden="true" initial={shouldReduceMotion ? { y: "102%" } : { y: "0%" }} animate={{ y: "102%" }} transition={{ duration: shouldReduceMotion ? 0 : 1.05, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.76, 0, 0.24, 1] }} />
        <motion.div className="hero-shutter-beam" aria-hidden="true" initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }} animate={shouldReduceMotion ? { scaleX: 0, opacity: 0 } : { scaleX: [0, 1, 0], opacity: [0, 0.9, 0] }} transition={{ duration: 1.15, delay: 0.18, times: [0, 0.42, 1], ease: [0.76, 0, 0.24, 1] }} />
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">
            <span />
            A little introduction
          </div>

          <h1 className="hero-title" aria-label="Rajshree">
            {"Rajshree".split("").map((letter, index) => (
              <motion.span aria-hidden="true" className="hero-title-letter" key={`${letter}-${index}`} initial={shouldReduceMotion ? false : { opacity: 0, y: 70, rotateX: -65, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }} transition={{ duration: shouldReduceMotion ? 0 : 0.78, delay: shouldReduceMotion ? 0 : 0.5 + index * 0.045, ease: [0.22, 1, 0.36, 1] }}>
                {letter}
              </motion.span>
            ))}
            <motion.span aria-hidden="true" className="rose-dot hero-title-dot" initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.4 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.92, ease: [0.22, 1, 0.36, 1] }}>.</motion.span>
          </h1>

          <p className="hero-subtitle">
            Curious mind. Creative soul.
            <span> Building meaningful things with technology.</span>
          </p>

          <p className="hero-description">
            Exploring the world of AI, development and ideas — one
            experiment, one project and one chapter at a time.
          </p>

          <div className="hero-actions">
            <a href="#about" className="primary-link">
              Enter my world <span>↗</span>
            </a>
            <span className="handwritten">Still learning, still building.</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 110, y: 18, rotate: 5, filter: "blur(8px)" }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" }}
          transition={{ duration: shouldReduceMotion ? 0 : 1.6, delay: shouldReduceMotion ? 0 : 0.28, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div className="photo-backdrop" aria-hidden="true" animate={shouldReduceMotion ? undefined : { rotate: [7, 5.5, 7], y: [0, -9, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />

          <motion.div className="photo-frame" style={{ y: portraitY, rotateX: shouldReduceMotion ? 0 : portraitRotateX, rotateY: shouldReduceMotion ? 0 : portraitRotateY }} initial={shouldReduceMotion ? false : { opacity: 0, clipPath: "inset(28% 22% 28% 22%)", scale: 0.78, rotateY: -18 }} animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", rotateY: 0, scale: 1 }} transition={{ duration: shouldReduceMotion ? 0 : 1.55, delay: shouldReduceMotion ? 0 : 0.5, ease: [0.76, 0, 0.24, 1] }} whileHover={shouldReduceMotion ? undefined : { scale: 1.025, y: -6 }}>
            <Image
              src="/rajshree-current.webp"
              alt="Rajshree, shown as a transparent portrait sticker"
              width={512}
              height={512}
              priority
              className="portrait"
            />

          </motion.div>
        </motion.div>

        <motion.aside className="hero-side-note" {...revealProps}>
          <div className="hero-note-item">
            <span>STUDYING</span>
            <strong>Computer Science &amp; Engineering</strong>
            <p>ABES Engineering College</p>
          </div>
          <div className="hero-note-item">
            <span>BASED IN</span>
            <strong>Patna, Bihar</strong>
          </div>
        </motion.aside>
      </section>

      {/* PROJECT SHOWCASE */}

      <section className="projects-section" id="work" >
        <motion.div className="projects-intro" {...revealProps}>
          <div>
            <div className="eyebrow">
              <span />
              A collection of things I&apos;ve built
            </div>

            <h2>
              Ideas into
              <br />
              <em>something real.</em>
            </h2>
          </div>

          <p className="projects-intro-note handwritten">
            <span>Each project has a story of its own.</span>
            <span className="project-scroll-cue">SELECTED WORK <b>01 — 03</b><i aria-hidden="true">↘</i></span>
          </p>
        </motion.div>

        <motion.div className="projects-showcase">
          {projects.map((project, index) => (
            <motion.article
              className={`project-showcase project-showcase-${index + 1}`}
              key={project.title}
              initial={shouldReduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -95 : 95, rotateY: index % 2 === 0 ? -12 : 12, scale: 0.92, filter: "blur(12px)", clipPath: "inset(8% 5% 8% 5% round 3px)" }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1, filter: "blur(0px)", clipPath: "inset(0% 0% 0% 0% round 3px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.05,
                delay: shouldReduceMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className="project-showcase-visual"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.div
                  style={{ width: "100%" }}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: 1.035,
                          rotate: index % 2 === 0 ? -1 : 1,
                        }
                  }
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <ProjectVisual type={project.visual} reduceMotion={shouldReduceMotion} />
                </motion.div>
              </motion.div>

              <motion.div
                className="project-showcase-details"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <motion.span className="project-category" variants={reveal}>
                  {project.category}
                </motion.span>

                <motion.h3 variants={reveal}>{project.title}</motion.h3>

                <motion.h4 variants={reveal}>{project.subtitle}</motion.h4>

                <motion.p variants={reveal}>{project.description}</motion.p>

                <motion.div
                  className="project-technologies"
                  variants={stagger}
                >
                  {project.technologies.map((technology) => (
                    <motion.span
                      key={technology}
                      variants={reveal}
                      whileHover={
                        shouldReduceMotion ? {} : { y: -4, scale: 1.04 }
                      }
                    >
                      {technology}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </section>


      {/* ABOUT */}

      <section className="about-section" id="about">
        <motion.div className="about-heading" {...revealProps}>
          <div className="eyebrow">
            <span />
            A little about me
          </div>

          <h2>
            A little
            <br />
            about <em>me.</em>
          </h2>

          <p className="about-handwritten handwritten">
            More than just a developer...
          </p>

          <blockquote>
            &quot;I love the process of turning curiosity into something
            real.&quot;
          </blockquote>

          <div className="about-signature">
            <span className="signature-mark">✳</span>
            <div>
              <span>ALWAYS EXPLORING</span>
              <p>Learning something new every day</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.p variants={reveal}>
            Hello! I&apos;m Rajshree, a Computer Science and Engineering
            student at ABES Engineering College. My journey has been
            shaped by curiosity, new experiences and a constant desire
            to learn.
          </motion.p>

          <motion.p variants={reveal}>
            I&apos;m particularly interested in Artificial Intelligence,
            Machine Learning and software development. I enjoy exploring
            new ideas, building projects and understanding how technology
            can solve real-world problems.
          </motion.p>

          <motion.p variants={reveal}>
            Beyond coding, I enjoy being part of communities,
            collaborating with people, taking up responsibilities and
            exploring the creative side of life.
          </motion.p>

          <motion.div className="journey-notes" variants={stagger}>
            <motion.article className="journey-note patna-note" variants={reveal}>
              <span className="note-label">WHERE IT BEGAN</span>
              <h3>Patna, Bihar</h3>
              <p>
                The roots of my journey and the beginning of many stories.
              </p>
              <span className="note-sign handwritten">My starting point</span>
            </motion.article>

            <motion.article className="journey-note college-note" id="education" variants={reveal}>
              <span className="note-label">EDUCATION</span>
              <h3>ABES Engineering College</h3>
              <p>Computer Science and Engineering</p>
              <span className="note-sign handwritten">Current studies</span>
            </motion.article>
          </motion.div>
        </motion.div>
      </section>

      <div className="editorial-middle">
      {/* SKILLS */}

      <section className="skills-section" id="skills">
        <motion.div className="skills-intro" {...revealProps}>
          <div>
            <div className="eyebrow">
              <span />
              The tools behind the ideas
            </div>
            <h2>
              Things I work
              <br />
              <em>with.</em>
            </h2>
          </div>
          <p>
            A growing toolkit shaped by curiosity, practice and the projects
            I build. I enjoy learning by experimenting and putting ideas to work.
          </p>
        </motion.div>

        <motion.div
          className="skills-list"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {skillGroups.map((group) => (
            <motion.article className="skill-row" key={group.title} variants={reveal}>
              <div className="skill-row-heading">
                <span className="skill-category">{group.title}</span>
                <span className="skill-description">{group.description}</span>
              </div>
              <div className="skill-items">
                {group.skills.map((skill, index) => (
                  <motion.span
                    className="skill-item"
                    key={skill}
                    whileHover={shouldReduceMotion ? {} : { y: -5, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* EXPERIENCE */}

      <section className="experience-section" id="journey">
        <motion.div className="experience-heading" {...revealProps}>
          <div className="eyebrow">
            <span />
            Beyond the projects
          </div>

          <h2>
            Where I have
            <br />
            <em>grown along the way.</em>
          </h2>

          <p className="experience-intro handwritten">
            The people, teams and opportunities that have shaped my learning.
          </p>
        </motion.div>

        <motion.div
          className="experience-list"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {experiences.map((experience, index) => (
            <motion.article
              className="experience-entry"
              key={experience.title}
              variants={reveal}
              whileHover={shouldReduceMotion ? {} : { x: 8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="experience-entry-kind">
                <span className="experience-entry-mark" />
                <span>{experience.type}</span>
              </div>

              <div className="experience-entry-content">
                <div className="experience-entry-title-row">
                  <h3>{experience.title}</h3>
                  <span className="experience-entry-arrow">↗</span>
                </div>
                <h4>{experience.role}</h4>
                <p>{experience.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
      </div>

      {/* CERTIFICATES */}

      <section className="certificates-section" id="certificates">
        <motion.div className="certificates-intro" {...revealProps}>
          <div>
            <div className="eyebrow">
              <span />
              Certificates & recognitions
            </div>
            <h2>
              Credentials
              <br />
              <em>and milestones.</em>
            </h2>
          </div>
          <p>
            Original certificates, training records, and recognitions. Select a scan to open its full source file.
          </p>
        </motion.div>

        <div className="certificate-groups">
          {certificateGroups.map((group, groupIndex) => (
            <section className="certificate-group" key={group.key}>
              <motion.div className="certificate-group-heading" {...revealProps}>
                <span className="certificate-group-index">0{groupIndex + 1}</span>
                <h3>{group.title}</h3>
                <span className="certificate-group-count">{String(group.items.length).padStart(2, "0")} RECORDS</span>
              </motion.div>
              <motion.div
                className="certificates-grid"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
              >
                {group.items.map((item) => (
                  <motion.article
                    className="certificate-card"
                    key={item.title}
                    variants={reveal}
                    whileHover={shouldReduceMotion ? {} : { y: -7, scale: 1.012 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      className="certificate-preview-link"
                      href={item.original}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open original ${item.title}`}
                    >
                      <div className="certificate-paper">
                        <Image
                          src={item.preview}
                          alt={`${item.title} original certificate preview`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                        />
                        <span className="certificate-view-cue">OPEN ORIGINAL <span>↗</span></span>
                      </div>
                    </a>
                    <div className="certificate-copy">
                      <span className="certificate-kicker">{item.type}</span>
                      <h4>{item.title}</h4>
                      {item.alternateOriginal && (
                        <a className="certificate-alternate" href={item.alternateOriginal} target="_blank" rel="noreferrer">
                          Also available as JPEG ↗
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </section>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <motion.section
        className="next-chapter"
        id="contact"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1 }}
      >
        <div className="next-chapter-content">
          <div className="eyebrow">
            <span />
            Have something in mind?
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>
              Let&apos;s create
              <br />
              <em>something meaningful.</em>
            </h2>

            <p>
              Have an idea, an opportunity or simply want to say hello?
              I&apos;d love to hear from you.
            </p>

          </motion.div>
        </div>
        <motion.aside className="contact-aside" {...revealProps}>
          <div className="eyebrow"><span />LET&apos;S CONNECT</div>
          <a className="contact-email" href="mailto:rajshree2107004@gmail.com">
            rajshree2107004@gmail.com <span>↗</span>
          </a>
          <p>Computer Science &amp; Engineering<br />ABES Engineering College</p>
          <p>Patna, Bihar</p>
          <Image
            src="/rajshree-current.webp"
            alt="Rajshree"
            width={150}
            height={190}
            className="contact-sticker"
          />
        </motion.aside>
      </motion.section>
      <footer className="site-footer" id="footer">
        <span>RAJSHREE SINHA</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>    </main>
  );
}
