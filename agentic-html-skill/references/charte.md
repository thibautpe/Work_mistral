# Charte graphique

## Tokens CSS (racine, ne jamais modifier)

```css
:root{
  --bg:#14110d;        /* fond de page */
  --panel:#1e1a15;     /* fond des panneaux/cartes */
  --line:rgba(241,236,228,.16);  /* bordures fines */
  --tx:#f1ece4;        /* texte principal */
  --mute:#a39b8e;      /* texte secondaire */
  --gold:#f2b441;      /* accent unique */
  --goldd:rgba(242,180,65,.14);  /* fond or translucide */
  --d:'Big Shoulders Display','Arial Narrow',Impact,sans-serif;
  --b:'Schibsted Grotesk',system-ui,sans-serif;
  --m:'JetBrains Mono',ui-monospace,monospace;
}
```

## Typographies

| Usage | Classe / règle | Style |
|---|---|---|
| Titres de section | `h2` | `clamp(44px,7vw,92px)`, Big Shoulders 800, majuscules, interligne .92 |
| Grand titre de bloc/phase | `.phase h3` | `clamp(56px,9vw,120px)` |
| H3 de carte | `.box h3` / `.cd h4` | 30px–46px, Big Shoulders |
| Label mono | `.m` | `500 12px/1.4 var(--m)`, `letter-spacing:.14em`, majuscules, `--mute` |
| Label or | `.m.g` | idem `.m` mais `--gold` |
| Chapeau | `.lead` | `clamp(18px,2vw,22px)`, `#cfc8bb`, max 60ch |
| Citation choc | `.txt .q` | Big Shoulders 800 26–40px, or, max 20ch |

Le point final or d'un titre de bloc : `<h3>Titre<b>.</b></h3>` (`.phase h3 b{color:var(--gold)}`).

## Couleurs — règles

- Une seule couleur d'accent : **or**. Jamais de bleu, vert, rouge.
- Texte principal `--tx`, secondaire `--mute`, tertiaire `#cfc8bb` (paragraphes clairs sur fond sombre).
- Fond or translucide `--goldd` pour : encadrés `.note`, panneau actif du QUADRAN, cases mises en avant (`.cyc .or`, `.usine`).
- Bordures : `1px solid var(--line)` partout par défaut ; `1px solid var(--gold)` ou `rgba(242,180,65,.5)` pour les éléments actifs/importants.

## Espacements et structure

- Conteneur : `.wrap{width:min(1180px,100% - 40px);margin-inline:auto}`
- Section : `section.s{padding:clamp(80px,12vw,150px) 0;border-top:1px solid var(--line)}`
- Tête de section : `.head{display:grid;gap:18px;margin-bottom:56px;max-width:900px}`
- Points de rupture : 1000px (nav), 900px (grilles), 860px (QUADRAN, phases).
- Corps : `padding-bottom:64px` (place au fil d'Ariane fixe).
