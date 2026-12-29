"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight, ChevronDown, ShieldCheck, Workflow,
  Boxes, Code2, Layers3, RefreshCw, CheckCircle2,
} from "lucide-react";
import styles from "./projects.module.css";

const software = {
  number: "01", eyebrow: "FLAGSHIP / FULL-STACK ENGINEERING", title: "Handoff Intelligence",
  type: "Software Application", image: "/featured-handoff-software.webp",
  alt: "Handoff Intelligence access experience with organization registration and workspace sign in",
  summary: "An engineering continuity platform designed to make work ownership, structured handoffs, technical incidents, and accountability traceable across an organization.",
  stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB", "Zod"],
  link: "https://handoff-intelligence-app.vercel.app/access", linkText: "Live Application",
  highlights: [
    ["Role-aware operations", "Owner, Department Admin, Team Admin and Engineer workspaces with scoped permissions."],
    ["Work & incident lifecycles", "Unified work, assignments, approvals and independently managed technical incidents."],
    ["Controlled handoffs", "Engineer acceptance, structured evidence, immutable revisions and ownership history."],
    ["Operational evidence", "Notifications, activity trails, searchable audit data and exportable reports."],
  ],
  details: [
    {title:"Organization, identity & setup", items:[
      "Organization registration, verification and platform onboarding review.",
      "Membership invitations, acceptance and access verification.",
      "Organization-level owner, department, team and engineer hierarchy.",
      "Department/team setup, operational readiness, launch progress and account profiles.",
      "Role-specific login, scoped workspaces and organization administration."
    ]},
    {title:"Work management & accountability", items:[
      "Unified work board with records, assignments, priorities, ownership and status changes.",
      "Approval and delegation workflows across authorized organizational roles.",
      "Work accountability context, operational dashboards and role-specific overviews.",
      "Historical ownership periods, work context and evidence-aware reporting."
    ]},
    {title:"Incidents, handoffs & continuity", items:[
      "Technical incident records with linked work context and evidence timeline entries.",
      "Incident lifecycle managed separately from completed work, with authorized resolution and reopening flows.",
      "Structured handoff briefs, revisions, clarifications and explicit engineer acceptance.",
      "Ownership transfer protections and traceable acceptance history.",
      "Concurrent update safeguards to preserve handoff and timeline consistency."
    ]},
    {title:"Insights, notifications & exports", items:[
      "Role-targeted notifications with read and mark-all-read states.",
      "Audit explorer with search and filters, organizational operational dashboards and activity context.",
      "CSV, XLSX and PDF exports for relevant work, audit and ownership reports.",
      "Readable ownership and handoff histories across multiple reporting sheets."
    ]},
    {title:"AI assistance & human control", items:[
      "Optional AI-supported handoff suggestions with supporting context and human verification.",
      "Manual handoff preparation and acceptance remain available when AI is unavailable.",
      "AI suggestions do not autonomously transfer ownership or resolve incidents.",
      "Provider access and quota-dependent functions are not presented as guaranteed live AI availability."
    ]},
    {title:"Architecture, quality & delivery", items:[
      "Next.js and TypeScript web client; Express API with MongoDB/Mongoose persistence.",
      "Shared contracts, validation, API gateway and scoped authorization.",
      "Automated web/API tests, GitHub CI workflows, Docker smoke configuration and deployment documentation.",
      "Synthetic staging and code-level evidence are distinguished from production validation."
    ]},
  ],
};

