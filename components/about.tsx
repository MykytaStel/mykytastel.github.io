export function About() {
  return (
    <section id="about" className="py-10 sm:py-14 bg-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            About
          </h2>
        </div>

        <div className="max-w-xl space-y-3 text-sm text-muted-foreground leading-relaxed">
          <p>
            {`I'm Mykyta, a developer from Ukraine. Started with React and React Native, now building more with Rust and CLI tools.`}
          </p>
          <p>
            {`I like small, practical tools that solve specific problems. Currently focused on developer workflows and local-first AI.`}
          </p>
        </div>
      </div>
    </section>
  );
}
