"use client";

import { ArrowRight, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="pt-20 sm:pt-24 pb-12 sm:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-8 lg:gap-12 items-start">
          {/* Left: Identity */}
          <div className="space-y-4">
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                Mykyta Stel
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                Building local-first developer tools
              </p>
              <p className="font-mono text-[10px] sm:text-xs text-muted-foreground/60 mt-1">
                Ukraine
              </p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              I build CLI tools that help developers audit repositories and work with AI without uploading source code anywhere.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-2 pt-2">
              <Button asChild size="sm" className="gap-1.5 font-mono text-xs h-8">
                <a href="#products">
                  View RepoPilot
                  <ArrowRight className="h-3 w-3" />
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="gap-1.5 font-mono text-xs h-8">
                <a href="mailto:nikitastelmashenko@gmail.com">
                  <Mail className="h-3 w-3" />
                  Email
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="gap-1.5 font-mono text-xs h-8">
                <a href="https://github.com/MykytaStel" target="_blank" rel="noopener noreferrer">
                  <Github className="h-3 w-3" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Terminal Preview */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
              </div>
              <span className="text-[10px] text-muted-foreground font-mono">terminal</span>
            </div>
            <div className="p-3 font-mono text-[11px] sm:text-xs space-y-1.5">
              <div className="text-muted-foreground">
                <span className="text-accent">$</span> repopilot scan .
              </div>
              <div className="pl-2 text-muted-foreground/70 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-green-500">ok</span>
                  <span>scanned locally</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-green-500">ok</span>
                  <span>risks detected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-green-500">ok</span>
                  <span>context generated</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-green-500">ok</span>
                  <span>no upload</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
