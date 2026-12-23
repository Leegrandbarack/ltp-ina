import { Link } from '@/lib/router-compat';
import { ArrowRight } from 'lucide-react';

export const AboutPreview = () => (
  <section className="section-padding border-b border-border">
    <div className="container-custom grid md:grid-cols-2 gap-6 md:gap-14 items-center">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Apprendre un métier,<br />construire son parcours</h2>
      <div>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">Les parcours CAP et les filières spécifiques permettent d’acquérir des savoir-faire dans les domaines tertiaires, industriels et du bâtiment.</p>
        <Link to="/a-propos" className="inline-flex items-center gap-2 text-primary font-semibold text-sm">Découvrir l’établissement <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  </section>
);
