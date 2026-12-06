# Composants — snippets prêts à copier

Tous les styles existent déjà dans `template.html`. Copier le HTML, changer les textes.

## Tête de section (obligatoire en ouverture de chapitre)

```html
<div class="head"><span class="m g">01 — Titre du chapitre</span><h2>Le titre de la section.</h2>
 <p class="lead">Le chapeau qui résume la promesse en une ou deux phrases.</p></div>
```

## Liste de phase (sujets numérotés)

```html
<div class="phase"><span class="m g">Phase 1 · Nom</span><h3>Nom<b>.</b></h3>
 <p class="m" style="margin:-14px 0 30px">Sous-titre optionnel</p>
 <ol>
  <li><em>01</em><div><strong>Sujet</strong><span>Description ou citation « … ».</span></div></li>
  <li><em>02</em><div><strong>Sujet sans description</strong></div></li>
 </ol></div>
```

## Encadré citation / note

```html
<div class="note">« La citation. » — Auteur, fonction</div>
```

## Comparatif deux colonnes

```html
<div class="cmp"><p><b class="g">Avant :</b> …</p><p><b class="g">Après :</b> …</p></div>
```

## Chips + flèches (flux d'étapes)

```html
<div class="chips"><span class="chip">Étape 1</span><span class="ar">→</span>
 <span class="chip">Étape 2</span><span class="ar">→</span><span class="chip end">Final</span></div>
```

`.chip.end` = étape finale pleine or.

## Factory (entrées → usine) — le schéma « software factory »

```html
<div class="fct">
 <div class="in"><span class="chip">Cadrer</span><span class="chip">Construire et livrer</span><span class="chip">Exploiter</span></div>
 <span class="link"></span>
 <div class="usine"><span class="chip end">Vous</span><span class="m g">Vos agents</span>
  <span class="dots"><i></i><i></i><i></i><i></i></span></div>
</div>
```

Le `.usine` dessine tout seul toit en dents de scie + cheminée (CSS `::before`/`::after`). 4 à 6 `<i>` selon le nombre d'agents.

## Trois cartes horizontales (le cycle)

```html
<div class="cyc">
 <span><i class="m">Phase 1</i><b>Cadrer</b></span>
 <span class="or"><i class="m">Phase 2</i><b>Construire et livrer</b></span>
 <span><i class="m">Phase 3</i><b>Exploiter</b></span>
</div>
<div class="cyz"><div><span class="dn"></span><span class="m g">Plan → exécute</span></div></div>
```

`.or` = carte mise en avant ; `.cyz` = flèche descendante sous la carte du milieu (masquée < 860px).

## Panneaux et listes à puces or (bloc 2 colonnes)

```html
<div class="gh">
 <div><span class="m" style="display:block;margin-bottom:14px">Colonne gauche</span>
  <ul><li>Point un</li><li>Point deux</li></ul></div>
 <div class="cd"><span class="m g">Colonne droite mise en avant</span>
  <ul><li>Point un</li><li>Point deux</li></ul></div>
</div>
```

`.cd` seul = panneau bordé fond `--panel`. Les `li` de `.gh ul` ont une puce ronde or automatique.

## Cartes contenu (panneaux avec label mono)

```html
<div class="cd"><span class="m">Label</span><h4>Titre</h4>
 <div class="it">Élément</div><div class="it on">Élément actif</div>
 <div class="tk"><span>Case</span><span>Case</span></div>
 <div class="note">Note interne.</div></div>
```

`.it.on` = item actif or ; `.tk` = mini-grille 2 colonnes de cases.

## Niveaux cliquables (échelle de délégation)

```html
<div class="lv" id="lv">
 <button class="on"><span class="t">Une ligne</span><span class="c">Instruction directe</span></button>
 <button class="on"><span class="t">Une story</span><span class="c">Implémenter · tester</span></button>
 <button class="on cur"><span class="t">Un sprint</span><span class="c">Plusieurs US en parallèle</span>
  <span class="who">Agentic engineer</span></button>
</div>
```

Le JS existant gère l'état `on`/`cur` au clic (remplissage progressif gauche → droite).

## Scène scrollée épinglée — voir `animations.md`

Patron générique : le scroll révèle des éléments un par un, quelle que soit la mise en page (cadran 2×2, frise, timeline, pile de cartes, graphe). La structure complète et un exemple fonctionnel sont dans `template.html`.

## Timeline de livraison (flow horizontal validé par l'humain)

```html
<div class="tlw"><div class="tl">
 <div class="bdg"><span>✓</span>Validé par l'humain</div>
 <div class="row6">
  <div class="tp"><i>01</i><b></b><h3>Recherche</h3></div>
  <div class="tp"><i>02</i><b></b><h3>Design</h3></div>
  <div class="tp"><i>03</i><b></b><h3>Plan</h3></div>
  <div class="tp"><i>04</i><b></b><h3>Exécution</h3></div>
  <div class="tp"><i>05</i><b></b><h3>Revue</h3></div>
  <div class="tp"><i>06</i><b></b><h3>Ship</h3></div>
 </div></div></div>
```

## Règles de rédaction dans les composants

- Descriptions : une phrase, max ~90 caractères.
- Citations du QUADRAN entre « … » dans `.sub` ou `.q`.
- Chiffres des listes : `01`, `02`… via `<em>` (jamais tapés à la main ailleurs).
