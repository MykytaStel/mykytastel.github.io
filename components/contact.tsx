import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            Get in touch
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Open to conversations about developer tools, Rust, or collaboration.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" className="gap-1.5 font-mono text-xs h-8">
            <a href="mailto:nikitastelmashenko@gmail.com">
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </Button>
          <Button asChild variant="outline" size="sm" className="gap-1.5 font-mono text-xs h-8">
            <a href="https://github.com/MykytaStel" target="_blank" rel="noopener noreferrer">
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </Button>
          <Button asChild variant="outline" size="sm" className="gap-1.5 font-mono text-xs h-8">
            <a href="https://linkedin.com/in/mykyta-stel" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
