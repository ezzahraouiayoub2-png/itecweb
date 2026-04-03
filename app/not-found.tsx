import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-light flex items-center">
      <div className="container-max text-center py-20">
        <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">Erreur 404</p>
        <h1 className="text-4xl md:text-5xl font-heading font-black text-dark mb-4">
          Page introuvable
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto mb-8">
          La page que vous cherchez n'existe pas ou a été déplacée. Revenez à l'accueil ou contactez-nous pour obtenir de l'aide.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/" className="btn-primary">
            Retour à l'accueil
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contacter I TEC WEB
          </Link>
        </div>
      </div>
    </div>
  );
}
