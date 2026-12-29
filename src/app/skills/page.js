"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Braces, Bug, CheckCircle2,
  ChevronRight, Code2, Database, GitBranch, Layers3, Lightbulb,
  MonitorSmartphone, RefreshCw, Route, Search, Server, ShieldCheck,
  Target, TestTube2, Workflow, Zap,
} from "lucide-react";
import styles from "./skills.module.css";

const engineering = [
  { icon: Code2, title: "Programming Fundamentals", description: "JavaScript, TypeScript, Python practice, asynchronous code, and the programming concepts behind maintainable applications." },
  { icon: BrainCircuit, title: "Problem Solving & DSA", description: "Break down problems, explore algorithmic approaches, reason about complexity, and practice data structures." },
  { icon: Layers3, title: "Clean Code & Architecture", description: "Modularity, separation of concerns, SOLID principles, dependency injection, and purposeful refactoring." },
  { icon: TestTube2, title: "Testing & Quality", description: "Unit, integration, and regression tests; assertions, edge cases, and behavioral verification." },
  { icon: Bug, title: "Debugging & Reliability", description: "Reproduce issues, inspect logs and state changes, handle failures, and protect against regressions." },
  { icon: GitBranch, title: "Engineering Workflow", description: "Git-based development, code review, documentation, CI workflows, and careful release verification." },
];

const stackLayers = [
  { icon: MonitorSmartphone, name: "Frontend", subtitle: "What people interact with", items: ["HTML & CSS", "JavaScript / TypeScript", "React & Next.js", "Responsive UI and forms"] },
  { icon: Route, name: "APIs & Integration", subtitle: "How systems communicate", items: ["REST APIs", "Input validation", "Google Calendar API", "Transactional email"] },
  { icon: Server, name: "Backend", subtitle: "Where workflows execute", items: ["Node.js & Express", "Services and controllers", "Authentication & authorization", "Error and state handling"] },
  { icon: Database, name: "Data", subtitle: "How information persists", items: ["MongoDB & Mongoose", "PostgreSQL", "Data modeling", "Queries and consistency"] },
];

