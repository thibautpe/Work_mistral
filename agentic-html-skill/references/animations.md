# Animations et comportements dynamiques

Tous les scripts sont inclus dans `template.html` et fonctionnent sans modification tant que les `id` correspondent.

## 1. Scène scrollée épinglée — le patron générique (l'animation signature)

**Principe** : une section haute (`section.quad`, 760vh, renommable) dont le contenu est `position:sticky`. Le scroll est converti en étapes discrètes qui révèlent les éléments un par un. Le cadran 2×2 n'est qu'**une variante de mise en page** : la même mécanique sert une frise de process, une pile de cartes, une timeline, un graphe…

**Contrat du patron** (3 éléments seulement, la mise en page est libre) :
- `.box` — les éléments visuels marqués au fil du scroll (cases, cartes, nœuds…) ; classes `on` (atteint) / `act` (courant).
- `.txts > .txt` — les slides de texte superposés (`grid-area:1/1`), un par temps de narration ; seule `.txt.act` est visible. `.prog b` = barres de progression.
- un nombre d'étapes `total`, par défaut `nb .box + 2` (1 repère d'ouverture + les éléments + 1 étape finale).

**Configuration par attributs** (script générique déjà dans `template.html`) :

```html
<section class="quad" id="scene" data-steps="6"
         data-labels="Ouverture|Étape 1|Étape 2|Étape 3|Étape 4|Conclusion">
```

- `data-steps` : nombre total d'étapes de scroll (sinon déduit du nombre de `.box`).
- `data-labels` : libellés du label courant `#ql`, séparés par `|` (optionnel).

**Variantes de mise en page** (le JS ne change jamais) :
- **Cadran 2×2** : `.grid` en `1fr 1fr/1fr 1fr`, `.stick` en 2 colonnes, la case cible en or.
- **Frise horizontale** : `.grid{display:flex;gap:18px}` — les éléments s'allument de gauche à droite.
- **Timeline verticale** : `.grid{display:grid;grid-auto-rows:auto;gap:18px}`.
- **Graphe** : cases = nœuds positionnés librement ; activer les liens SVG (`.fl`) avec des classes d'étape.

**Règles d'adaptation** :
- Le nombre de `.txt` doit être ≥ nb `.box` (il peut y avoir des étapes sans case : intro, pièges, conclusion — le dernier slide actif reste affiché).
- `data-steps` contrôle le rythme : plus grand = scroll plus long par étape.
- Garder `scroll-behavior:smooth` sur `html` et `scroll-padding-top:calc(64px + env(safe-area-inset-top))`.

## 2. Fil d'Ariane dynamique (barre fixe en bas)

**Structure** : `.bc` (fixed, bottom) contient `.brow` (libellé courant `.bl` + points `.bd a`, un par chapitre) et `.bsub` (rangée de sous-points, injectée par JS).

**Script** : configurer deux tableaux en tête de script :
```js
var ids=['s1','s2','s3'];                 // ids des chapitres, dans l'ordre
var lbl=['Chapitre 01','Chapitre 02','Chapitre 03'];
var SUBS={s3:[['s3a','Le schéma']]};      // chapitre → [[id, libellé], …]
```

Comportement :
- chapitre courant = dernier `.getBoundingClientRect().top <= 35% du viewport` ;
- les sous-points du chapitre courant sont **générés dynamiquement** dans `#bsd` (dépliage animé `.bsub.on`, max-height + opacity) ;
- sous-chapitre courant = même calcul sur les éléments de sous-chapitre ;
- le libellé `.bl` affiche le sous-chapitre courant, sinon le chapitre ;
- classes : `on` (atteint), `cur` (courant, grossi + halo), `seg` (segment or vers le suivant).

**Règle** : chaque `id` listé doit exister dans la page. Les sous-chapitres sans ancre sont ignorés.

## 3. Révélations au scroll (IntersectionObserver)

Pour tout élément à révéler une seule fois (graphique, schéma) :
```js
var io=new IntersectionObserver(function(e){e.forEach(function(x){
 if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.35});
io.observe(document.getElementById('chart'));
```
CSS associé : état initial `opacity:0` / transform, classe `.in` qui déclenche la transition.

## 4. Boucles animées réutilisables

- **Ligne qui se dessine** : `stroke-dasharray:7 7;stroke-dashoffset:900` → classe `.in` portant `stroke-dashoffset:0` (transition 2.2s). Utilisé par la boucle `.loopw`.
- **Cycle d'étapes joué** (`.cycle`) : les étapes `.st` s'allument successivement via `setTimeout(i*400)` et une barre de progression `--p` avance de `(i+1)/6*100%`. Rejoué au clic sur les onglets `.tabs button`.
- **Halo pulsé** : `@keyframes halo` (scale 1 → 1.06, opacity 1 → 0) sur l'élément or actif.
- **Point pulsé** : `@keyframes pulse` (box-shadow or qui s'étend et disparaît).
- **Puce animée** : `@keyframes run` (dégradé or qui traverse, 3s linear infinite) sur `.loop::after`.
- **Trait pointillé animé** : `@keyframes dash{to{stroke-dashoffset:-11}}` sur les flèches SVG `.fl`.

## 5. Règles générales

- Durées : 0.3–0.6s pour les états, 1–2.2s pour les révélations ; easing `cubic-bezier(.2,.8,.2,1)`.
- Tout est `passive:true` sur les listeners de scroll ; observer puis `unobserve` (une seule exécution).
- Aucune animation bloquante : le contenu reste lisible sans JS (progressive enhancement — le QUADRAN affiche sa première étape par défaut).
