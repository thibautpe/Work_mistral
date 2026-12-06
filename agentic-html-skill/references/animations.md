# Animations et comportements dynamiques

Tous les scripts sont inclus dans `template.html` et fonctionnent sans modification tant que les `id` correspondent.

## 1. QUADRAN — section scrollée épinglée (l'animation signature)

**Principe** : la section fait 760vh de haut (`section.quad`), son contenu est `position:sticky`. Le scroll dans la section est converti en étapes discrètes qui révèlent les cases du cadran une par une.

**Structure** (dans `template.html`, section `#s2`) :
- `.stick` : grille 2 colonnes (planche de cadran à gauche, textes à droite), `height:calc(100vh - 64px)`.
- `.grid` : 2×2 cases `.box` (`b1` haut-gauche, `b2` bas-gauche, `b3` bas-droite, `b4` haut-droite — la case 4 est la « cible », style or).
- `.txts > .txt` : une pile de slides superposés (`grid-area:1/1`), un par étape ; seule `.txt.act` est visible.
- `.prog b` : barres de progression (une par étape).
- Axes : `.yl` (vertical) et `.xl` (horizontal) — personnaliser les libellés.

**Script** : étape courante = `floor(progression × nb_étapes)` où progression = position de la section dans le viewport. À chaque étape `s` :
- case `i` visible si `s >= i+1`, active si `s === i+1` ;
- slide `i` actif si `i === min(s, nb_cases)` ;
- label `#ql` mis à jour depuis le tableau `L`.

**Règles d'adaptation** :
- 4 cases par défaut. Pour 3 cases, supprimer `.b4` et `.box b4` + son slide, et ajuster `setStep(Math.floor(p*(nb_cases+2)))` ainsi que le tableau `L` (1 repère + nb_cases + ouverture(s)).
- `L` doit contenir exactement `nb_étapes` libellés.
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
