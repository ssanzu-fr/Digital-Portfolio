import { createElement } from "react";
import { Cpu, Lightbulb, Target } from "lucide-react";

const interests = [
  {
    icon: Lightbulb,
    title: "Building useful software",
    text: "I like seeing an idea take shape as a real interface. Projects give me a practical way to try a concept, find what is confusing, and improve it.",
  },
  {
    icon: Cpu,
    title: "Understanding the whole computer",
    text: "I’m curious about what happens beyond the screen too. Computer hardware and electronics repair are areas I’d like to explore hands-on.",
  },
  {
    icon: Target,
    title: "Technology with purpose",
    text: "I’m interested in the connection between technology, business, and marketing: how a useful product finds the people who need it.",
  },
];

export const AboutSection = () => (
  <section id="about" className="py-24 sm:py-28 px-4 relative">
    <div className="container mx-auto max-w-6xl">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-3">A little about me</p>
        <h2 className="text-4xl sm:text-5xl font-bold"><span className="text-primary">About Me</span> — learning with curiosity</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          I’m Mark Justine Lusterio, a third-year Computer Science student from Quezon City. I’m still growing my skills, so I use projects to connect what I study with things people can actually use. I ask questions, try things out, and learn from the parts that don’t work the first time.
        </p>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          I’m drawn to both sides of technology: creating software and understanding the machines it runs on. I’m also curious about business and marketing, and how focused work can turn a helpful idea into something people value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {interests.map(({ icon, title, text }, index) => (
          <article key={title} className="rounded-3xl border border-border bg-card p-7 sm:p-8 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 transition-all">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">{createElement(icon, { size: 23 })}</span>
            <p className="mt-7 text-xs uppercase tracking-[0.18em] text-muted-foreground">0{index + 1} · What interests me</p>
            <h3 className="mt-3 text-xl font-semibold">{title}</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