const landing = {
  number:"02", eyebrow:"INTERACTIVE / FRONTEND ENGINEERING", title:"Handoff Intelligence — Landing Website",
  type:"Product Website · Interaction Design", image:"/featured-handoff-landing.webp",
  alt:"Handoff Intelligence public landing website product introduction",
  summary:"A public-facing product experience that explains engineering handoffs through visual storytelling, interactive product representations, purposeful motion and responsive design.",
  stack:["Next.js","React","TypeScript","Three.js","React Three Fiber","GSAP"],
  link:"https://handoff-intelligence.vercel.app", linkText:"Live Website",
  panels:[
    ["Product story", "The engineering handoff problem, product capabilities, roles, human control and the workflow behind continuity."],
    ["Interaction engineering", "Animated transitions, 3D scenes, product-oriented visual demonstrations and adaptable navigation."],
  ],
  details:[
    {title:"Story & content experience",items:[
      "Product introduction, pain points and the case for better handoff continuity.",
      "Feature storytelling around ownership, evidence, traceability and team handoffs.",
      "How-it-works flows and product-experience demonstrations.",
      "Role-oriented product messaging and human-controlled decision principles.",
      "Early-access interest and registration journey."
    ]},
    {title:"Interactive frontend",items:[
      "Purposeful scene-based visuals using Three.js and React Three Fiber.",
      "GSAP motion, section transitions and interactive interface elements.",
      "Responsive content layouts and navigation for desktop, tablet and mobile.",
      "Lightweight portfolio preview reuses the real landing screenshot rather than embedding a costly duplicate 3D experience."
    ]},
    {title:"Technical approach & boundaries",items:[
      "Next.js / React / TypeScript architecture with modular frontend components.",
      "Visual demonstrations communicate the concept; they are not a replacement for the authenticated software application.",
      "Motion and navigation should respect usability and reduced-motion preferences where provided."
    ]},
  ]
};

const craft = {
  number:"03", eyebrow:"BUSINESS / WORKFLOW ENGINEERING", title:"CFO CRAFT",
  type:"Business Website & Workflow Platform", image:"/featured-cfocraft.webp",
  alt:"CFO CRAFT company website with financial advisory information",
  summary:"A multi-page advisory-business website connecting service discovery, industry information, interactive finance tools and customer journeys to operational backend workflows.",
  stack:["HTML","CSS","JavaScript","Node.js","Express","PostgreSQL","Google Calendar API","Resend"],
  link:"https://cfocraft.com",linkText:"Live Website",
  workflows:[
    ["Consultation booking","Availability, time slots, calendar invitations and confirmation flows."],
    ["Events","Event interest, registration and notification handling."],
    ["Careers","Open roles, applications, CV handling and secure review links."],
    ["Client access","Account creation, authentication, onboarding and access controls."],
    ["Financial tools","Working capital, overdraft, cash flow, CMA and GST utilities."],
    ["Enquiries","Contact forms, free reports and transactional communication."],
  ],
  details:[
    {title:"Advisory services & pricing",items:[
      "Fractional CFO Starter, Core and Growth service pages with pricing and scope guidance.",
      "Finance Diagnostic and Specialist Project Work services.",
      "Service positioning, engagement journey and how-we-work/team information.",
      "These are CFO CRAFT's business offerings, not claims that the software itself provides financial advice."
    ]},
    {title:"Industries, knowledge & resources",items:[
      "Industry-focused pages for Manufacturing, Services, Startups and Trading.",
      "Case studies, resources, events, business information and downloadable templates.",
      "Pricing, policies, company/about content and responsive navigation."
    ]},
    {title:"Financial utilities",items:[
      "Working Capital Calculator and Overdraft Cost Calculator.",
      "Monthly Cash Flow Model and CMA Data Template.",
      "GST Reconciliation Checklist and related finance-resource experiences."
    ]},
    {title:"Booking & calendar integration",items:[
      "Consultation availability through backend booking services and Google Calendar FreeBusy.",
      "Booking requests, event creation, invitations, time zone handling and confirmation journeys.",
      "Duplicate-booking protections and calendar availability reconciliation logic.",
      "Cloudflare Turnstile and validation-related protections where configured."
    ]},
    {title:"Events, careers & communication",items:[
      "Event interest and submission handling with visitor and owner notifications.",
      "Career applications and CV upload, controlled downloads and signed review links.",
      "Contact and free-report requests, validation, email delivery and audit-oriented processing.",
      "Resend-backed transactional email integration in the Node.js backend."
    ]},
    {title:"Accounts, backend & reliability",items:[
      "Client account sign-up and login journeys, verification, onboarding and session management.",
      "Express services, PostgreSQL queries, route validation, security middleware and integration boundaries.",
      "Google Calendar/OAuth-related integration and server-managed credentials.",
      "Automated test coverage for relevant workflows; enabled production features may differ from code-supported options.",
      "Phone-based OTP is not represented as an enabled user-facing sign-in flow."
    ]},
  ]
};

