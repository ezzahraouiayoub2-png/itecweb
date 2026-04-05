"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { trackFormSubmission } from "@/components/analytics/gtag";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkopqqae";

const projectLabels: Record<string, string> = {
  "site-web": "Creation de site web",
  saas: "Developpement SaaS",
  crm: "CRM sur mesure",
  marketing: "Marketing digital (SEO/SEA)",
  design: "Design graphique",
  autre: "Autre",
};

const budgetLabels: Record<string, string> = {
  "moins-5000": "Moins de 5 000 MAD",
  "5000-15000": "5 000 - 15 000 MAD",
  "15000-50000": "15 000 - 50 000 MAD",
  "plus-50000": "Plus de 50 000 MAD",
  "a-definir": "A definir ensemble",
};

const deadlineLabels: Record<string, string> = {
  urgent: "Urgent (moins de 2 semaines)",
  "1-mois": "Dans le mois",
  "2-3-mois": "2 a 3 mois",
  flexible: "Flexible",
};

const contactSchema = z.object({
  prenom: z.string().min(2, "Prénom requis (2 caractères minimum)"),
  nom: z.string().min(2, "Nom requis (2 caractères minimum)"),
  email: z.string().email("Adresse email invalide"),
  telephone: z.string().optional(),
  typeProjet: z.enum(["site-web", "saas", "crm", "marketing", "design", "autre"], {
    required_error: "Veuillez sélectionner un type de projet",
  }),
  budget: z.enum(["moins-5000", "5000-15000", "15000-50000", "plus-50000", "a-definir"], {
    required_error: "Veuillez sélectionner un budget",
  }),
  delai: z.enum(["urgent", "1-mois", "2-3-mois", "flexible"], {
    required_error: "Veuillez sélectionner un délai",
  }),
  message: z.string().min(20, "Message trop court (20 caractères minimum)"),
  company: z.string().max(0).optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormData) {
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: `${data.prenom} ${data.nom}`.trim(),
          email: data.email,
          telephone: data.telephone || "Non renseigne",
          typeProjet: projectLabels[data.typeProjet],
          budget: budgetLabels[data.budget],
          delai: deadlineLabels[data.delai],
          message: data.message,
          source: "Website Contact Form",
          _subject: `Nouveau lead - ${projectLabels[data.typeProjet]}`,
          _gotcha: data.company || "",
        }),
      });
      if (res.ok) {
        setStatus("success");
        trackFormSubmission("success", "contact_form");
        reset();
      } else {
        setStatus("error");
        trackFormSubmission("error", "contact_form");
      }
    } catch {
      setStatus("error");
      trackFormSubmission("error", "contact_form");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
          <CheckCircle className="w-8 h-8 text-green-600" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-heading font-bold text-dark">
          Message envoyé !
        </h3>
        <p className="text-gray-600 max-w-sm">
          Merci pour votre message. Notre équipe vous répondra sous 24h.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-primary mt-4"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register("company")}
      />

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="prenom" className="block text-sm font-semibold text-gray-700 mb-1">
            Prénom <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="prenom"
            type="text"
            autoComplete="given-name"
            placeholder="Votre prénom"
            className={`w-full px-4 py-3 rounded-xl border text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors ${
              errors.prenom ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
            }`}
            {...register("prenom")}
          />
          {errors.prenom && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" aria-hidden="true" />
              {errors.prenom.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="nom" className="block text-sm font-semibold text-gray-700 mb-1">
            Nom <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="nom"
            type="text"
            autoComplete="family-name"
            placeholder="Votre nom"
            className={`w-full px-4 py-3 rounded-xl border text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors ${
              errors.nom ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
            }`}
            {...register("nom")}
          />
          {errors.nom && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" aria-hidden="true" />
              {errors.nom.message}
            </p>
          )}
        </div>
      </div>

      {/* Email + Phone row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
            Email <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="votre@email.com"
            className={`w-full px-4 py-3 rounded-xl border text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors ${
              errors.email ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
            }`}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" aria-hidden="true" />
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="telephone" className="block text-sm font-semibold text-gray-700 mb-1">
            Téléphone <span className="text-gray-400 font-normal">(optionnel)</span>
          </label>
          <input
            id="telephone"
            type="tel"
            autoComplete="tel"
            placeholder="+212 6 XX XX XX XX"
            className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-slate-50/50 text-slate-900 placeholder-slate-400 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors"
            {...register("telephone")}
          />
        </div>
      </div>

      {/* Type de projet */}
      <div>
        <label htmlFor="typeProjet" className="block text-sm font-semibold text-gray-700 mb-1">
          Type de projet <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <select
          id="typeProjet"
          className={`w-full px-4 py-3 rounded-xl border text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors ${
            errors.typeProjet ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
          }`}
          {...register("typeProjet")}
        >
          <option value="">Sélectionner un type</option>
          <option value="site-web">Création de site web</option>
          <option value="saas">Développement SaaS</option>
          <option value="crm">CRM sur mesure</option>
          <option value="marketing">Marketing digital (SEO/SEA)</option>
          <option value="design">Design graphique</option>
          <option value="autre">Autre</option>
        </select>
        {errors.typeProjet && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" aria-hidden="true" />
            {errors.typeProjet.message}
          </p>
        )}
      </div>

      {/* Budget + Délai row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-1">
            Budget estimé <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="budget"
            className={`w-full px-4 py-3 rounded-xl border text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors ${
              errors.budget ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
            }`}
            {...register("budget")}
          >
            <option value="">Sélectionner un budget</option>
            <option value="moins-5000">Moins de 5 000 MAD</option>
            <option value="5000-15000">5 000 – 15 000 MAD</option>
            <option value="15000-50000">15 000 – 50 000 MAD</option>
            <option value="plus-50000">Plus de 50 000 MAD</option>
            <option value="a-definir">À définir ensemble</option>
          </select>
          {errors.budget && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" aria-hidden="true" />
              {errors.budget.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="delai" className="block text-sm font-semibold text-gray-700 mb-1">
            Délai souhaité <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="delai"
            className={`w-full px-4 py-3 rounded-xl border text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors ${
              errors.delai ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
            }`}
            {...register("delai")}
          >
            <option value="">Sélectionner un délai</option>
            <option value="urgent">Urgent (moins de 2 semaines)</option>
            <option value="1-mois">Dans le mois</option>
            <option value="2-3-mois">2 à 3 mois</option>
            <option value="flexible">Flexible</option>
          </select>
          {errors.delai && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" aria-hidden="true" />
              {errors.delai.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
          Décrivez votre projet <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Décrivez votre projet, vos objectifs et vos besoins spécifiques..."
          className={`w-full px-4 py-3 rounded-xl border text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors resize-none ${
            errors.message ? "border-red-400 bg-red-50" : "border-slate-200/80 bg-slate-50/50 hover:border-slate-300"
          }`}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" aria-hidden="true" />
            {errors.message.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 text-lg min-h-[56px]"
        aria-label="Envoyer le formulaire de contact"
      >
        {isSubmitting ? (
          <>
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" aria-hidden="true" />
            Obtenir mon audit gratuit
          </>
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        En soumettant ce formulaire, vous acceptez notre{" "}
        <a href="/politique-de-confidentialite" className="text-primary hover:underline">
          politique de confidentialité
        </a>
        . Réponse garantie sous 24h.
      </p>
    </form>
  );
}
