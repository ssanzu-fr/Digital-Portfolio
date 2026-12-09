import { createElement } from "react";
import { Braces, Code2, Database, PanelsTopLeft } from "lucide-react";

const groups = [
  {
    icon: PanelsTopLeft,
    title: "Frontend development",
    note: "Used in my portfolio and interface practice",
    skills: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"],
  },
  {
    icon: Braces,
    title: "Building app features",
    note: "Practiced in my movie browsing app",
    skills: ["React Router", "React Context", "Hooks", "Local storage", "API requests"],
  },
  {
    icon: Code2,
    title: "Programming foundations",
    note: "Practiced through coursework and small programs",
    skills: ["C", "Python", "JavaScript", "Logic", "Loops and arrays"],
  },
  {
    icon: Database,
    title: "Databases and systems",
    note: "Topics I have studied and continue to practice",
    skills: ["SQL", "Oracle PL/SQL", "Cursors", "Computer systems", "Assembly concepts"],
  },
];

export const SkillsSection = () => (
  <section id="skills" className="py-24 sm:py-28 px-4 relative bg-secondary/45">
    <div className="container mx-auto max-w-6xl">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-3">Skills & tools</p>
        <h2 className="text-4xl sm:text-5xl font-bold">My Skills: <span className="text-primary">a toolkit in progress</span></h2>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">These are the technologies and foundations I’ve encountered in my projects and studies. I’m still learning, and I want to keep improving by applying them to real features.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map(({ icon, title, note, skills }) => (
          <article key={title} className="rounded-3xl border border-border bg-card p-7 sm:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">{createElement(icon, { size: 23 })}</span>
              <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{note}</p></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {skills.map((skill) => <span key={skill} className="rounded-full border border-primary/15 bg-primary/5 px-3.5 py-2 text-sm font-medium text-foreground/85">{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">I describe these as areas I’ve practiced or studied—not expert-level ratings.</p>
    </div>
  </section>
);
