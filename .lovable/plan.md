# Harmoniser le site avec le logo de l’établissement

## Objectif
Remplacer la dominante bleue de LABEI-LTP-INA par une identité fidèle au logo fourni, sans changer les contenus, les pages ni le fonctionnement de l’administration.

## Direction visuelle
Le logo transmis associe principalement le vert, le jaune et le rouge, avec du blanc et des éléments gris sombre. La palette actuelle du site utilise encore le bleu comme couleur principale, notamment pour les grands fonds, les boutons et les liens.

Palette proposée, adaptée à l’écran à partir du logo — ces valeurs ne sont pas présentées comme des références officielles :
- Vert institutionnel `#008638` : identité principale, boutons, liens et repères de navigation.
- Vert profond `#07552D` : grands fonds de l’accueil et du pied de page, avec du texte blanc lisible.
- Jaune `#F5E500` : touches d’accent, détails et mise en valeur du libellé de l’année scolaire ; texte sombre sur fond jaune.
- Rouge `#D92323` : touches ponctuelles et messages d’erreur, sans en faire une couleur dominante.
- Blanc `#FFFFFF`, gris clair `#F5F6F3` et gris sombre `#292D29` : fonds et textes.

Le vert portera l’identité du site. Le jaune et le rouge resteront mesurés pour éviter un rendu chargé. Le bleu foncé présent dans quelques détails du logo restera dans l’image originale, mais ne servira plus de couleur dominante du site.

## Étapes
1. **Intégrer le vrai logo**
   - Utiliser l’image fournie sans la redessiner, la déformer ni supprimer des éléments.
   - Remplacer les symboles génériques actuels dans l’en-tête, le pied de page, la connexion et l’en-tête administratif.
   - Présenter l’image sur un fond blanc, avec une taille adaptée pour ne pas encombrer la navigation sur téléphone.
   - Créer l’icône de l’onglet à partir de ce même logo, avec des proportions conservées.
2. **Remplacer les couleurs dans tout le site**
   - Harmoniser Accueil, Présentation et galerie, Formations, Actualités et Contact.
   - Mettre à jour les boutons, liens, icônes, cartes, titres, champs, fenêtres de recherche, sélections et états au passage de la souris.
   - Appliquer la palette à la connexion et au tableau de bord administratif, en conservant des indications distinctes pour les publications et les erreurs.
   - Recolorer également les dégradés, ombres et variantes sombres pour qu’aucun ancien bleu ne subsiste dans l’habillage.
3. **Aligner la version HTML/CSS/JavaScript**
   - Mettre à jour la palette et l’identité affichées dans la version statique de la page « Code développeur ».
4. **Vérifier le résultat**
   - Contrôler toutes les pages publiques ainsi que les écrans administratifs sur ordinateur et téléphone.
   - Vérifier la lisibilité du logo, les contrastes des textes et boutons, les menus et les champs actifs.
   - Vérifier que la navigation, la recherche et les fonctions administratives n’ont pas été modifiées par cette harmonisation.

## Ce qui reste inchangé
- Nom « LABEI-LTP-INA » et libellé « Année scolaire 2026–2027 ».
- Structure des pages, textes, formations, actualités, galerie et documents.
- Accès administratif uniquement par le lien discret dans le pied de page.
- Connexion, droits d’accès et synchronisation des publications.
- Aucune image générée par IA et aucun nouveau bandeau d’annonce.

## Détails techniques
- Centraliser les couleurs dans les variables sémantiques de `src/index.css` et leurs correspondances dans `tailwind.config.ts`, plutôt que d’ajouter des couleurs isolées dans les pages.
- Adapter les variantes de boutons et les couleurs d’état aux nouveaux contrastes, notamment pour éviter du blanc sur jaune ou du vert peu visible sur un fond vert.
- Stocker le logo transmis comme asset du projet et réutiliser sa référence dans les différents écrans. Seule l’icône de l’onglet sera un fichier image réduit dans `public/`.
- Mettre à jour les styles statiques de `src/pages/CodeDev.tsx`.
- Ne modifier ni les données, ni les règles de sécurité, ni les requêtes de publication.
- Après application : lire la validation du projet et vérifier le rendu dans le navigateur avant d’enregistrer les changements.