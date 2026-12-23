import { useEffect, useState } from 'react';
import { useSearchParams, useLocation } from '@/lib/router-compat';
import { useContent } from '@/hooks/useContent';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const Galerie = () => {
  const { data: images = [], isLoading, isError, refetch } = useContent('gallery_images');
  const [params, setParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { hash } = useLocation();
  const categories = ['Toutes', ...new Set(images.map(i => i.category).filter(Boolean))];
  const requested = params.get('categorie') || 'Toutes';
  const category = categories.includes(requested) ? requested : 'Toutes';
  const filtered = category === 'Toutes' ? images : images.filter(i => i.category === category);
  const selected = images.find(i => i.id === selectedId);
  useEffect(() => { if (hash.replace('#', '') === 'galerie') document.getElementById('galerie')?.scrollIntoView(); }, [hash]);

  return (
    <section id="galerie" className="section-padding bg-secondary/40 scroll-mt-24">
      <div className="container-custom">
        <h2 className="font-display text-3xl font-bold text-foreground mb-3">Le lycée en images</h2>
        <p className="text-muted-foreground font-body mb-8">Les photos publiées par l’administration : ateliers, infrastructures et activités de l’établissement.</p>
        {isLoading ? <p role="status">Chargement des photos…</p> : isError ? <div role="alert"><p>Impossible de charger les photos.</p><button onClick={() => refetch()} className="text-primary underline mt-3">Réessayer</button></div> : !images.length ? <p className="text-muted-foreground">Aucune image disponible pour le moment.</p> : <>
          <div className="flex flex-wrap gap-2 mb-7" aria-label="Catégories de photos">
            {categories.map(cat => <button key={cat} aria-pressed={category === cat} onClick={() => setParams(prev => { if (cat === 'Toutes') prev.delete('categorie'); else prev.set('categorie', cat); return prev; })} className={`px-4 py-2 rounded-md text-sm ${category === cat ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground border border-border'}`}>{cat}</button>)}
          </div>
          <div className="columns-2 md:columns-3 gap-4">
            {filtered.map(image => <button key={image.id} aria-label={`Agrandir : ${image.title}`} onClick={() => setSelectedId(image.id)} className="block w-full text-left mb-4 break-inside-avoid rounded-lg overflow-hidden bg-card border border-border group">
              <img src={image.image_url} alt={image.title} className="w-full h-auto group-hover:opacity-90 transition-opacity" loading="lazy" />
              <span className="block p-3 text-sm text-foreground">{image.title}</span>
            </button>)}
          </div>
        </>}
      </div>
      <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelectedId(null); }}>
        <DialogContent className="max-w-4xl">
          <DialogTitle>{selected?.title}</DialogTitle>
          <DialogDescription>{selected?.category || 'Photo de l’établissement'}</DialogDescription>
          {selected && <img src={selected.image_url} alt={selected.title} className="max-h-[75vh] mx-auto object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
};
export default Galerie;
