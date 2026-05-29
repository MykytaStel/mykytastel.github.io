export function Principles() {
  const principles = [
    {
      title: "Local-first",
      text: "Tools run on your machine. Your code stays yours.",
    },
    {
      title: "Evidence-based",
      text: "Outputs point to files, lines, and reproducible signals.",
    },
    {
      title: "AI as tool",
      text: "AI helps with context, not decisions. You stay in control.",
    },
  ];

  return (
    <section id="principles" className="py-10 sm:py-14 bg-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            How I build
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {principles.map((p) => (
            <div
              key={p.title}
              className="bg-card border border-border rounded-lg p-3 sm:p-4"
            >
              <h3 className="font-medium text-foreground text-sm mb-1">
                {p.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
