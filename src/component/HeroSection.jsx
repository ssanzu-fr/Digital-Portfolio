import { ArrowDown, ArrowRight, Code2, Compass, MapPin, Sparkles } from "lucide-react";

export const HeroSection = () => (
  <section id="hero" className="relative min-h-[92vh] flex items-center px-4 pt-28 pb-20">
    <div className="container mx-auto max-w-6xl relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div className="text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary mb-7">
            <Sparkles size={16} /> Computer Science student · Year 3
          </div>
          <p className="uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold text-muted-foreground mb-4">A student portfolio · Quezon City</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04]">
            Hi, I’m <span className="text-primary">Mark Justine</span><br />
            <span className="text-gradient">Lusterio.</span>
          </h1>
          <p className="mt-7 text-lg sm:text-xl leading-8 text-muted-foreground max-w-2xl">
            I’m a third-year Computer Science student who learns by building. I’m interested in useful software, the hardware behind computers, and how technology can help a good business idea reach people.
          </p>
          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#projects" className="cosmic-button inline-flex items-center gap-2">Explore my projects <ArrowRight size={17} /></a>
            <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2 font-medium hover:border-primary/50 hover:text-primary transition-colors">Get to know me</a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-9 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-primary" /> Quezon City, Philippines</span>
            <span className="inline-flex items-center gap-2"><Code2 size={16} className="text-primary" /> Learning through projects</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-primary/10 blur-2xl" />
          <div className="relative rounded-[2rem] border border-border bg-card/90 p-7 sm:p-9 shadow-xl shadow-primary/5">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">My learning path</span>
              <span className="h-3 w-3 rounded-full bg-primary shadow-[0_0_14px_rgba(22,129,82,0.55)]" />
            </div>
            <div className="space-y-6 py-7">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Code2 size={21} /></span>
                <div><p className="text-xs uppercase tracking-wider text-muted-foreground">Studying</p><h2 className="mt-1 text-lg font-semibold">Computer Science</h2><p className="mt-1 text-sm text-muted-foreground">Building stronger programming foundations.</p></div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Compass size={21} /></span>
                <div><p className="text-xs uppercase tracking-wider text-muted-foreground">Featured project</p><h2 className="mt-1 text-lg font-semibold">SOXIA</h2><p className="mt-1 text-sm text-muted-foreground">A business discovery experience with browsing and saved favorites.</p></div>
              </div>
            </div>
            <div className="rounded-2xl bg-secondary/75 p-5">
              <p className="text-sm font-semibold">What I’m working toward</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Growing into a capable developer while exploring hardware and entrepreneurial ideas, one focused milestone at a time.</p>
            </div>
            <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground"><span>Curious by nature</span><span>Learning in progress ↗</span></div>
          </div>
        </div>
      </div>
      <a href="#about" className="mt-16 hidden lg:flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"><ArrowDown size={16} /> Scroll to explore</a>
    </div>
  </section>
);