const aiSteps = [
  ["Understand", "Read requirements and source context"], ["Explore", "Evaluate approaches and trade-offs"],
  ["Implement", "Propose and refine scoped changes"], ["Review", "Inspect code and assumptions"],
  ["Validate", "Run checks and examine evidence"], ["Deliver", "Accept only verified outcomes"],
];
const aiSkills = [
  ["Code understanding", "Navigate an existing codebase and identify relevant dependencies."],
  ["Assisted implementation", "Turn scoped requirements into changes that can be reviewed."],
  ["Decision support", "Compare options, risks, and maintainability trade-offs."],
  ["Debugging support", "Investigate error messages, logs, and likely failure paths."],
  ["Testing support", "Explore edge cases and create test scenarios for verification."],
  ["Context & verification", "Check AI suggestions against actual source, tests, and expected behavior."],
];
const automationSkills = [
  ["Workflow Modeling", "Define triggers, conditions, decisions, and expected outcomes."],
  ["External Integrations", "Connect APIs, calendars, email systems, and application services."],
  ["Event-Based Execution", "Respond to form submissions, approvals, and state transitions."],
  ["Failure Handling", "Validate requests, prevent duplicates, and manage uncertain outcomes."],
  ["Secure Processing", "Respect permissions and protect access to sensitive resources."],
  ["Operational Evidence", "Preserve useful notifications, histories, and audit trails."],
];
const automationExamples = [
  { name: "CFO CRAFT / Consultation booking", text: "Check Google Calendar availability, create a booking, and send invitations, with safeguards against duplicates and uncertain provider errors." },
  { name: "CFO CRAFT / Careers & events", text: "Process submissions, notify the right people, and provide authorized CV access with signed links." },
  { name: "Handoff Intelligence / Work transitions", text: "Connect assignment and handoff actions to controlled state changes, role-targeted notifications, and traceable history." },
];
const productSteps = [
  ["Discover", "Understand users and their problems"], ["Plan", "Define scope and architecture"],
  ["Build", "Implement connected features"], ["Validate", "Test behavior and reliability"],
  ["Deliver", "Release and verify"], ["Improve", "Refine from issues and feedback"],
];
const productSkills = [
  ["Requirements & Scope", "Clarify functionality, users, boundaries, and success conditions."],
  ["Product Architecture", "Connect interfaces, APIs, data, and external services."],
  ["End-to-End Implementation", "Build usable flows from UI interaction to persistence."],
  ["User Experience", "Design navigation, forms, feedback, and approval journeys."],
  ["Testing & Delivery", "Validate features and verify the released experience."],
  ["Iteration", "Improve a real product without unnecessary rewrites."],
];
const products = [
  { title: "Handoff Intelligence", text: "A role-aware engineering platform connecting work, incidents, handoff acceptance, notifications, and traceable accountability." },
  { title: "CFO CRAFT", text: "A business website that connects consultation booking, careers, events, client access, and financial tools." },
  { title: "Karan Portfolio", text: "An evolving presentation of engineering work, designed through source-led improvements, responsive interfaces, and meaningful case studies." },
];
const promptSteps = [
  { label: "Goal", question: "What needs to be achieved?", detail: "State the exact problem, the desired outcome, and how success will be judged.", example: "Implement a verified booking flow rather than simply ‘add a booking button’." },
  { label: "Context", question: "What information matters?", detail: "Supply relevant files, existing behavior, system decisions, and constraints from the real project.", example: "Identify the booking service, Calendar integration, and existing regression tests." },
  { label: "Constraints", question: "What must be protected?", detail: "Specify security, scope, existing functionality, and what the proposed changes must not touch.", example: "Preserve confirmed reservations when an external API result is uncertain." },
  { label: "Output", question: "What deliverable is needed?", detail: "Define the expected artifact, structure, files, and level of completion.", example: "A focused source update with corresponding tests and clear change notes." },
  { label: "Validation", question: "How is correctness checked?", detail: "Compare the output with acceptance criteria and verify with real checks and review.", example: "Run duplicate-booking and failure-path tests before accepting the change." },
];
const promptSkills = [
  ["Structured prompt design", "Objectives, scope, output requirements, and acceptance criteria."],
  ["Context engineering", "Relevant files, specifications, decisions, and source evidence."],
  ["Task decomposition", "Smaller, independently verifiable steps."],
  ["Constraint management", "Preserve functionality, boundaries, and security expectations."],
  ["Iterative refinement", "Review feedback, correct assumptions, and improve the instructions."],
  ["Output verification", "Compare generated work with requirements and real checks."],
  ["Technical & creative creation", "Specifications, documentation, UI concepts, and clear communication."],
];
const productQuestions = [
  { key: "WHO?", title: "Who experiences the problem?", description: "Understand users, responsibilities, and contexts." },
  { key: "WHY?", title: "Why does it matter?", description: "Identify the friction and meaningful outcome." },
  { key: "WHAT?", title: "What should be built?", description: "Choose a useful scope without unnecessary features." },
  { key: "HOW?", title: "How should it work?", description: "Balance usability, constraints, and engineering cost." },
];
const thinkingSkills = [
  ["Problem discovery", "Understand needs before proposing features."],
  ["User-centered thinking", "Consider distinct roles and real user journeys."],
  ["Prioritization & scope", "Select valuable work and avoid unnecessary complexity."],
  ["Trade-off evaluation", "Balance usability, risk, effort, and maintainability."],
  ["Workflow & UX decisions", "Make interactions, feedback, and approvals purposeful."],
  ["Feedback & iteration", "Use testing and observations to refine decisions."],
];
const decisions = [
  { label: "Handoff Intelligence", problem: "Different organization roles need clear authority and work ownership.", decision: "Use role-specific workspaces and scoped authorization.", reasoning: "People see the actions relevant to their responsibility, while handoff and ownership changes remain accountable." },
  { label: "CFO CRAFT", problem: "Visitors need to book a consultation without manual calendar coordination.", decision: "Connect available time slots to the owner’s Calendar workflow.", reasoning: "The public booking experience follows actual availability and communicates the appointment to participants." },
  { label: "Karan Portfolio", problem: "A technology list alone does not communicate engineering experience.", decision: "Show source-grounded project stories and readable evidence.", reasoning: "Project context and implementation details help visitors understand capabilities beyond labels." },
];
const problemSkills = [
  ["Analytical thinking", "Divide complex situations into smaller verifiable questions."],
  ["DSA & algorithms", "Practice data structures, patterns, and complexity reasoning."],
  ["Root-cause analysis", "Distinguish observable symptoms from underlying causes."],
  ["Systematic debugging", "Use logs, reproductions, and state transitions as evidence."],
  ["Solution evaluation", "Consider correctness, simplicity, reliability, and maintainability."],
  ["Verification & learning", "Test edge cases and use failures to guide future improvements."],
];
const problemCases = [
  { label: "CFO CRAFT / Booking reliability", problem: "Avoid duplicate bookings and availability inconsistencies.", investigate: "Examine calendar busy intervals, pending reservations, idempotency, and provider error behavior.", solution: "Use availability checks, duplicate protection, and safe handling of uncertain calendar responses.", verify: "Test busy slots, duplicates, cancellations, and failure paths." },
  { label: "Handoff Intelligence / Ownership consistency", problem: "Protect ownership and timeline history when handoffs and updates overlap.", investigate: "Inspect authorization, revision guards, handoff acceptance, and timeline-writing order.", solution: "Enforce scoped ownership rules, explicit acceptance, and serialized transitions.", verify: "Use targeted tests and role-based workflow checks." },
  { label: "Portfolio / Responsive layout", problem: "Excessive section gaps and a hero cue that could be pushed below the viewport.", investigate: "Compare section padding, viewport height, breakpoints, and real screenshots.", solution: "Adjust content-driven spacing and hero proportions without redesigning accepted pages.", verify: "Review desktop, tablet, and mobile presentation." },
];
const toolbox = [
  { icon: Code2, name: "Languages & Web", skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"], practice: ["Python · learning/practice"] },
  { icon: MonitorSmartphone, name: "Frontend & Interaction", skills: ["React", "Next.js", "Responsive CSS", "Three.js / React Three Fiber", "GSAP"], practice: ["Interface animation and accessibility practice"] },
  { icon: Server, name: "Backend & APIs", skills: ["Node.js", "Express", "REST APIs", "Authentication & permissions", "Zod validation"], practice: [] },
  { icon: Database, name: "Databases", skills: ["MongoDB", "Mongoose", "PostgreSQL", "SQL"], practice: [] },
  { icon: GitBranch, name: "Engineering & Delivery", skills: ["Git", "GitHub", "Automated testing", "GitHub CI", "Vercel", "Hostinger"], practice: ["Docker smoke configuration · project evidence", "CI/CD concepts · ongoing learning", "Render · deployment experience"] },
  { icon: BrainCircuit, name: "AI & Integrations", skills: ["AI-assisted engineering", "Prompt & context design", "Google Calendar OAuth/API", "Resend email API"], practice: ["AI-provider-dependent features · not guaranteed live"] },
];
const evidence = [
  { name: "Handoff Intelligence / Software", detail: "Role-aware architecture, access control, work and incident lifecycles, structured handoffs, testing, and audit evidence.", href: "/projects#handoff-software" },
  { name: "Handoff Intelligence / Landing", detail: "Next.js, interactive 3D experience, responsive visual storytelling, and motion engineering.", href: "/projects#handoff-landing" },
  { name: "CFO CRAFT", detail: "Node.js workflows, PostgreSQL, Google Calendar booking, transactional emails, events, and secure careers flows.", href: "/projects#cfo-craft" },
  { name: "Karan Portfolio", detail: "Responsive UI, source-grounded technical narratives, component design, and iterative improvements.", href: "/projects#karan-portfolio" },
];

function SectionHead({ index, eyebrow, title, subtitle }) {
  return (
    <header className={styles.sectionHead}>
      <p className={styles.eyebrow}>{index} / {eyebrow}</p>
      <h2 className={styles.metallic}>{title}</h2>
      <p className={styles.sectionSubtitle}>{subtitle}</p>
    </header>
  );
}
function SkillsList({ items }) {
  return <div className={styles.skillRows}>
    {items.map(([name, text], i) => <div className={styles.skillRow} key={name}>
      <span className={styles.rowNumber}>{String(i + 1).padStart(2, "0")}</span>
      <div><h3>{name}</h3><p>{text}</p></div>
    </div>)}
  </div>;
}
function EvidenceBlock({ label, children }) {
  return <aside className={styles.evidenceBlock}>
    <p className={styles.evidenceLabel}><CheckCircle2 size={17} aria-hidden="true" /> {label}</p>
    <div className={styles.evidenceBody}>{children}</div>
  </aside>;
}
function ProgressTrack({ children, className = "", label }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewHeight = window.innerHeight || 1;
      const start = viewHeight * 0.85;
      const end = viewHeight * 0.2;
      const range = rect.height + start - end;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, range)));
      node.style.setProperty("--flow-progress", String(progress));
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  return <div ref={ref} className={`${styles.progressTrack} ${className}`} aria-label={label}>{children}</div>;
}
function SelectableExplorer({ options, selected, onSelect, label, id }) {
  return <div className={styles.selector} role="group" aria-label={label}>
    {options.map((option, i) => <button key={option} type="button" className={`${styles.selectButton} ${selected === i ? styles.selectButtonActive : ""}`} onClick={() => onSelect(i)} aria-pressed={selected === i} aria-controls={id}>
      <span>{String(i + 1).padStart(2, "0")}</span>{option}<ChevronRight size={16} aria-hidden="true" />
    </button>)}
  </div>;
}
function DetailItem({ label, children }) {
  return <div className={styles.detailItem}><span>{label}</span><p>{children}</p></div>;
}

