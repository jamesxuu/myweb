// Drop this file in a Next.js App Router project (e.g., the Nim template) at `app/page.tsx`.
// TailwindCSS classes are used for styling; no extra deps. Edit the DATA section only.

export default function Home() {
  // =====================
  // ====== DATA =========
  // =====================
  const NAME = "Zhaochen (James) Xu"; // <- edit if needed
  const TAGLINE = "Robotics PhD • Robophysics • Locomotion & Soft Robotics"; // one-line value prop
  const LOCATION = "Atlanta, GA";
  const EMAIL = "your.email@gatech.edu"; // TODO: replace
  const PHOTO_URL = "/me.jpg"; // 👉 put a square headshot at /public/me.jpg (e.g., 800x800)

  const LINKS = {
    linkedin: "https://www.linkedin.com/in/zhaochen-xu-james/",
    scholar: "https://scholar.google.com/citations?user=6tmR47MAAAAJ&hl=en",
    lab: "https://crablab.gatech.edu/",
    cv: "/cv.pdf", // TIP: add your PDF to /public/cv.pdf
    github: "https://github.com/your-username", // TODO
  };

  // --- Schools (edit freely) ---
  const SCHOOLS = [
    { name: "Georgia Institute of Technology", program: "Ph.D., Quantitative Biosciences / Robotics focus", years: "2024–present" },
    { name: "(Add previous school)", program: "(e.g., B.S. / M.S., Major)", years: "(years)" },
  ];

  // --- Outreach (placeholders for now) ---
  const OUTREACH = [
    { title: "Robophysics Workshop", venue: "—", year: "—" },
    { title: "Atlanta Zoo", venue: "Demo/Outreach", year: "—" },
    { title: "Atlanta Science Festival", venue: "—", year: "—" },
    { title: "ICRA MI Workshop", venue: "—", year: "—" },
  ];

  // --- Mentorship (placeholders) ---
  const MENTORSHIP = [
    { name: "Patrick", field: "Physics", note: "—" },
    { name: "Sara", field: "Aerospace", note: "—" },
    { name: "Sabrina", field: "High School", note: "—" },
    { name: "Andrea", field: "Physics", note: "—" },
    // { name: "(Add mentee)", field: "(Field)", note: "哥大 master x3?" },
  ];

  // --- Highlight projects (now with video/GIF support) ---
  const HIGHLIGHTS = [
    {
      title: "Surface locomotion robot",
      summary: "Robophysical model validates RFT predictions at the water surface; demo video & figures.",
      links: { page: "/research/surface-swimmer" },
      status: "In‑progress",
      tags: ["robophysics", "RFT", "surface"],
      media: { type: "video", src: "/media/surface-swimmer.mp4", poster: "/media/surface-swimmer.jpg" }, // drop files in /public/media
    },
    {
      title: "Centipede amphibious robot",
      summary: "Undulatory propulsion across water/land with geometry‑tuned appendages; code & datasets.",
      links: { page: "/research/amphibious-centipede" },
      status: "Preprint",
      tags: ["centipede", "soft", "appendages"],
      media: { type: "gif", src: "/media/centipede.gif" },
    },
    {
      title: "Probabilistic feedback control",
      summary: "Project page for arXiv paper with 14 figures, summary video, and BibTeX.",
      links: { page: "/research/prob‑feedback" },
      status: "Published",
      tags: ["control", "multi‑legged"],
      media: { type: "image", src: "/media/prob-feedback.jpg" },
    },
  ];

  return (
    <main className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      {/* Page-level micro-animations (no extra deps) */}
      <style jsx global>{`
        @media (prefers-reduced-motion: no-preference) {
          .anim-fade { opacity: 0; transform: translateY(6px); animation: fadeInUp .6s ease .05s forwards; }
          .anim-pop { opacity: 0; transform: scale(.98); animation: popIn .5s ease .1s forwards; }
        }
        @keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { to { opacity: 1; transform: scale(1); } }
      `}</style>

      {/* Skip link for a11y */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 px-3 py-2 rounded"
      >
        Skip to content
      </a>

      {/* Header */}
      <header className="border-b border-neutral-200/70 dark:border-neutral-800/70">
        <div className="mx-auto max-w-5xl px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar replaced with real photo slot */}
            <img
              src={PHOTO_URL}
              alt={`${NAME} portrait`}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-neutral-200 dark:ring-neutral-800 shadow-sm"
            />
            <div className="leading-tight">
              <h1 className="text-xl font-semibold tracking-tight">{NAME}</h1>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{LOCATION}</p>
            </div>
          </div>
          <nav className="hidden sm:flex gap-4 text-sm text-neutral-700 dark:text-neutral-300">
            <a className="hover:underline" href="#research">Research</a>
            <a className="hover:underline" href="#publications">Publications</a>
            <a className="hover:underline" href="#notes">Notes</a>
            <a className="hover:underline" href="#schools">Schools</a>
            <a className="hover:underline" href="#outreach">Outreach</a>
            <a className="hover:underline" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero with photo on the right */}
      <section className="mx-auto max-w-5xl px-4 py-14" id="content">
        <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-center">
          <div className="anim-fade">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              Robotics PhD exploring the physics of locomotion
            </h2>
            <p className="mt-4 text-lg text-neutral-700 dark:text-neutral-300">
              {TAGLINE}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <LinkChip href={LINKS.linkedin} label="LinkedIn" />
              <LinkChip href={LINKS.scholar} label="Google Scholar" />
              <LinkChip href={LINKS.lab} label="CrabLab @ Georgia Tech" />
              <LinkChip href={LINKS.cv} label="CV (PDF)" />
              <LinkChip href={LINKS.github} label="GitHub" />
            </div>
            <div className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
              <p>
                I build robophysical models and data‑driven tools to understand and improve multi‑legged and
                undulatory motion across complex media (water, granular, frictional surfaces).
              </p>
            </div>
          </div>

          {/* Headshot card */}
          <aside className="anim-pop rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 bg-neutral-50/60 dark:bg-neutral-900/40">
            <div className="aspect-square w-full overflow-hidden rounded-xl">
              <img src={PHOTO_URL} alt={`${NAME} portrait large`} className="h-full w-full object-cover" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Tag>Georgia Tech</Tag>
              <Tag>CrabLab</Tag>
              <Tag>Robophysics</Tag>
            </div>
          </aside>
        </div>
      </section>

      {/* Highlights (Projects) with media */}
      <section id="research" className="mx-auto max-w-5xl px-4 py-10 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <div className="flex items-end justify-between mb-6">
          <h3 className="text-2xl font-semibold tracking-tight">Highlights</h3>
          <a href="/research" className="text-sm text-neutral-600 dark:text-neutral-400 hover:underline">View all</a>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {HIGHLIGHTS.map((h) => (
            <article key={h.title} className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white/60 dark:bg-neutral-950/40 hover:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.25)] transition-[box-shadow,transform] hover:-translate-y-0.5 anim-pop">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-neutral-200/60 dark:border-neutral-800/60 bg-neutral-100 dark:bg-neutral-900">
                <ProjectMedia media={h.media} />
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <StatusDot status={h.status} />
                <span>{h.status}</span>
              </div>
              <h4 className="mt-1.5 text-lg font-semibold group-hover:underline">
                <a href={h.links.page}>{h.title}</a>
              </h4>
              <p className="mt-1.5 text-sm text-neutral-700 dark:text-neutral-300">{h.summary}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {h.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Selected Publications */}
      <section id="publications" className="mx-auto max-w-5xl px-4 py-10 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <div className="flex items-end justify-between mb-6">
          <h3 className="text-2xl font-semibold tracking-tight">Selected publications</h3>
          <a href="/publications" className="text-sm text-neutral-600 dark:text-neutral-400 hover:underline">Full list</a>
        </div>
        <ul className="space-y-4">
          <li className="text-sm leading-relaxed">
            <span className="font-medium">Xu, Z.</span> et al. "Probabilistic approach to feedback control enhances multi‑legged locomotion on rugged landscapes." <em>arXiv</em>, 2025. <a className="underline" href="/research/prob‑feedback">Project</a>
          </li>
          <li className="text-sm leading-relaxed opacity-80">(Add more once BibTeX is wired — for now keep 1–3 representative items.)</li>
        </ul>
      </section>

      {/* Notes teaser */}
      <section id="notes" className="mx-auto max-w-5xl px-4 py-10 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <div className="flex items-end justify-between mb-6">
          <h3 className="text-2xl font-semibold tracking-tight">Notes</h3>
          <a href="/notes" className="text-sm text-neutral-600 dark:text-neutral-400 hover:underline">All notes</a>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 bg-neutral-50/60 dark:bg-neutral-900/40 text-sm text-neutral-700 dark:text-neutral-300 anim-fade">
          Short write‑ups on experiments, code snippets, and results. (MDX supported.)
        </div>
      </section>

      {/* Schools */}
      <section id="schools" className="mx-auto max-w-5xl px-4 py-10 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <h3 className="text-2xl font-semibold tracking-tight mb-4">Schools</h3>
        <ul className="grid sm:grid-cols-2 gap-3">
          {SCHOOLS.map((s) => (
            <li key={s.name} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white/60 dark:bg-neutral-950/40">
              <div className="text-sm font-medium">{s.name}</div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400">{s.program} • {s.years}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* Outreach */}
      <section id="outreach" className="mx-auto max-w-5xl px-4 py-10 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <h3 className="text-2xl font-semibold tracking-tight mb-4">Outreach</h3>
        <ul className="grid sm:grid-cols-2 gap-3">
          {OUTREACH.map((o) => (
            <li key={o.title} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white/60 dark:bg-neutral-950/40">
              <div className="text-sm font-medium">{o.title}</div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400">{o.venue} {o.year !== "—" && `• ${o.year}`}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* Mentorship */}
      <section id="mentorship" className="mx-auto max-w-5xl px-4 py-10 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <h3 className="text-2xl font-semibold tracking-tight mb-4">Mentorship</h3>
        <ul className="grid sm:grid-cols-2 gap-3">
          {MENTORSHIP.map((m) => (
            <li key={m.name} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white/60 dark:bg-neutral-950/40">
              <div className="text-sm font-medium">{m.name}</div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400">{m.field}{m.note !== "—" && ` • ${m.note}`}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-4 py-12 border-t border-neutral-200/70 dark:border-neutral-800/70">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 bg-neutral-50/60 dark:bg-neutral-900/40 anim-fade">
          <h3 className="text-2xl font-semibold tracking-tight">Get in touch</h3>
          <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
            Collaboration, media, or mentoring inquiries welcome.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <LinkButton href={`mailto:${EMAIL}`}>Email</LinkButton>
            <LinkButton href={LINKS.linkedin}>LinkedIn</LinkButton>
            <LinkButton href={LINKS.scholar}>Google Scholar</LinkButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {NAME}. Built with Next.js + Tailwind. Respecting prefers‑reduced‑motion.
      </footer>
    </main>
  );
}

// ============== UI Bits (local, no deps) ==============
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-300 dark:border-neutral-700 px-2 py-0.5 text-xs text-neutral-700 dark:text-neutral-300 bg-white/70 dark:bg-neutral-900/50">
      {children}
    </span>
  );
}

function LinkChip({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1 rounded-full border border-neutral-300 dark:border-neutral-700 px-3 py-1 text-xs hover:-translate-y-0.5 transition-transform"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" aria-hidden />
      {label}
    </a>
  );
}

function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center rounded-lg border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-sm hover:-translate-y-0.5 transition-transform"
    >
      {children}
    </a>
  );
}

function StatusDot({ status }: { status: string }) {
  const color = status.includes("Publish") ? "bg-emerald-500" : status.includes("progress") ? "bg-amber-500" : "bg-neutral-400";
  return <span className={`h-2 w-2 rounded-full ${color}`} aria-hidden />;
}

// Media renderer for project cards (video/GIF/image)
function ProjectMedia({ media }: { media?: { type: string; src: string; poster?: string } }) {
  if (!media) return null;
  if (media.type === "video") {
    return (
      <video className="h-full w-full object-cover" src={media.src} poster={media.poster} autoPlay loop muted playsInline />
    );
  }
  if (media.type === "gif" || media.type === "image") {
    return <img className="h-full w-full object-cover" src={media.src} alt="project media" />;
  }
  return null;
}
