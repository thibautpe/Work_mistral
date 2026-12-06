---
name: agentic-html-pages
description: Générer de nouvelles pages HTML de présentation (« slides web ») dans le style Agentic engineering — charte sombre/or, typographie Big Shoulders, fil d'Ariane dynamique, scènes scrollées épinglées (cadran, frise, timeline…), listes de phases, schémas. À utiliser dès qu'une page ou un slide HTML doit respecter ce design system.
---

# Générateur de pages HTML « Agentic engineering »

## Quand utiliser cette skill

Dès qu'il faut créer une nouvelle page HTML autonome (une présentation, un chapitre, un module de formation) qui doit être visuellement cohérente avec la page Agentic engineering d'origine : même charte, même ergonomie, même navigation, mêmes animations.

## Démarrage rapide

1. **Copier** `assets/template.html` — c'est la base complète et fonctionnelle : charte, nav, fil d'Ariane, scène scrollée épinglée, listes de phases, factory.
2. **Renommer** : `TITRE DU SITE`, les libellés de la nav et du fil d'Ariane (tableaux `ids` / `lbl` dans le script FIL D'ARIANE).
3. **Remplir** les sections en suivant `references/composants.md` (un snippet prêt à copier par composant).
4. **Vérifier** la charte dans `references/charte.md` (couleurs, typographies, tailles) et les comportements dans `references/animations.md`.

## Règles non négociables

- **Un seul fichier HTML** par page : CSS et JS inline, aucune dépendance hors Google Fonts.
- **Français, vouvoiement** — jamais de tutoiement.
- **Fond sombre, accent or** : ne jamais introduire d'autres couleurs d'accent.
- **Tout est ancré** : chaque chapitre et sous-chapitre a un `id` référencé par le fil d'Ariane.
- **Titres en majuscules** via `text-transform`, jamais tapés en majuscules dans le HTML (hors labels mono).
- **Responsive** : points de rupture 900px et 860px ; les scènes scrollées passent en colonne sous 860px.
- Numéroter les chapitres (01, 02, …) dans les kickers `.m g` et la nav, sans doublons.
- Terminer une liste de phase par un point or : `<h3>Titre<b>.</b></h3>`.

## Structure type d'une page

```
nav (sticky) → main#top
  section#chapitre-1 (.s)   → head + composants
  section.quad#chapitre-2   → scène scrollée épinglée (cadran, frise, timeline…)
  section#chapitre-3 (.s)   → méthode / factory / phases
footer
fil d'Ariane (.bc, fixed bottom) + scripts (FIL D'ARIANE, QUADRAN)
```

## Références

- `references/charte.md` — tokens : couleurs, polices, tailles, espacements.
- `references/composants.md` — snippets HTML prêts à copier pour chaque composant.
- `references/animations.md` — QUADRAN, fil d'Ariane, révélations, boucles animées.

## Checklist avant livraison

- [ ] `python3 -c "import html.parser;html.parser.HTMLParser().feed(open('page.html',encoding='utf-8').read())"` passe sans erreur.
- [ ] Chaque `id` référencé par le fil d'Ariane existe dans la page.
- [ ] Aucun tutoiement, aucune couleur hors charte, aucun fichier externe.
- [ ] Testé à 1280px et 375px.
