import { MapPin, Phone, Send } from "lucide-react";

export const ContactSection = () => (
  <section id="contact" className="py-24 sm:py-28 px-4 relative bg-secondary/45">
    <div className="container mx-auto max-w-5xl">
      <div className="rounded-[2rem] border border-primary/15 bg-card p-8 sm:p-12 shadow-lg shadow-primary/5">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div className="text-left">
            <p className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-3">Let’s connect</p>
            <h2 className="text-3xl sm:text-4xl font-bold">Have a project idea or advice to share?</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">I’m open to learning from other developers, discussing student projects, and hearing about technology that makes everyday tasks easier.</p>
          </div>
          <a href="tel:09226968532" className="cosmic-button inline-flex items-center justify-center gap-2 whitespace-nowrap"><Phone size={17} /> Call / text me <Send size={15} /></a>
        </div>
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-primary" /> Quezon City, Philippines</span>
          <a href="tel:09226968532" className="inline-flex items-center gap-2 hover:text-primary transition-colors"><Phone size={16} className="text-primary" /> 0922 696 8532</a>
        </div>
      </div>
    </div>
  </section>
);
