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
        className="text-3xl md:text-4xl font-heading font-bold text-dark mb-10"
      >
        {title}
      </h2>
      <ol className="grid gap-6 md:grid-cols-2">
        {steps.map((step, index) => (
          <li key={index} className="relative bg-white border border-slate-200/70 rounded-2xl p-6 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.35)]">
            <div className="flex items-center gap-4 mb-3">
              <span
                className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white text-sm font-bold"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="text-lg font-heading font-bold text-dark">
                {step.title}
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
