# Simplification et harmonisation de LABEI-LTP-INA

## Objectif

Rendre le site plus sobre et professionnel, sans répétitions et sans campagne d’inscription. Conserver un libellé indiquant les cours en cours, avec un texte à confirmer, mais supprimer le bandeau d’annonce. Faire apparaître correctement les contenus publiés depuis l’administration.

## 1. Identité et navigation

- Afficher **LABEI-LTP-INA** dans le nom du site, le pied de page, les écrans administratifs et le titre du navigateur. Conserver le nom complet du lycée dans sa présentation institutionnelle.
- Garder cinq entrées principales : **Accueil, Présentation, Formations, Actualités, Contact**.
- Supprimer les pages Admissions et Vie scolaire, ainsi que le formulaire de préinscription et tous leurs liens.
- Fusionner Présentation et Galerie dans la page Présentation. L’ancienne adresse Galerie redirigera vers la partie photos de cette page pour préserver les liens déjà partagés.
- Rediriger les anciennes adresses Admissions et Inscription vers Contact, et Vie scolaire vers Présentation, sans conserver ces pages.
- Maintenir l’accès Administration uniquement par le lien discret du pied de page.

## 2. Accueil plus professionnel

- Remplacer les mentions « Inscriptions ouvertes », les anciennes années scolaires, les échéances et « Déposer un dossier » par une présentation permanente du lycée. Afficher le libellé choisi dans l’introduction, sans bandeau.
- Retirer la bannière actuelle d’inscription, sans inventer d’annonce de remplacement.
- Organiser l’accueil autour d’une introduction courte, d’un aperçu des formations et des dernières actualités publiées.
- Limiter la présentation institutionnelle à un bref résumé renvoyant à Présentation ; éviter de répéter localisation, mixité, mission, chiffres et coordonnées dans plusieurs sections.
- Garder des liens utiles : découvrir les formations, découvrir l’établissement et contacter le lycée.
- Alléger les décorations et conserver les couleurs institutionnelles, la lisibilité sur téléphone et les animations discrètes. Ne générer aucune image.

## 3. Présentation et galerie réunies

- Regrouper les informations essentielles sur l’établissement et les photos dans une page cohérente, sans reprendre les longs textes de l’accueil.
- Retirer la section « Dates clés » conformément à la règle déjà enregistrée.
- Conserver les catégories de photos, l’agrandissement au clic et les images publiées depuis l’administration.
- Prévoir des états distincts pour le chargement, l’absence de photos et une erreur de récupération.

## 4. Administration et affichage public

Les pages Actualités et Galerie ainsi que les actualités de l’accueil chargent actuellement leurs contenus une seule fois à l’ouverture. Elles ne traitent pas explicitement les erreurs de lecture. Cela explique un risque de contenu périmé, mais ne suffit pas à établir la cause de chaque modification non visible.

- Vérifier les enregistrements réels, leur statut publié, les droits de lecture publique et les résultats des opérations administratives avant de modifier les règles d’accès.
- Centraliser la récupération des actualités et des photos pour que l’accueil, les pages publiques et l’administration utilisent des données cohérentes.
- Actualiser les contenus après ajout, modification et suppression, au retour sur une page et lorsqu’une page reste ouverte ; vérifier aussi le cas de deux onglets distincts.
- Maintenir les brouillons invisibles au public et afficher clairement leur statut dans l’administration.
- Montrer un message utile lorsqu’un enregistrement ou un chargement échoue, plutôt que de présenter une erreur comme une liste vide.
- Ne pas modifier les identifiants du compte administrateur ni élargir les droits d’accès.

## 5. Harmonisation et vérifications

- Corriger les menus, le pied de page, la recherche et les fils d’Ariane pour éliminer les liens vers les pages retirées.
- Harmoniser les textes et les métadonnées avec le nouveau nom et le libellé confirmé.
- Aligner les blocs de version HTML/CSS/JavaScript déjà présents dans le projet avec ces changements, s’ils sont toujours disponibles ; ne pas ajouter de nouvelle page publique « Code développeur ».
- Vérifier sur ordinateur et téléphone la navigation, la présentation fusionnée, le libellé choisi, la suppression du bandeau et l’absence de mentions de dépôt de dossier.
- Tester l’ajout, la modification, la publication et la suppression d’une actualité et d’une photo, puis leur apparition ou disparition côté public, y compris dans un autre onglet. Supprimer les contenus de test à la fin.
- Vérifier qu’un visiteur non connecté ne peut pas accéder au tableau de bord.

## Détails techniques

- Conserver React, Tailwind et le routage existant.
- Utiliser TanStack Query, déjà présent dans l’application, pour les lectures partagées, les erreurs et l’invalidation après les opérations administratives.
- Pour les pages laissées ouvertes, prévoir une actualisation périodique courte et une actualisation au retour au premier plan, sans changement de schéma par défaut.
- Ajouter des tests ciblés pour les règles de visibilité des publications et l’actualisation des données ; vérifier le parcours réel dans le navigateur.
- Ne modifier Lovable Cloud que si les vérifications montrent un problème réel de droits ou d’enregistrement.