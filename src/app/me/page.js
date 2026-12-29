import React from "react";
import {
  Camera,
  Compass,
  Heart,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Music2,
} from "lucide-react";
import styles from "./about.module.css";
import JourneyTimeline from "./JourneyTimeline";

// These milestones describe documented past activity and the present role only.
// The two CFO CRAFT periods are distinct; SDE 1 is a development goal,
// not a claimed official designation.
const journey = [
  {
    date: "2021",
    title: "10th Board Completion",
    description: "Completed 10th from R.J.K High School, Begusarai, Bihar.",
    phase: "Education",
  },
  {
    date: "2023",
    title: "Early Tech Exploration",
    description:
      "Started exploring HTML, CSS, JavaScript, and real-world tech problems with creativity and curiosity.",
    phase: "Exploration",
  },
  {
    date: "2025",
    title: "12th Board Completion",
    description:
      "Completed 12th (Commerce) from N.N.S Sigha High School, Mansurchak, Begusarai, while developing a growing interest in web development.",
    phase: "Education",
  },
  {
    date: "Jun – Dec 2025",
    title: "Software Engineering Internship",
    description:
      "Completed an internship at CFO CRAFT, gaining hands-on experience with real-world digital projects and business workflows.",
    phase: "Experience",
  },
  {
    date: "Sep 2025",
    title: "Full-Stack Web Development Course",
    description:
      "Completed a full-stack web development course focusing on the MERN stack and modern web applications.",
    phase: "Learning",
  },
  {
    date: "Jun 2026 – Present",
    title: "Software Development Engineer · CFO CRAFT",
    description:
      "Working as a Software Development Engineer, contributing to real-world software projects while strengthening full-stack engineering, system design, testing, and problem-solving skills.",
    phase: "Present",
    current: true,
  },
];

const principles = [
  {
    index: "01",
    title: "Problem First",
    description:
      "Understand the real problem, identify constraints, and choose practical solutions instead of adding complexity without purpose.",
    accent: "cyan",
  },
  {
    index: "02",
    title: "Engineering Discipline",
    description:
      "Focus on maintainable architecture, testing, debugging, reliability, and thoughtful implementation throughout development.",
    accent: "violet",
  },
  {
    index: "03",
    title: "Continuous Learning",
    description:
      "Explore new technologies, AI-assisted workflows, and engineering practices while improving through experimentation and feedback.",
    accent: "mint",
  },
];

const directions = [
  {
    index: "01",
    title: "Software Engineering Career",
    description:
      "Continue growing in my software engineering career through real-world projects and ongoing learning.",
  },
  {
    index: "02",
    title: "AI & Automation",
    description:
      "Deepen my understanding of AI engineering and automation through practical projects and experimentation.",
  },
  {
    index: "03",
    title: "Technical Growth",
    description:
      "Build stronger system design, architecture and problem-solving skills to take on greater engineering responsibilities.",
  },
];

const personalThemes = [
  {
    title: "Exploring Life & People",
    description:
      "I enjoy meeting people, understanding different perspectives, exploring new places, and embracing experiences beyond familiar routines.",
    Icon: Compass,
    accent: "cyan",
  },
  {
    title: "Reflection & Conversations",
    description:
      "I value deep conversations and quiet moments with myself, reflecting on my choices, mistakes, lessons, and what truly matters.",
    Icon: MessageCircle,
    accent: "violet",
  },
  {
    title: "Moments Beyond Photographs",
    description:
      "I enjoy photography, but some memories are felt more deeply than any picture can capture. Those moments stay with me.",
    Icon: Camera,
    accent: "mint",
  },
  {
    title: "Kindness & Connections",
    description:
      "I like helping others without judging their circumstances. I believe kindness is most meaningful when it comes naturally, without expecting anything in return.",
    Icon: HeartHandshake,
    accent: "warm",
  },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <header className={styles.sectionHeading}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 id={id} className={styles.metallicHeading}>{title}</h2>
      {description && <p className={styles.sectionSubtitle}>{description}</p>}
    </header>
  );
}

export const metadata = {
  title: "About Me | Karan Kumar",
  description:
    "Learn about Karan Kumar's journey in software engineering, values, professional development, and interests beyond code.",
};

