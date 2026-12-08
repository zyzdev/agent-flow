# Agent Flow

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

**Suivez en direct le travail multi-agents de Claude Code, dessiné comme un graphe de branches git.**

![Le panneau Agent Flow en cours d'exécution (thème Officiel) : « Points à traiter » à gauche, « Circuit de visa » au centre avec 4 agents actifs en même temps, « Avis de visa » à droite avec le premier rapport tamponné RAPPORTÉ](demo/screenshots/fr/running.png)

① Tâche en cours et progression ② Nombre d'agents actifs en même temps ③ Cercle en pointillés = cet agent est encore en cours ④ Ce que fait la session principale elle-même

La session principale forme le tronc : lancer un agent ouvre une branche, et son rapport la fusionne. Les lancements en parallèle, les sous-agents qui lancent leurs propres agents et les agents arrêtés en cours de route sont tous dessinés dans le même panneau, à côté de la conversation.

- **Qui fait quoi, d'un coup d'œil** : tâches, graphe de branches et rapports côte à côte, le plus récent toujours en haut.
- **Animation en direct** : la branche se dessine au lancement de l'agent et reçoit un tampon en se fusionnant lors du rapport ; les branches arrêtées ou en échec ne sont pas fusionnées.
- **Six thèmes** : Officiel (`official`, par défaut), Plan bleu (`blueprint`), Graphe Git standard (`standard`), Git log (`gitlog`), Chemin critique (`pert`) et Circuit imprimé (`pcb`). Changez de thème avec `/agent-flow-theme`, par exemple `/agent-flow-theme blueprint` ; sans argument, il passe au suivant.

![La même exécution terminée (« Tout est terminé », 5 tâches, 6 agents lancés) dans les six thèmes : Officiel, Plan bleu, Graphe Git standard en haut ; Git log, Chemin critique, Circuit imprimé en bas](demo/screenshots/fr/themes-compare.png)

## Démos et guides

Première visite ? Commencez par [demo/intro.fr.md](demo/intro.fr.md).

| Document | Contenu | Comment le lire |
|---|---|---|
| [demo/intro.fr.md](demo/intro.fr.md) | Présentation complète : les cinq zones, la lecture du graphe de branches, les six thèmes et leurs légendes, le déroulé d'une démo | S'ouvre directement sur GitHub, images comprises |
| [demo/intro.fr.html](demo/intro.fr.html) | Version web de la même présentation, avec table des matières latérale ; idéale pour projeter ou pour une conférence | GitHub n'affiche que le code source. Clonez le dépôt (ou téléchargez tout le dossier `demo/`), puis ouvrez `demo/intro.fr.html` dans un navigateur |
| [demo/showcase.fr.md](demo/showcase.fr.md) | Script de démo en direct : collez un prompt et le panneau montre tour à tour le lancement d'agents, le travail en parallèle, les petits-enfants agents et l'arrêt | S'ouvre directement sur GitHub |

## Installation

```sh
claude plugin marketplace add zyzdev/agent-flow
claude plugin install agent-flow@agent-flow
```

Redémarrez Claude Code, puis tapez `/agent-flow` pour ouvrir le panneau.

### Installation dans l'application de bureau

Cliquez sur + à côté de la zone de saisie → Plugins → Add marketplace, collez `zyzdev/agent-flow`, puis ajoutez agent-flow depuis la liste.

### Configuration du terminal

Dans un terminal, le panneau ne se place à côté de la conversation que si les points ci-dessous sont respectés. Sinon, il se retrouve coincé entre l'historique des messages et la zone de saisie, et devient très bas :

- Claude Code utilise la disposition plein écran : ajoutez `export CLAUDE_CODE_NO_FLICKER=1` à `~/.zshrc`, et ne le lancez pas dans tmux
- Le terminal fait au moins 110 colonnes de large ; 144 ou plus est recommandé
- Le Terminal de macOS s'ouvre par défaut avec seulement 80 colonnes : élargissez-le d'abord

Détails et vérification : [docs/terminal.fr.md](docs/terminal.fr.md).

### Langue du panneau

Pour choisir la langue du panneau, tapez `/agent-flow-lang <code>` (codes : `zh-TW`, `en`, `es`, `fr`, `de`, `pt-BR`, `ja`, `ko`), par exemple `/agent-flow-lang fr`. Sinon, le panneau suit le réglage `language` de Claude Code, puis la langue du système (macOS uniquement) ; si aucun des deux n'est lisible, il est en anglais. `/agent-flow-lang auto` revient au choix automatique (réglage de Claude Code, puis langue du système).

## Mise à jour

Version actuelle : **0.3.0**

```sh
claude plugin marketplace update agent-flow
claude plugin update agent-flow@agent-flow
```

Redémarrez Claude Code pour appliquer la mise à jour. Claude Code se fie au numéro de version de `.claude-plugin/plugin.json` pour savoir s'il existe une nouvelle version : augmentez-le à chaque publication.
