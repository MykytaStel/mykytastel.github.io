import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <section id="products" className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            Projects
          </h2>
        </div>

        <div className="space-y-4">
          {/* RepoPilot - Main Project */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-muted/30 border-b border-border">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground text-sm sm:text-base">RepoPilot</h3>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 border border-green-500/20">
                  active
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground hidden sm:block">
                open-source
              </span>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                A Rust CLI that scans repositories locally. Detects architecture risks, generates AI-ready context, outputs CI reports. No source code leaves your machine.
              </p>

              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1">
                {[
                  "Runs locally, no cloud",
                  "Rust-based, fast",
                  "Architecture risk detection",
                  "SARIF, JSON, Markdown output",
                  "Works before AI coding",
                  "CI/CD friendly",
                ].map((point, i) => (
                  <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="text-accent">-</span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Rust", "CLI", "SARIF", "Local-first"].map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] px-1.5 py-0.5 bg-muted rounded border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 pt-1">
                <Button asChild size="sm" className="gap-1.5 font-mono text-xs h-7">
                  <a href="https://github.com/MykytaStel/repopilot" target="_blank" rel="noopener noreferrer">
                    <Github className="h-3 w-3" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* RepoDesk - WIP */}
          <div className="bg-card border border-border rounded-lg overflow-hidden opacity-80">
            <div className="flex items-center justify-between px-4 py-2.5 bg-muted/30 border-b border-border">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground text-sm sm:text-base">RepoDesk</h3>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                  wip
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground hidden sm:block">
                early stage
              </span>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                A desktop app for managing developer tools, local AI, and coding agents from one place. Built with Tauri 2, Rust core, React frontend.
              </p>

              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1">
                {[
                  "Tauri 2 desktop app",
                  "Rust + React + TypeScript",
                  "SQLite, Ollama support",
                  "Local-first by default",
                ].map((point, i) => (
                  <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="text-accent">-</span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Rust", "Tauri", "React", "SQLite"].map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] px-1.5 py-0.5 bg-muted rounded border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 pt-1">
                <Button asChild variant="outline" size="sm" className="gap-1.5 font-mono text-xs h-7" disabled>
                  <span>
                    <ExternalLink className="h-3 w-3" />
                    Coming soon
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