export default function About() {
  return (
    <main className={styles.aboutPage}>
      {/* Section 1: approved introduction and original teal / geometric identity. */}
      <section id="me" className={`${styles.section} ${styles.hero}`} aria-labelledby="about-title">
        <div className={styles.heroGeometry} aria-hidden="true">
          <span className={styles.geometryOne} />
          <span className={styles.geometryTwo} />
          <span className={styles.geometryThree} />
        </div>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>THE PERSON BEHIND THE CODE</p>
          <h1 id="about-title" className={`${styles.metallicHeading} ${styles.heroTitle}`}>
            ABOUT ME
          </h1>
          <div className={styles.introCopy}>
            <p className={styles.introLead}>
              I&apos;m <strong>Karan Kumar</strong>, a software engineer and full-stack developer
              focused on building reliable, scalable, and thoughtfully designed digital products.
            </p>
            <p>
              I combine frontend and backend engineering, practical AI-assisted development,
              and product thinking to solve real-world problems and create meaningful user experiences.
            </p>
          </div>
          <div className={styles.heroFooter} aria-hidden="true">
            <span className={styles.heroFooterLine} />
            <span>THE JOURNEY CONTINUES</span>
            <span className={styles.heroFooterLine} />
          </div>
        </div>
      </section>

      {/* Section 2: verified past and present; no future projections. */}
      <section id="my-journey" className={styles.section} aria-labelledby="journey-title">
        <div className={styles.sectionInner}>
          <SectionHeading
            eyebrow="PAST & PRESENT"
            title="MY JOURNEY"
            id="journey-title"
            description="A path shaped by curiosity, learning, and real-world experience."
          />
          <JourneyTimeline milestones={journey} />
        </div>
      </section>

      {/* Section 3: three approved principles in equal-height glass cards. */}
      <section id="mission" className={`${styles.section} ${styles.softSection}`} aria-labelledby="vision-title">
        <div className={styles.sectionInner}>
          <SectionHeading
            eyebrow="HOW I APPROACH MY WORK"
            title="VISION & PHILOSOPHY"
            id="vision-title"
            description="The principles I return to when building and learning."
          />
          <div className={styles.principlesGrid}>
            {principles.map((principle) => (
              <article className={`${styles.principleCard} ${styles[principle.accent]}`} key={principle.title}>
                <span className={styles.cardIndex}>{principle.index}</span>
                <div className={styles.principleRule} aria-hidden="true" />
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: independent directions, not an invented chronological prediction. */}
      <section id="whats-next" className={styles.section} aria-labelledby="next-title">
        <div className={styles.sectionInner}>
          <SectionHeading
            eyebrow="THE DIRECTION AHEAD"
            title="WHAT'S NEXT?"
            id="next-title"
            description="The direction I'm working toward, one step at a time."
          />
          <div className={styles.directionList}>
            {directions.map((direction) => (
              <article className={styles.directionRow} key={direction.index}>
                <span className={styles.directionIndex} aria-hidden="true">{direction.index}</span>
                <h3>{direction.title}</h3>
                <p>{direction.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: personal interests, without unverified achievements. */}
      <section id="personal" className={`${styles.section} ${styles.softSection} ${styles.personalSection}`} aria-labelledby="beyond-title">
        <div className={styles.sectionInner}>
          <SectionHeading
            eyebrow="A LIFE BEYOND CODE"
            title="BEYOND ENGINEERING"
            id="beyond-title"
            description="Beyond the systems I build, I value the people I meet, the experiences I live, and the moments that shape who I am."
          />
          <div className={styles.familyStatement}>
            <Heart aria-hidden="true" size={24} strokeWidth={1.7} />
            <div>
              <h3>What Matters Most</h3>
              <p>
                For me, living meaningfully begins with being present for my family,
                valuing genuine connections, and appreciating life beyond achievements.
              </p>
            </div>
          </div>
          <div className={styles.personalGrid}>
            {personalThemes.map(({ title, description, Icon, accent }) => (
              <article className={`${styles.personalCard} ${styles[accent]}`} key={title}>
                <span className={styles.personalIcon}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <article className={styles.musicPanel}>
            <div className={styles.musicIcons} aria-hidden="true">
              <Music2 size={30} strokeWidth={1.5} />
              <Leaf size={24} strokeWidth={1.5} />
            </div>
            <div>
              <h3>Music, Nature & Everyday Experiences</h3>
              <p>
                Music accompanies every mood — from happiness to reflection. I also enjoy
                spending time in nature, exploring unfamiliar places, and discovering experiences
                that make everyday life memorable.
              </p>
            </div>
          </article>
        </div>
      </section>
      {/* Section 6 Contact is already rendered globally by src/app/layout.js. */}
    </main>
  );
}