const portfolio = {
  title:"Karan — Engineering Portfolio",type:"PERSONAL WEBSITE / FRONTEND ENGINEERING",
  summary:"An evolving Next.js portfolio that brings together verified engineering projects, an authentic professional journey, responsive navigation and visual storytelling through incremental redesign.",
  stack:["Next.js","React","JavaScript","CSS","Vercel"],
  highlights:["Holographic homepage and Featured Projects","About Me journey and scroll-aware timeline","Skills, engineering philosophy and case studies","Desktop navigation and mobile icon dock","Shared contact experience and social links","Iterative source-led redesign and deployment"]
};

function Stack({items}){return <div className={styles.stack}>{items.map(item=><span className={styles.pill} key={item}>{item}</span>)}</div>}

function Details({sections,id}){
  const [open,setOpen] = useState(false);
  return <div className={styles.details}>
    <button type="button" className={styles.detailsButton} aria-expanded={open} aria-controls={`${id}-technical`} onClick={()=>setOpen(v=>!v)}>
      <span><Code2 size={18} aria-hidden="true"/> {open?"Hide Technical Details":"View Complete Technical Details"}</span>
      <ChevronDown aria-hidden="true" size={20} className={`${styles.chevron} ${open?styles.chevronUp:""}`}/>
    </button>
    <div className={`${styles.detailsContent} ${open?styles.detailsOpen:""}`} id={`${id}-technical`} hidden={!open}>
      <div className={styles.detailsGrid}>
        {sections.map((section,index)=><section className={styles.detailGroup} key={section.title} aria-labelledby={`${id}-section-${index}`}>
          <span className={styles.detailIndex}>{String(index+1).padStart(2,"0")}</span>
          <h4 id={`${id}-section-${index}`}>{section.title}</h4>
          <ul>{section.items.map(item=><li key={item}>{item}</li>)}</ul>
        </section>)}
      </div>
      <p className={styles.evidenceNote}>Capabilities are described from supplied project source. Code-level implementation, configured availability and verified production behavior are not interchangeable.</p>
    </div>
  </div>
}

const screenshotDimensions = {
  "/featured-handoff-software.webp": [1897, 889],
  "/featured-handoff-landing.webp": [1902, 889],
  "/featured-cfocraft.webp": [1908, 886],
  "/project-karan-portfolio.webp": [1920, 890],
};
function ProjectImage({src,alt,wide=false}){
  const [width,height] = screenshotDimensions[src];
  return <div className={`${styles.imageShell} ${wide?styles.imageWide:""}`}>
    <Image src={src} alt={alt} width={width} height={height} className={styles.projectImage} unoptimized/>
  </div>
}

function LiveLink({href,label}){return <a className={styles.liveButton} href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={17} aria-hidden="true"/></a>}

