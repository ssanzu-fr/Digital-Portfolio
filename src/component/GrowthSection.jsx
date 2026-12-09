import { createElement } from "react";
import { Award, BookOpen, CheckCircle2, Compass, Flag, Wrench } from "lucide-react";

const milestones = [
  {
    icon: BookOpen,
    title: "Third-year Computer Science student",
    text: "I’m continuing my degree and strengthening my understanding of programming, databases, systems, and software development.",
    tag: "Education · In progress",
  },
  {
    icon: CheckCircle2,
    title: "Turning lessons into working builds",
    text: "My practice work includes a movie browser with search and favorites, a seasonal landing page prototype, and this portfolio.",
    tag: "Project practice",
  },
  {
    icon: Award,
    title: "SOXIA as my featured school project",
    text: "I’m documenting SOXIA as my main school project and thinking through the experience of browsing businesses and saving favorites.",
    tag: "Featured project",
  },
];

const nextSteps = [
  { icon: BookOpen, title: "Strengthen my foundations", text: "Keep practicing programming logic, data handling, and the Computer Science concepts from my classes." },
  { icon: CheckCircle2, title: "Finish and document projects", text: "Improve SOXIA, capture clear project evidence, and explain what I contributed and learned." },
  { icon: Wrench, title: "Explore beyond the screen", text: "Learn computer hardware basics and electronics troubleshooting through safe, hands-on practice." },
  { icon: Compass, title: "Connect tech with business", text: "Explore how people discover useful products and how a focused idea can grow into a real service." },
];

export const GrowthSection = () => (
  <>
    <section id="achievements" className="py-24 sm:py-28 px-4 relative bg-secondary/45">
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-3">Progress so far</p>
          <h2 className="text-4xl sm:text-5xl font-bold">My <span className="text-primary">Achievements</span></h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">I’m still a student, so I’m sharing real milestones and project progress instead of claiming awards or experience I don’t have yet.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {milestones.map(({ icon, title, text, tag }) => (
            <article key={title} className="rounded-3xl border border-border bg-card p-7 sm:p-8 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">{createElement(icon, { size: 23 })}</span>
              <p className="mt-7 text-xs uppercase tracking-[0.16em] font-semibold text-primary">{tag}</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug">{title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="learning-goal" className="py-24 sm:py-28 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
          <div className="text-left lg:sticky lg:top-28">
            <p className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-3">Where I’m going next</p>
            <h2 className="text-4xl sm:text-5xl font-bold">My <span className="text-primary">Learning Goal</span></h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">My goal is to become a capable, well-rounded technologist: someone who can understand a problem, build a useful solution, and explain why it matters.</p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">I want to keep a strong Computer Science foundation while exploring computer hardware and the business side of technology. To make progress, I’m aiming for one clear project milestone at a time.</p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"><Flag size={16} /> Focused progress, one step at a time</div>
          </div>
          <div className="space-y-4">
            {nextSteps.map(({ icon, title, text }, index) => (
              <article key={title} className="flex gap-5 rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-sm">
                <div className="flex flex-col items-center gap-2">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">{createElement(icon, { size: 21 })}</span>
                  <span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span>
                </div>
                <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);
