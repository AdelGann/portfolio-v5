const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "Node.js",
  "n8n",
  "LangChain",
  "OpenAI API",
  "Power Automate",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "RPA",
  "SQL",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-3 pr-3">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="whitespace-nowrap rounded-full border border-border bg-secondary/60 px-4 py-2 text-sm text-muted-foreground"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <div className="marquee-mask pause-on-hover relative flex w-full overflow-hidden py-2">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
