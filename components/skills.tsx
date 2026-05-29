export function Skills() {
  const stack = [
    { label: "Core", items: ["Rust", "TypeScript", "Node.js"] },
    { label: "Frontend", items: ["React", "React Native", "Tailwind"] },
    { label: "Desktop", items: ["Tauri", "CLI tools", "GitHub Actions"] },
    { label: "AI", items: ["Ollama", "Prompt workflows", "Context generation"] },
  ];

  return (
    <section id="stack" className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            Stack
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {stack.map((group) => (
            <div
              key={group.label}
              className="bg-card border border-border rounded-lg p-3 sm:p-4"
            >
              <div className="font-mono text-[10px] sm:text-xs text-accent mb-2">
                {group.label}
              </div>
              <div className="flex flex-wrap gap-1">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[10px] sm:text-xs px-1.5 py-0.5 bg-muted rounded border border-border text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
