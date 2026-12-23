import { Link } from '@/lib/router-compat';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const HeroSection = () => (
  <section className="bg-brand-deep text-brand-deep-foreground pt-32 pb-20 sm:pt-40 sm:pb-28">
    <div className="container-custom px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-3 animate-fade-in-up">
          <p className="text-gold font-body text-sm font-semibold tracking-wide mb-6">Année scolaire 2026–2027</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">Lycée Technique<br className="hidden sm:block" /> Professionnel d’Ina</h1>
          <p className="font-body text-lg text-primary-foreground/80 max-w-xl leading-relaxed mb-6">Un enseignement technique et professionnel qui associe les apprentissages en classe à la pratique des métiers.</p>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-9"><MapPin className="w-4 h-4 shrink-0" /> Ina, Bembéréké — Bénin</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="hero" asChild><Link to="/filieres">Découvrir nos formations <ArrowRight className="w-4 h-4" /></Link></Button>
            <Button variant="heroOutline" asChild><Link to="/contact">Nous contacter</Link></Button>
          </div>
        </div>
        <div className="lg:col-span-2 border border-primary-foreground/15 rounded-xl p-7 sm:p-9">
          <p className="font-body text-xs uppercase tracking-widest text-gold mb-5">LABEI-LTP-INA</p>
          <h2 className="font-display text-2xl font-semibold mb-4">L’établissement</h2>
          <p className="font-body text-primary-foreground/80 leading-relaxed mb-6">Un lycée public mixte, sous la tutelle du Ministère des Enseignements Secondaire, Technique et de la Formation Professionnelle.</p>
          <Link to="/a-propos" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Présentation et galerie <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </div>
  </section>
);
