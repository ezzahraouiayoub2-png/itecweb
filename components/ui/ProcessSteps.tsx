interface Step {
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: Step[];
  title?: string;
}

export default function ProcessSteps({
  steps,
  title = "Notre processus",
}: ProcessStepsProps) {
  return (
    <section aria-labelledby="process-heading">
      <h2
        id="process-heading"
        className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl"
      >
        {title}
      </h2>
      <p className="mb-10 max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg">
        Un process structure, lisible et cadence pour reduire le risque, accelerer les decisions
        et garder l&apos;equipe alignee jusqu&apos;a la mise en production.
      </p>
      <ol className="grid gap-6 md:grid-cols-2">
        {steps.map((step, index) => (
          <li
            key={index}
            className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_50px_-34px_rgba(2,6,23,0.8)] backdrop-blur-sm"
          >
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary/70 via-accent/50 to-transparent"
              aria-hidden="true"
            />
            <div className="mb-4 flex items-center gap-4">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-sm font-bold text-white"
                aria-hidden="true"
              >
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
                  Etape
                </p>
                <h3 className="font-heading text-lg font-bold text-white">{step.title}</h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