export default function ProjectsPage(){
 return <main className={styles.projectsPage} id="projects">
   <section className={`${styles.section} ${styles.hero}`} aria-labelledby="projects-heading">
     <div className={styles.heroGeometry} aria-hidden="true"><span/><span/><span/></div>
     <div className={styles.heroInner}>
       <p className={styles.eyebrow}>ENGINEERING WORK / SELECTED PROJECTS</p>
       <h1 className={styles.metallic} id="projects-heading">SELECTED PROJECTS</h1>
       <p className={styles.heroSubtitle}>A closer look at the software systems, digital experiences, and real-world problems behind my work.</p>
       <div className={styles.projectIndex} aria-label="Projects on this page"><span>01 SOFTWARE</span><span>02 LANDING</span><span>03 CFO CRAFT</span><span>04 PORTFOLIO</span></div>
     </div>
     <div className={styles.heroBottom} aria-hidden="true">ENGINEERED WITH INTENTION <ChevronDown size={16}/></div>
   </section>

   <section className={`${styles.section} ${styles.softwareSection}`} id="handoff-software" aria-labelledby="software-heading">
     <div className={styles.container}>
       <header className={styles.projectHead}><span className={styles.projectEyebrow}>{software.number} / {software.eyebrow}</span><h2 id="software-heading">{software.title}<span className={styles.titleSuffix}> — Software</span></h2><p>{software.type}</p></header>
       <div className={styles.softwareSplit}>
         <ProjectImage src={software.image} alt={software.alt}/>
         <div className={styles.splitContent}>
           <p className={styles.smallLabel}>THE PROBLEM & THE SOLUTION</p>
           <p className={styles.lead}>{software.summary}</p>
           <Stack items={software.stack}/>
           <LiveLink href={software.link} label={software.linkText}/>
         </div>
       </div>
       <div className={styles.subHead}><Layers3 size={18}/><h3>Engineering highlights</h3></div>
       <div className={styles.highlights}>{software.highlights.map(([title,description],idx)=><article className={styles.highlight} key={title}><span className={styles.cardNumber}>0{idx+1}</span><h4>{title}</h4><p>{description}</p></article>)}</div>
       <Details sections={software.details} id="handoff-software"/>
     </div>
   </section>

   <section className={`${styles.section} ${styles.landingSection}`} id="handoff-landing" aria-labelledby="landing-heading">
     <div className={styles.container}>
       <header className={styles.projectHead}><span className={styles.projectEyebrow}>{landing.number} / {landing.eyebrow}</span><h2 id="landing-heading">{landing.title}</h2><p>{landing.type}</p></header>
       <ProjectImage src={landing.image} alt={landing.alt} wide/>
       <div className={styles.visualIntro}><p className={styles.lead}>{landing.summary}</p><LiveLink href={landing.link} label={landing.linkText}/></div>
       <Stack items={landing.stack}/>
       <div className={styles.landingPanels}>{landing.panels.map(([title,desc],idx)=><article className={styles.storyPanel} key={title}><span className={styles.cardNumber}>{`0${idx+1}`}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
       <Details sections={landing.details} id="handoff-landing"/>
     </div>
   </section>

   <section className={`${styles.section} ${styles.craftSection}`} id="cfo-craft" aria-labelledby="craft-heading">
     <div className={styles.container}>
       <header className={styles.projectHead}><span className={styles.projectEyebrow}>{craft.number} / {craft.eyebrow}</span><h2 id="craft-heading">{craft.title}</h2><p>{craft.type}</p></header>
       <ProjectImage src={craft.image} alt={craft.alt} wide/>
       <div className={styles.visualIntro}><p className={styles.lead}>{craft.summary}</p><LiveLink href={craft.link} label={craft.linkText}/></div>
       <Stack items={craft.stack}/>
       <div className={styles.workflowTitle}><Workflow size={20}/><h3>Connected business workflows</h3></div>
       <div className={styles.workflows}>{craft.workflows.map(([name,desc],idx)=><article className={styles.workflow} key={name}><span className={styles.cardNumber}>{String(idx+1).padStart(2,"0")}</span><h4>{name}</h4><p>{desc}</p></article>)}</div>
       <Details sections={craft.details} id="cfo-craft"/>
     </div>
   </section>

   <section className={`${styles.section} ${styles.portfolioSection}`} id="karan-portfolio" aria-labelledby="portfolio-heading">
     <div className={styles.container}>
       <header className={styles.projectHead}><span className={styles.projectEyebrow}>04 / {portfolio.type}</span><h2 id="portfolio-heading">{portfolio.title}</h2></header>
       <div className={styles.portfolioSplit}>
         <ProjectImage src="/project-karan-portfolio.webp" alt="Actual Karan Portfolio homepage hero shown during desktop quality assurance"/>
         <div className={styles.portfolioText}><p className={styles.lead}>{portfolio.summary}</p><Stack items={portfolio.stack}/><ul className={styles.portfolioList}>{portfolio.highlights.map(item=><li key={item}><CheckCircle2 size={16} aria-hidden="true"/>{item}</li>)}</ul></div>
       </div>
     </div>
   </section>

   <section className={`${styles.section} ${styles.philosophy}`} id="engineering-philosophy" aria-labelledby="philosophy-heading">
     <div className={styles.container}>
       <header className={styles.philosophyHead}><p className={styles.eyebrow}>BEYOND THE CODE</p><h2 id="philosophy-heading" className={styles.metallic}>Built with purpose.<br/>Engineered with care.</h2><p>Across software systems, interactive experiences, and business workflows, my focus remains the same: understanding real problems, building practical solutions, and continuously improving how they work.</p></header>
       <div className={styles.principles}><div><Boxes size={22}/><span>Systems Thinking</span></div><div><ShieldCheck size={22}/><span>Practical Engineering</span></div><div><RefreshCw size={22}/><span>Continuous Improvement</span></div></div>
     </div>
   </section>
 </main>
}
