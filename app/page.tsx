import { ThemeToggle } from "./theme-toggle";

const experience = [
  {
    role: "Software Engineer",
    company: "USAA",
    type: "Contract",
    location: "San Antonio, TX",
    period: "Oct 2025 - Present",
    summary:
      "Refactoring full-stack services, improving API performance, automating operational workflows, and prototyping internal AI tooling.",
    highlights: [
      "Improved API performance by up to 50% through server-side pagination and optimized batch processing.",
      "Reduced redundant requests by 60% and cut initial JavaScript bundle size by roughly 33%.",
      "Built scheduled email pipelines that reduced more than 10 hours of weekly manual communication work.",
      "Analyzed ELK production logs to resolve payment and transaction incidents, preventing over $50k in failed refunds and revenue-impacting errors.",
    ],
  },
  {
    role: "Research Assistant",
    company: "California State University, Chico",
    type: "Research",
    location: "Chico, CA",
    period: "Jul 2025 - Oct 2025",
    summary:
      "Researched graph neural network approaches for the NP-Hard Metric Dimension problem.",
    highlights: [
      "Conducted three months of research on solving the Metric Dimension problem with GNNs.",
      "Designed controlled experiments on synthetic and real-world graph datasets to evaluate model behavior.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Innovate More",
    type: "Internship",
    location: "San Antonio, TX",
    period: "Dec 2024 - Jun 2025",
    summary:
      "Built web, backend, and Android workflows for a service management platform with production-scale operational records.",
    highlights: [
      "Built and scaled a full-stack platform supporting 300+ service accounts and 200k+ operational records.",
      "Designed 30+ reusable React and Jetpack Compose components, reducing frontend duplication by roughly 40%.",
      "Developed 20+ Spring Boot REST APIs with sub-75ms response times for core platform workflows.",
      "Optimized PostgreSQL schemas and indexes, improving API response times from 1000ms to under 70ms.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "InfraBeat Technologies",
    type: "Internship",
    location: "Pune, India",
    period: "Jun 2024 - Aug 2024",
    summary:
      "Enhanced ERPNext employee portal workflows, KPI dashboards, and deployment automation.",
    highlights: [
      "Deployed employee portal enhancements for 600+ internal users, reducing task completion time by 30%.",
      "Built real-time KPI dashboards with Frappe Insights and JavaScript, reducing manual reporting by 40%.",
      "Implemented GitHub Actions CI/CD pipelines that accelerated QA deployment cycles by 30%.",
    ],
  },
];

const projects = [
  {
    name: "Agentic RAG Research Assistant",
    stack: "Python / LangGraph / OpenAI / ChromaDB",
    description:
      "A citation-grounded research assistant that ingests academic PDFs, chunks documents, retrieves relevant context, and coordinates Q&A through an agentic LangGraph workflow.",
    impact: "85% retrieval accuracy across 10+ research papers.",
  },
  {
    name: "Service Management Platform",
    stack: "React / Spring Boot / PostgreSQL / AWS / Kotlin",
    description:
      "A multi-surface operations platform spanning responsive web workflows, backend services, and Android technician updates.",
    impact: "300+ service accounts and 200k+ operational records.",
  },
  {
    name: "ERP Employee Portal",
    stack: "ERPNext / Frappe / JavaScript / GitHub Actions",
    description:
      "Workflow and analytics upgrades for a high-traffic employee portal, including real-time operational dashboards and automated deployment pipelines.",
    impact: "600+ users with faster HR workflows and QA deployments.",
  },
];

const skills = [
  ["Programming", "C/C++", "Java", "Kotlin", "SQL", "JavaScript", "Python"],
  ["Frameworks", "Spring Boot", "React", "Android", "Jetpack Compose", "FastAPI"],
  ["Databases", "PostgreSQL", "MySQL", "MongoDB"],
  ["Cloud & Tools", "AWS", "Google Cloud Platform", "Git", "Elasticsearch", "Kibana", "Logstash"],
  ["AI", "RAG", "LangGraph", "ChromaDB", "GitHub Copilot", "Claude"],
  ["Security", "Nmap", "Hashcat", "Wireshark", "Metasploit", "Ghidra"],
];

const stats = [
  ["50%", "API performance improvement"],
  ["60%", "Fewer redundant requests"],
  ["200k+", "Operational records supported"],
  ["4.0", "Graduate GPA"],
];

export default function Home() {
  return (
    <main id="main" className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#content"
        className="focus-ring fixed left-6 top-6 z-50 -translate-y-28 border border-[var(--accent)] bg-[var(--background)] px-4 py-3 font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--accent)] transition-transform duration-150 focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="container-shell flex min-h-20 items-center justify-between border-b border-[var(--border)] py-5">
        <a href="#main" className="focus-ring text-xl font-black tracking-[-0.06em]">
          ADITYA.M
        </a>
        <div className="flex items-center gap-4">
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {["Experience", "Projects", "Skills", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="ghost-link focus-ring">
                {item}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <section id="content" className="container-shell relative py-24 md:py-32 lg:py-40">
        <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
          Software engineer / Full-stack systems / AI workflows
        </p>
        <div className="mt-7 h-1 w-16 bg-[var(--accent)]" aria-hidden="true" />
        <h1 className="mt-10 max-w-5xl text-[clamp(3.5rem,10vw,7.75rem)] font-black leading-none tracking-[-0.045em]">
          Aditya Mohandas
        </h1>
        <p className="mt-10 max-w-3xl text-xl leading-[1.6] text-[var(--soft-text)] md:text-2xl">
          Software engineer with experience building full-stack platforms, backend APIs, Android workflows, and AI-assisted research systems.
          I focus on measurable outcomes: faster services, reusable interfaces, operational automation, and reliable cloud-backed systems.
        </p>
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
          <a href="/Aditya_Mohandas_Resume.pdf" className="primary-link focus-ring">
            View Resume <span aria-hidden="true">-&gt;</span>
          </a>
          <a href="mailto:adityamohandas.dev@gmail.com" className="outline-button focus-ring">
            Contact Me
          </a>
        </div>
        <p className="pointer-events-none absolute -right-8 bottom-6 hidden text-[12rem] font-black leading-none tracking-[-0.06em] text-[var(--ghost-text)] lg:block">
          01
        </p>
      </section>

      <section aria-label="Career metrics" className="section-rule bg-[var(--muted)]">
        <div className="container-shell grid sm:grid-cols-2 md:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="border-b border-r border-[var(--border)] px-6 py-10 last:border-r-0 md:py-12">
              <p className="text-5xl font-black leading-none tracking-[-0.045em] text-[var(--accent)] md:text-6xl">{value}</p>
              <p className="mt-5 font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--muted-foreground)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section-rule py-24 md:py-32">
        <div className="container-shell">
          <SectionHeading eyebrow="Experience" title="Production work with measurable technical consequences." />
          <div className="mt-16 border-t border-[var(--border)]">
            {experience.map((job, index) => (
              <article key={`${job.company}-${job.role}`} className="group grid gap-8 border-b border-[var(--border)] py-10 lg:grid-cols-[8rem_1fr_20rem] lg:py-14">
                <p className="text-5xl font-black leading-none tracking-[-0.045em] text-[var(--border)] transition-colors duration-150 group-hover:text-[var(--accent)] md:text-6xl">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <p className="font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--accent)]">{job.period}</p>
                  <h3 className="mt-4 text-3xl font-black leading-[1.08] tracking-[-0.035em] md:text-4xl">{job.role}</h3>
                  <p className="mt-4 text-xl text-[var(--soft-text)]">{job.company} / {job.location}</p>
                  <p className="mt-6 max-w-2xl text-lg leading-[1.6] text-[var(--muted-foreground)]">{job.summary}</p>
                </div>
                <ul className="grid gap-4 self-end">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="border-l-2 border-[var(--accent)] pl-4 text-sm leading-[1.6] text-[var(--soft-text)]">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section-rule bg-[var(--muted)] py-24 md:py-32">
        <div className="container-shell">
          <SectionHeading eyebrow="Projects" title="Built around retrieval, operations, and platform scale." />
          <div className="mt-16 grid gap-px bg-[var(--border)] lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.name} className="group bg-[var(--card)] p-7 transition-colors duration-150 hover:bg-[var(--background)] md:p-8">
                <span className="accent-rule" aria-hidden="true" />
                <p className="mt-8 font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--muted-foreground)]">{project.stack}</p>
                <h3 className="mt-8 text-3xl font-black leading-[1.08] tracking-[-0.035em]">{project.name}</h3>
                <p className="mt-6 text-base leading-[1.6] text-[var(--soft-text)]">{project.description}</p>
                <p className="mt-10 border-t border-[var(--border)] pt-5 font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--accent)]">
                  {project.impact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section-rule py-24 md:py-32">
        <div className="container-shell">
          <SectionHeading eyebrow="Skills" title="A stack for shipping, debugging, and automating software." />
          <div className="mt-16 grid gap-px bg-[var(--border)] md:grid-cols-2">
            {skills.map(([category, ...items]) => (
              <div key={category} className="bg-[var(--background)] p-7 md:p-8">
                <h3 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{category}</h3>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                  {items.map((item) => (
                    <span key={item} className="text-lg font-semibold leading-none tracking-[-0.02em] text-[var(--soft-text)]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-rule relative overflow-hidden bg-[var(--inverse-background)] py-24 text-[var(--inverse-foreground)] md:py-32 lg:py-40">
        <div className="container-shell relative z-10 grid gap-12 lg:grid-cols-[7fr_5fr]">
          <div>
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--inverse-muted)]">Contact</p>
            <h2 className="mt-8 text-5xl font-black leading-none tracking-[-0.045em] md:text-7xl">
              Build the next thing.
            </h2>
          </div>
          <div className="self-end">
            <p className="max-w-xl text-xl leading-[1.6] text-[var(--inverse-muted)]">
              I am open to software engineering roles across backend, full-stack, platform, cloud, and AI workflow teams.
            </p>
            <div className="mt-8 grid gap-4">
              <a href="mailto:adityamohandas.dev@gmail.com" className="outline-button focus-ring border-[var(--inverse-foreground)] hover:bg-[var(--inverse-foreground)] hover:text-[var(--inverse-background)]">
                Email
              </a>
                <a
                  href="https://linkedin.com/in/aditya-mohandas"
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button focus-ring border-[var(--inverse-foreground)] hover:bg-[var(--inverse-foreground)] hover:text-[var(--inverse-background)]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/aditya18m"
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button focus-ring border-[var(--inverse-foreground)] hover:bg-[var(--inverse-foreground)] hover:text-[var(--inverse-background)]"
                >
                  GitHub
                </a>
            </div>
          </div>
        </div>
        <p className="pointer-events-none absolute -bottom-8 left-4 text-[10rem] font-black leading-none tracking-[-0.06em] text-[var(--inverse-ghost)] md:text-[18rem]">
          Aditya
        </p>
      </section>
    </main>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="grid gap-7 lg:grid-cols-[5fr_7fr]">
      <div>
        <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{eyebrow}</p>
        <span className="mt-5 block h-1 w-16 bg-[var(--accent)]" aria-hidden="true" />
      </div>
      <h2 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.04em] md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
