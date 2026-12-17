import Image from "next/image";

const projects = [
  {
    name: "GroCred", index: "01", category: "FinTech · Credit building",
    summary: "A financial product helping newcomers to the UK build a credit profile while shopping for groceries and everyday essentials.",
    stack: "React · Node.js · MongoDB", image: "/grocred1.PNG", href: "https://www.grocred.com/",
    caseStudy: {
      problem: "New arrivals to the UK can face barriers to establishing a credit history.",
      built: "A grocery and essentials shopping experience connected to credit building.",
      role: "Full-stack product engineering across the React interface, Node.js services and MongoDB data layer.",
      impact: "The product connects everyday purchases with a pathway to building credit; no quantitative outcomes are published here.",
    },
  },
  {
    name: "Microsoft 365 & Enterprise Automation", index: "02", category: "Enterprise · Workflow automation",
    summary: "Microsoft 365 consulting and workflow automation for internal business processes, including employee leave and fund requests.",
    stack: "Microsoft 365 · SharePoint · Power Automate", visual: "automation", href: null,
    caseStudy: {
      problem: "Routine business requests and employee processes need clear intake, routing and approval workflows.",
      built: "SharePoint solutions and Power Automate workflows for leave management, fund requests and business process automation.",
      role: "Workflow design, Microsoft 365 implementation and automation consulting.",
      impact: "Designed to make business processes more consistent and reduce manual coordination. No measured results are claimed.",
    },
  },
  {
    name: "AstonDataAcademy", index: "03", category: "Education · Data analytics",
    summary: "A website for personalised, one-to-one data analytics mentorship, guiding learners through Excel, SQL, Power BI and Tableau.",
    stack: "Website project · Implementation stack not listed", visual: "aston", href: "https://www.astondataacademy.co.uk/",
    caseStudy: {
      problem: "People entering data analytics need a clear starting point and a practical learning path.",
      built: "A website presenting the mentorship programme, learning tools, resources, learner guidance and enrolment journey.",
      role: "Website project. Specific implementation details were not available in the portfolio materials.",
      impact: "The site explains the programme and its next steps in one place; no quantitative outcomes are claimed.",
    },
  },
  { name: "Titranstech", index: "04", category: "Business technology · Consulting", summary: "A technology consultancy helping businesses streamline operations and move digital transformation forward.", stack: "Next.js · Firebase · Tailwind CSS", image: "/titrans.PNG", href: "https://www.titranstech.co.uk/" },
  { name: "Afrione", index: "05", category: "Analytics · Social media", summary: "A social media dashboard bringing analytics into a single product experience.", stack: "React · D3.js · Next.js", image: "/afrione.PNG" },
  { name: "Knight Ventures", index: "06", category: "Finance · Venture discovery", summary: "A discovery platform for finding venture capital firms.", stack: "React · Node.js · Express · Next.js", image: "/kv.PNG", href: "https://knight.ventures/" },
  { name: "Sportix", index: "07", category: "Sports · Events", summary: "A platform for discovering sports events and engaging with the sports community.", stack: "React · Node.js · Express · Next.js", image: "/sportix.PNG", href: "https://sportix-iota.vercel.app/player/home" },
  { name: "Keta", index: "08", category: "Events · Planning", summary: "An event planning platform designed to help people organise experiences.", stack: "React · Node.js · Express · Next.js", image: "/keta.PNG", href: "https://keta-nu.vercel.app/" },
  { name: "Bellmari", index: "09", category: "Commerce · Supply", summary: "A marketplace for sourcing oil supplies in bulk.", stack: "React · D3.js · Next.js", image: "/bellmari.PNG", href: "https://bellmari-2rbl.vercel.app/" },
];

function ProjectVisual({ project }) {
  if (project.image) {
    return <Image src={project.image} alt={`${project.name} website screenshot`} width={1200} height={780} sizes="(max-width: 620px) 100vw, (max-width: 800px) 50vw, 540px" loading="lazy" />;
  }
  if (project.visual === "aston") {
    return <div className="project-type-preview aston-preview"><span className="preview-overline">ONE-TO-ONE DATA MENTORSHIP</span><strong>ASTON<br />DATA ACADEMY</strong><span className="preview-bottom">EXCEL · SQL · POWER BI · TABLEAU</span></div>;
  }
  return <div className="project-type-preview automation-preview"><span className="preview-overline">MICROSOFT 365 · PROCESS DESIGN</span><strong>BUSINESS<br />WORKFLOWS</strong><div className="workflow-line"><span>SHAREPOINT</span><b>→</b><span>POWER AUTOMATE</span></div><span className="preview-bottom">LEAVE · FUND REQUESTS · OPERATIONS</span></div>;
}

function CaseStudy({ details }) {
  if (!details) return null;
  return <details className="case-details"><summary>Explore case study <span aria-hidden="true">＋</span></summary><div className="case-grid">{Object.entries({ Problem: details.problem, "What I built": details.built, Contribution: details.role, "Engineering impact": details.impact }).map(([label, content]) => <div className="case-field" key={label}><span>{label}</span><p>{content}</p></div>)}</div></details>;
}

export default function Projects() {
  return (
    <section id="work" className="section projects-section">
      <div className="shell">
        <div className="projects-head reveal">
          <div><p className="eyebrow">02 / Selected work</p><h2 className="section-heading" style={{ marginTop: 22 }}>Products built<br />for real needs.</h2></div>
          <p className="section-intro">A selection of product and enterprise work across fintech, analytics, business technology and events. Open a case study for more context on selected projects.</p>
        </div>
        <div className="projects-list">
          {projects.map((project) => (
            <article className={`project reveal${project.caseStudy ? " project-featured" : ""}`} key={project.name}>
              <div className={`project-visual${project.image ? "" : " project-visual--type"}`}>
                <ProjectVisual project={project} />
                <span className="project-index">{project.index} / 09</span>
              </div>
              <div className="project-info">
                <div className="project-top"><h3>{project.name}</h3><span className="eyebrow">{project.category}</span></div>
                <p>{project.summary}</p>
                <div className="project-meta"><span className="project-stack">{project.stack}</span>{project.href && <div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">Visit project ↗</a></div>}</div>
                <CaseStudy details={project.caseStudy} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
