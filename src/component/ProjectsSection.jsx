import { createElement } from "react";
import { Coffee, Film, PanelsTopLeft, Store, Terminal } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "SOXIA",
    type: "Featured school project",
    icon: Store,
    tone: "from-emerald-900 via-green-800 to-lime-700",
    description: "SOXIA is a business discovery platform. People can browse local businesses, save favorites to their profile, and explore how a business can be listed on the platform.",
    focus: "The project got me thinking about clear navigation, useful profiles, and connecting customers with local businesses.",
    tags: ["Business discovery", "Browse listings", "Saved favorites", "Business profiles"],
  },
  {
    number: "02",
    title: "Movie App",
    type: "Frontend practice project",
    icon: Film,
    tone: "from-slate-950 via-slate-800 to-emerald-900",
    description: "A small movie browser that loads popular films, lets people search the catalog, and keeps a favorites page for the titles they choose.",
    focus: "I practiced moving between pages, sharing app state, saving favorites in the browser, and requesting movie data from an API.",
    tags: ["React", "JavaScript", "React Router", "Context API", "Local storage", "Movie API"],
  },
  {
    number: "03",
    title: "C Programming Exercises",
    type: "Coursework practice",
    icon: Terminal,
    tone: "from-slate-950 via-emerald-950 to-teal-800",
    description: "A collection of small C programs, including exercises with arrays, interest calculations, a simple banking flow, and a number-guessing game.",
    focus: "I practiced breaking a task into steps, using conditions and loops, and translating simple problem rules into code.",
    tags: ["C", "Arrays", "Conditions", "Loops", "Console programs"],
  },
  {
    number: "04",
    title: "Seasonal Coffee Page",
    type: "UI practice project",
    icon: Coffee,
    tone: "from-amber-950 via-emerald-900 to-green-700",
    description: "A coffee campaign page prototype with a brand-style header, a large seasonal hero image, and a grid for featured promotions.",
    focus: "This practice build helped me explore reusable page sections, image-led layouts, and styling a branded landing page.",
    tags: ["React", "TypeScript", "Vite", "CSS", "Reusable components"],
  },
  {
    number: "05",
    title: "My Digital Portfolio",
    type: "Personal project · in progress",
    icon: PanelsTopLeft,
    tone: "from-green-950 via-emerald-800 to-teal-600",
    description: "This site brings my background, skills, project work, milestones, and learning goals together in one place.",
    focus: "I’m practicing component-based UI, responsive layouts, accessible navigation, and a green visual theme while documenting my progress.",
    tags: ["React", "Vite", "Tailwind CSS", "Lucide icons", "Responsive UI"],
  },
];

export const ProjectsSection = () => (
  <section id="projects" className="py-24 sm:py-28 px-4 relative">
    <div className="container mx-auto max-w-6xl">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-3">Selected work</p>
        <h2 className="text-4xl sm:text-5xl font-bold">My <span className="text-primary">School Projects</span></h2>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">SOXIA is my featured school project. I’ve also included real practice builds from my workspace so you can see the technologies I’ve been exploring.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {projects.map(({ number, title, type, icon, tone, description, focus, tags }) => (
          <article key={title} className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-shadow">
            <div className={`relative flex min-h-44 items-end overflow-hidden bg-gradient-to-br ${tone} p-7 sm:p-9`}>
              <div className="absolute -right-8 -top-14 h-52 w-52 rounded-full border border-white/15" />
              <div className="absolute right-8 top-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-sm">{createElement(icon, { size: 30 })}</div>
              <div className="relative text-left text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">Project {number} · {type}</p>
                <h3 className="mt-2 text-3xl sm:text-4xl font-bold">{title}</h3>
              </div>
            </div>
            <div className="p-7 sm:p-8 text-left">
              <p className="text-base leading-7 text-foreground/90">{description}</p>
              <div className="mt-5 rounded-2xl bg-secondary/70 p-5">
                <p className="text-xs uppercase tracking-[0.16em] font-semibold text-primary">What I practiced / explored</p>
                <p className="mt-2 leading-7 text-muted-foreground">{focus}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => <span key={tag} className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">{tag}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">SOXIA is shown as my school project; the other entries are practice or personal builds.</p>
    </div>
  </section>
);
