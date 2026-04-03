import { ChevronDown } from "lucide-react";
import SchemaOrg from "./SchemaOrg";
import { faqSchema } from "@/lib/schemas";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
}

export default function FAQSection({
  faqs,
  title = "Questions Fréquentes",
}: FAQSectionProps) {
  return (
    <section aria-labelledby="faq-heading">
      <SchemaOrg schema={faqSchema(faqs)} />
      <h2
        id="faq-heading"
        className="text-3xl md:text-4xl font-heading font-bold text-dark mb-10"
      >
        {title}
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details
            key={faq.question}
            open={index === 0}
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_30px_-24px_rgba(15,23,42,0.25)]"
          >
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between p-5 text-left transition-colors hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
              <span className="pr-4 font-semibold text-slate-900">{faq.question}</span>
              <ChevronDown
                className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180 group-open:text-primary"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 leading-relaxed text-gray-600">{faq.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