export default function SkillsPage() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [decisionIndex, setDecisionIndex] = useState(0);
  const [problemIndex, setProblemIndex] = useState(0);
  const prompt = promptSteps[promptIndex];
  const decision = decisions[decisionIndex];
  const problem = problemCases[problemIndex];

  return <main className={styles.skillsPage}>
    <section className={`${styles.hero} ${styles.section}`} aria-labelledby="skills-title">
      <div className={styles.heroGeometry} aria-hidden="true"><span /><span /><span /></div>
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>ENGINEERING CAPABILITIES / TECHNICAL EXPERTISE</p>
        <h1 id="skills-title" className={`${styles.metallic} ${styles.heroTitle}`}>TECHNICAL SKILLS</h1>
        <p className={styles.heroSubtitle}>Technologies I work with. Engineering practices I apply. Skills strengthened through real projects and continuous learning.</p>
        <nav className={styles.heroTags} aria-label="Skills page sections">
          <a href="#software-engineering">SOFTWARE</a><a href="#full-stack">FULL-STACK</a><a href="#ai-native">AI & AUTOMATION</a><a href="#technical-toolbox">ENGINEERING TOOLS</a>
        </nav>
      </div>
      <a className={styles.heroCue} href="#software-engineering">EXPLORE MY CAPABILITIES <ArrowDown size={15} aria-hidden="true" /></a>
    </section>

    <section id="software-engineering" className={`${styles.section} ${styles.software}`}>
      <div className={styles.container}>
        <SectionHead index="02" eyebrow="SOFTWARE ENGINEERING" title="Engineering beyond writing code." subtitle="Building reliable and maintainable software through programming fundamentals, structured problem-solving, clean architecture, testing, debugging, and continuous improvement." />
        <div className={styles.engineeringGrid}>{engineering.map(({ icon: Icon, title, description }, i) => <article key={title} className={styles.engineeringCard}>
          <div className={styles.cardTop}><Icon size={26} strokeWidth={1.7} aria-hidden="true" /><span>{String(i + 1).padStart(2, "0")}</span></div>
          <h3>{title}</h3><p>{description}</p>
        </article>)}</div>
        <EvidenceBlock label="SOFTWARE ENGINEERING IN PRACTICE">
          <p><strong>Handoff Intelligence:</strong> Scoped authorization, ownership workflows, incident lifecycle, auditability, and automated tests.</p>
          <p><strong>CFO CRAFT:</strong> Booking reliability, input validation, API integrations, backend workflows, and targeted testing.</p>
        </EvidenceBlock>
      </div>
    </section>

    <section id="full-stack" className={`${styles.section} ${styles.fullStack}`}>
      <div className={styles.container}>
        <SectionHead index="03" eyebrow="FULL-STACK DEVELOPMENT" title="From interface to infrastructure." subtitle="Building connected web experiences across frontend interfaces, backend services, databases, authentication, and third-party integrations — from user interaction to reliable data handling." />
        <ProgressTrack className={styles.stackDiagram} label="Connected full-stack architecture layers">
          <div className={styles.stackConnector} aria-hidden="true" />
          {stackLayers.map(({ icon: Icon, name, subtitle, items }, i) => <article className={styles.stackNode} key={name}>
            <div className={styles.stackNodeHead}><div className={styles.stackIcon}><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></div><span>0{i + 1} / LAYER</span></div>
            <h3>{name}</h3><p>{subtitle}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>)}
          <p className={styles.diagramFooter}><Braces size={19} aria-hidden="true" /> REQUESTS · RESPONSES · AUTHORIZATION · DATA FLOW</p>
        </ProgressTrack>
        <EvidenceBlock label="FULL-STACK DEVELOPMENT IN PRACTICE"><p><strong>Handoff Intelligence:</strong> Next.js, Express, MongoDB, and role-aware operational workflows.</p><p><strong>CFO CRAFT:</strong> HTML/CSS/JavaScript, Node.js, PostgreSQL, and Calendar, email, careers, and event integrations.</p></EvidenceBlock>
      </div>
    </section>

    <section id="ai-native" className={`${styles.section} ${styles.aiNative}`}>
      <div className={styles.container}>
        <SectionHead index="04" eyebrow="AI-NATIVE ENGINEERING" title="AI-assisted. Engineer-verified." subtitle="Using AI as an engineering collaborator to understand problems, explore solutions, accelerate implementation, review code, and validate outcomes — while technical responsibility remains human-led." />
        <ProgressTrack className={styles.stepGrid} label="AI-integrated engineering workflow">
          {aiSteps.map(([name, description], i) => <div className={styles.flowStep} key={name}><span>{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{description}</p></div>)}
        </ProgressTrack>
        <div className={styles.principle}><ShieldCheck size={23} aria-hidden="true" /><div><strong>Human judgment and verification at every stage.</strong><p>AI suggestions are reviewed against the actual code, tests, and requirements before acceptance. Provider-dependent functionality is never presented as guaranteed live.</p></div></div>
        <h3 className={styles.subheading}>AI engineering skills</h3><SkillsList items={aiSkills} />
        <EvidenceBlock label="AI-NATIVE ENGINEERING IN PRACTICE"><p><strong>Handoff Intelligence:</strong> Optional AI-supported handoff suggestion boundaries, human review, and manual fallback.</p><p><strong>Source-led development:</strong> Inspect existing files, scope changes, evaluate generated proposals, and verify outcomes with focused tests.</p></EvidenceBlock>
      </div>
    </section>

    <section id="automation" className={`${styles.section} ${styles.automation}`}>
      <div className={styles.container}>
        <SectionHead index="05" eyebrow="AUTOMATION ENGINEERING" title="From manual steps to reliable workflows." subtitle="Designing connected workflows that reduce repetitive manual work, move information between systems, and handle real operations with validation, reliable execution, and traceable outcomes." />
        <ProgressTrack className={styles.automationTrack} label="Automation workflow from trigger to outcome">
          {[
            { icon: Zap, title: "TRIGGER", desc: "A booking request, form submission, approval, or state change." },
            { icon: Workflow, title: "PROCESS", desc: "Validate input, check rules, access data, and call connected services." },
            { icon: CheckCircle2, title: "OUTCOME", desc: "Create records, update workflows, and notify the right people." },
          ].map(({ icon: Icon, title, desc }, i) => <div className={styles.automationNode} key={title}><span>0{i + 1}</span><Icon size={28} aria-hidden="true" /><h3>{title}</h3><p>{desc}</p></div>)}
        </ProgressTrack>
        <div className={styles.principle}><ShieldCheck size={22} aria-hidden="true" /><div><strong>Reliability across the workflow.</strong><p>Validation · Access control · Idempotency · Error handling · Auditability</p></div></div>
        <h3 className={styles.subheading}>Automation engineering skills</h3><SkillsList items={automationSkills} />
        <div className={styles.exampleGrid}>{automationExamples.map(({ name, text }) => <article className={styles.exampleCard} key={name}><p className={styles.miniEyebrow}>AUTOMATION IN PRACTICE</p><h3>{name}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>

    <section id="product-building" className={`${styles.section} ${styles.productBuilding}`}>
      <div className={styles.container}>
        <SectionHead index="06" eyebrow="PRODUCT BUILDING" title="From an idea to a working product." subtitle="Turning ideas and real-world requirements into usable digital products through planning, implementation, integrations, testing, deployment, and continuous iteration." />
        <ProgressTrack className={styles.stepGrid} label="Six stages of the product lifecycle">
          {productSteps.map(([name, description], i) => <div className={styles.flowStep} key={name}><span>{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{description}</p></div>)}
        </ProgressTrack>
        <div className={styles.principle}><RefreshCw size={23} aria-hidden="true" /><div><strong>Delivery is not the finish line.</strong><p>Each verified release informs the next improvement. Product Building focuses on execution; Product Thinking focuses on what to build and why.</p></div></div>
        <h3 className={styles.subheading}>Product-building skills</h3><SkillsList items={productSkills} />
        <div className={styles.exampleGrid}>{products.map(({ title, text }) => <article className={styles.exampleCard} key={title}><p className={styles.miniEyebrow}>BUILT IN PRACTICE</p><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>

    <section id="prompt-engineering" className={`${styles.section} ${styles.prompting}`}>
      <div className={styles.container}>
        <SectionHead index="07" eyebrow="PROMPT ENGINEERING & CREATION" title="Clarity in. Verifiable outputs out." subtitle="Designing structured instructions and context-rich workflows that guide AI systems toward useful, testable results — from software changes to technical documentation and creative problem-solving." />
        <div className={styles.explorer}>
          <div><p className={styles.miniEyebrow}>INTERACTIVE PROMPT BLUEPRINT</p><SelectableExplorer id="prompt-detail" label="Explore prompt blueprint steps" options={promptSteps.map(s => s.label)} selected={promptIndex} onSelect={setPromptIndex} /></div>
          <div id="prompt-detail" className={styles.explorerDetail} role="region" aria-label={`${prompt.label} prompt blueprint explanation`}>
            <p className={styles.detailCounter}>0{promptIndex + 1} / 05 · PROMPT BLUEPRINT</p>
            <h3>{prompt.label}</h3><h4>{prompt.question}</h4><p>{prompt.detail}</p>
            <div className={styles.exampleNote}><span>EXAMPLE / SOURCE-LED WORKFLOW</span><p>{prompt.example}</p></div>
            <div className={styles.explorerFooter}><RefreshCw size={16} aria-hidden="true" /> Review → Refine → Validate again</div>
          </div>
        </div>
        <h3 className={styles.subheading}>Prompt engineering and creation skills</h3><SkillsList items={promptSkills} />
        <EvidenceBlock label="PRACTICAL APPLICATION"><p><strong>Source-constrained development:</strong> Scope changes, supply relevant project context, and preserve unrelated functionality.</p><p><strong>Acceptance-driven testing:</strong> Specify expected behavior, edge cases, and review criteria.</p><p><strong>Technical communication:</strong> Structure requirements, documentation, and implementation notes.</p></EvidenceBlock>
      </div>
    </section>

    <section id="product-thinking" className={`${styles.section} ${styles.productThinking}`}>
      <div className={styles.container}>
        <SectionHead index="08" eyebrow="PRODUCT THINKING" title="Build the right thing, not just the thing right." subtitle="Understanding user needs, identifying meaningful problems, evaluating constraints, and making practical decisions that balance usability, engineering complexity, and long-term value." />
        <div className={styles.questionGrid}>{productQuestions.map((question, i) => <article className={styles.questionCard} key={question.key}><span>0{i + 1}</span><h3>{question.key}</h3><h4>{question.title}</h4><p>{question.description}</p></article>)}</div>
        <div className={styles.decisionBridge}><ArrowDown size={17} aria-hidden="true" /> EVALUATE TRADE-OFFS → DECIDE → VALIDATE → IMPROVE</div>
        <h3 className={styles.subheading}>Product-thinking skills</h3><SkillsList items={thinkingSkills} />
        <div className={styles.explorer}>
          <div><p className={styles.miniEyebrow}>REAL PRODUCT DECISIONS</p><SelectableExplorer id="decision-detail" label="Explore real product decisions" options={decisions.map(d => d.label)} selected={decisionIndex} onSelect={setDecisionIndex} /></div>
          <div id="decision-detail" className={styles.explorerDetail} role="region" aria-label={`${decision.label} product decision`}>
            <p className={styles.detailCounter}>PRODUCT DECISION / 0{decisionIndex + 1}</p><h3>{decision.label}</h3>
            <DetailItem label="THE PROBLEM">{decision.problem}</DetailItem><DetailItem label="THE DECISION">{decision.decision}</DetailItem><DetailItem label="THE REASONING">{decision.reasoning}</DetailItem>
          </div>
        </div>
      </div>
    </section>

    <section id="problem-solving" className={`${styles.section} ${styles.problemSolving}`}>
      <div className={styles.container}>
        <SectionHead index="09" eyebrow="PROBLEM SOLVING" title="Think clearly. Solve systematically." subtitle="Approaching complex problems through logical reasoning, structured investigation, root-cause analysis, and practical solution design — then verifying the outcome." />
        <ProgressTrack className={styles.diagnosticTrack} label="Four-stage engineering problem-solving loop">
          {[
            ["DEFINE", "Understand the actual problem", Target],
            ["INVESTIGATE", "Gather evidence and isolate causes", Search],
            ["SOLVE", "Choose and implement an approach", Lightbulb],
            ["VERIFY", "Test the result and prevent regression", ShieldCheck],
          ].map(([title, description, Icon], i) => <div className={styles.diagnosticNode} key={title}><span>0{i + 1}</span><Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}
        </ProgressTrack>
        <div className={styles.principle}><RefreshCw size={22} aria-hidden="true" /><div><strong>If verification fails, investigate and refine.</strong><p>Evidence guides the next iteration rather than assuming the first fix is correct.</p></div></div>
        <h3 className={styles.subheading}>Problem-solving skills</h3><SkillsList items={problemSkills} />
        <div className={styles.explorer}>
          <div><p className={styles.miniEyebrow}>REAL ENGINEERING PROBLEMS</p><SelectableExplorer id="problem-detail" label="Explore engineering problem solutions" options={problemCases.map(c => c.label)} selected={problemIndex} onSelect={setProblemIndex} /></div>
          <div id="problem-detail" className={styles.explorerDetail} role="region" aria-label={`${problem.label} investigation`}>
            <p className={styles.detailCounter}>ENGINEERING CASE / 0{problemIndex + 1}</p><h3>{problem.label}</h3>
            <DetailItem label="01 / THE PROBLEM">{problem.problem}</DetailItem><DetailItem label="02 / INVESTIGATION">{problem.investigate}</DetailItem><DetailItem label="03 / SOLUTION">{problem.solution}</DetailItem><DetailItem label="04 / VERIFICATION">{problem.verify}</DetailItem>
          </div>
        </div>
        <div className={styles.dsaStrip}><p className={styles.miniEyebrow}>FOUNDATIONS OF LOGICAL REASONING</p><h3>Algorithmic foundations</h3><div className={styles.pills}>{["Arrays & Strings", "Hashing", "Searching & Sorting", "Stacks & Queues", "Recursion", "Linked Lists", "Trees & Graphs", "Time & Space Complexity"].map(s => <span key={s}>{s}</span>)}</div><p className={styles.dsaNote}>Learning and practice foundations — not a claim of advanced mastery in every topic.</p></div>
      </div>
    </section>

    <section id="technical-toolbox" className={`${styles.section} ${styles.toolboxSection}`}>
      <div className={styles.container}>
        <SectionHead index="10" eyebrow="TECHNICAL TOOLBOX" title="Tools of the trade." subtitle="Languages, frameworks, platforms, and integrations behind the work — with project-applied technologies distinguished from ongoing learning and practice." />
        <div className={styles.toolboxGrid}>{toolbox.map(({ icon: Icon, name, skills, practice }) => <article className={styles.toolboxCard} key={name}>
          <div className={styles.toolboxHead}><Icon size={23} aria-hidden="true" /><h3>{name}</h3></div>
          <p className={styles.toolType}>USED IN PROJECTS / HANDS-ON WORK</p><div className={styles.pills}>{skills.map(s => <span key={s}>{s}</span>)}</div>
          {practice.length > 0 && <><p className={styles.toolType}>PRACTICE / QUALIFIED EXPERIENCE</p><div className={`${styles.pills} ${styles.practicePills}`}>{practice.map(s => <span key={s}>{s}</span>)}</div></>}
        </article>)}</div>
        <p className={styles.toolNote}>Technologies are presented by demonstrated use or current practice, not percentage ratings. Individual project case studies give the fuller implementation context.</p>
      </div>
    </section>

    <section id="engineering-in-practice" className={`${styles.section} ${styles.evidenceSection}`}>
      <div className={styles.container}>
        <SectionHead index="11" eyebrow="ENGINEERING IN PRACTICE" title="Real projects. Applied capabilities." subtitle="Different projects demonstrate different parts of the same engineering approach. Explore their actual implementation stories on the Projects page." />
        <div className={styles.evidenceGrid}>{evidence.map(({ name, detail, href }, i) => <Link href={href} className={styles.projectEvidenceCard} key={name}>
          <span>0{i + 1} / PROJECT EVIDENCE</span><div><h3>{name}</h3><p>{detail}</p></div><ArrowUpRight size={19} aria-hidden="true" />
        </Link>)}</div>
        <Link href="/projects" className={styles.projectsLink}>Explore all project case studies <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  </main>;
}
