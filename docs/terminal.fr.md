# Configuration requise du terminal

Dans l'application de bureau Claude, le panneau s'ouvre toujours à côté de la conversation. Dans un terminal, il ne se place à côté de la conversation que si ces deux conditions sont réunies :

1. **Claude Code utilise la disposition plein écran** (fullscreen layout)
2. **Le terminal fait au moins 110 colonnes de large**

| État du terminal | Position du panneau |
|---|---|
| Disposition plein écran, largeur ≥ 110 colonnes | À côté de la conversation (comportement prévu) |
| Disposition plein écran, largeur < 110 colonnes | Coincé entre l'historique des messages et la zone de saisie, avec par défaut un tiers de la hauteur seulement : il devient très bas |
| Affichage normal (disposition plein écran désactivée) | Coincé entre l'historique des messages et la zone de saisie, quelle que soit la largeur du terminal |

Par ailleurs, au début d'une session, c'est agent-flow qui ouvre le panneau automatiquement, et le terminal doit alors faire **≥ 144 colonnes** pour que le panneau soit placé. En dessous de 144 colonnes, le panneau n'apparaît pas ; une fois que vous avez tapé `/agent-flow`, le seuil redescend à 110 colonnes.

## La disposition plein écran n'est pas toujours activée par défaut

Dans certains environnements, Claude Code n'utilise pas la disposition plein écran par défaut : avec un terminal de 261 colonnes, hors tmux, le panneau restait coincé entre les messages et la zone de saisie, et ne s'est placé à côté de la conversation qu'après l'ajout de `CLAUDE_CODE_NO_FLICKER=1`. Lancer Claude Code dans tmux, ou définir `CLAUDE_CODE_NO_FLICKER=0`, donne aussi l'affichage normal.

Passer la fenêtre du terminal en plein écran macOS (bouton vert, barre de titre masquée) ne fait qu'agrandir la fenêtre ; ce n'est pas la disposition plein écran de Claude Code, et cela ne change pas la position du panneau.

## Réglages recommandés

Ajoutez cette ligne à `~/.zshrc`, rouvrez le terminal, puis lancez `claude` :

```sh
export CLAUDE_CODE_NO_FLICKER=1
```

Pour un simple essai, lancez directement `CLAUDE_CODE_NO_FLICKER=1 claude`. La disposition plein écran est fixée au démarrage de la session : modifier la variable d'environnement ensuite n'a aucun effet.

Donnez au terminal au moins 110 colonnes de large ; **144 ou plus** est recommandé, pour que le panneau puisse s'ouvrir automatiquement au début d'une session.

## Le Terminal de macOS s'ouvre avec seulement 80 colonnes

Les nouvelles fenêtres du Terminal intégré à macOS (Terminal.app) font par défaut 80 colonnes × 24 lignes, moins que 110 colonnes. Choisissez l'une de ces solutions :

| Méthode | Étapes |
|---|---|
| Changer la taille par défaut (recommandé) | Terminal → Réglages → Profils → sélectionnez le profil utilisé → onglet « Fenêtre » → réglez la taille de la fenêtre sur au moins 160 colonnes et 45 lignes ; toutes les nouvelles fenêtres l'utiliseront |
| Juste cette fois | Élargissez la fenêtre à la souris, puis tapez `/agent-flow` |

La largeur par défaut d'iTerm2 est aussi d'environ 80 colonnes ; ajustez-la dans Profiles → Window.

## Vérification

```sh
tput cols                                          # largeur du terminal ; doit être ≥ 110 (≥ 144 recommandé)
echo "TMUX=$TMUX NO_FLICKER=$CLAUDE_CODE_NO_FLICKER"  # TMUX doit être vide, NO_FLICKER doit valoir 1
```
