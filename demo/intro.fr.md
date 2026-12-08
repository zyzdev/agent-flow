# Agent Flow : le travail multi-agents dessiné en direct

![Le panneau Agent Flow dans le thème Officiel par défaut, à la fin d'une démo : « Tout est terminé », sceau DOSSIER CLOS en haut à droite, branches fusionnées avec des sceaux RAPPORTÉ](screenshots/fr/theme-official.png)

---

## 1. Qu'est-ce qu'Agent Flow ?

- Un mod pour Claude Code : un panneau qui s'ouvre à côté de la conversation
- Montre en direct comment la session principale lance des sous-agents (subagents), comment ils s'exécutent et ce qu'ils rapportent
- Une vue animée : quels agents ont été lancés, lesquels tournent encore, ce que chacun a rapporté

---

## 2. Les cinq zones et la mise en page

### Les cinq zones

![Les cinq zones du panneau encadrées en jaune et numérotées : ① Barre d'état, ② Tâches, ③ Graphe de branches, ④ Résultats, ⑤ Légende (thème Officiel, mise en page large)](screenshots/fr/blocks.png)

Voyez tout le panneau comme des branches git : la session principale est main, chaque agent lancé ouvre une branche, et le rapport d'un agent la fusionne (merge).

Le thème Officiel, par défaut, intitule ses zones dans le langage des documents administratifs ; le tableau a donc une colonne de plus, qui reprend les noms visibles sur la capture.

| N° | Zone | Nom dans le thème Officiel | Ce qu'elle affiche |
|---|---|---|---|
| ① | Barre d'état | — | Comme `git status` : la tâche en cours et le nombre d'agents actifs ; quand tout est terminé, elle affiche « Tout est terminé » et les totaux (tâches, agents, durée) |
| ② | Tâches | Points à traiter | Les étapes en lesquelles la session principale a découpé le travail ; chaque fois qu'une étape commence, un nouveau nœud apparaît sur le tronc |
| ③ | Graphe de branches | Circuit de visa | Comme `git log --graph` : ouvrir une branche (lancement), plusieurs à la fois (parallèle), une branche sur une branche (petit-enfant agent, c'est-à-dire un sous-agent imbriqué), fusionner (rapport), finir sans fusion (arrêt ou échec) ; voir le chapitre 3 pour la lecture |
| ④ | Résultats | Avis de visa | Un résumé du rapport de chaque agent, comme le message d'un merge commit ; le plus récent en premier |
| ⑤ | Légende | — | Le sens de chaque trait et de chaque marque, ainsi que les types d'agents (`subagent_type`), par ex. Explorateur = Explore |

### La mise en page s'adapte à la largeur du panneau

![Le même panneau dans les trois mises en page, chacune avec sa légende jaune : « Large (≥ 1000px) : trois colonnes », « Moyenne (620–1000px) : tâches en haut », « Étroite (< 620px) : graphe de branches en haut »](screenshots/fr/layouts-compare.png)

| Largeur du panneau | Disposition | Idéal pour |
|---|---|---|
| Large (environ 1000px et plus) | Tâches \| Graphe de branches \| Résultats, sur trois colonnes | Projection, démos en plein écran |
| Moyenne (environ 620–1000px) | Tâches en haut ; graphe de branches \| résultats en dessous | Un panneau un peu élargi |
| Étroite (moins d'environ 620px) | Graphe de branches en haut, tâches en dessous ; les résumés des rapports s'affichent à côté de chaque branche | L'usage quotidien, en barre latérale étroite à côté de la conversation |
| Réduit en mini-fenêtre | Une seule ligne de résumé | Quand vous ne voulez pas être distrait |

- **La taille de police déplace les points de rupture** : les largeurs ci-dessus sont les points de rupture (breakpoints) à la taille de police par défaut. Une police plus grande les repousse ; en Très grand, par exemple, il faut environ 1400px de large pour obtenir trois colonnes.
- **Pas de défilement quand la place manque** : pas de texte réduit non plus ; chaque zone n'affiche que sa partie la plus récente.
- **Quand le panneau est trop bas, la légende disparaît en premier** : pour laisser la place aux autres zones.

---

## 3. Lire le graphe de branches

Le graphe de branches, c'est le `git log --graph` du chapitre 2 : la ligne droite tout à gauche est le tronc (main, c'est-à-dire la session principale), et les lignes qui partent vers la droite sont les branches des agents. L'ensemble ressemble à un workflow git : on crée une branche de fonctionnalité depuis main, on fait le travail, puis on la fusionne.

### Comment le lire

![La zone « Circuit de visa » du thème Officiel à la fin de la démo, avec les repères jaunes ① à ⑦ du tableau ci-dessous : tronc, branches, sceaux RAPPORTÉ, petit-enfant agent et tampon RETIRÉ](screenshots/fr/how-to-read.png)

| N° | Ce que vous voyez | Ce que cela signifie |
|---|---|---|
| ① | Le point tout en bas et le tronc qui monte | La session principale, c'est-à-dire main ; toutes les branches partent d'ici |
| ② | Une branche qui se détache du tronc | Un sous-agent est lancé (« Inventorier la structure du projet »), comme une branche de fonctionnalité créée depuis main |
| ③ | La branche qui rejoint le tronc avec un sceau rouge RAPPORTÉ | L'agent remet son résultat à la session principale, comme une branche de fonctionnalité terminée qu'on fusionne dans main |
| ④ | Plusieurs branches ouvertes côte à côte, qui montent ensemble | 3 agents tournent en même temps (en parallèle), comme plusieurs branches de fonctionnalité développées simultanément |
| ⑤ | Une branche qui se détache d'une autre branche | Le sous-agent « Coordonner l'inventaire des tests » a lui-même lancé un petit-enfant agent, comme une branche créée depuis une branche de fonctionnalité |
| ⑥ | Le petit-enfant qui rejoint sa branche parente | Le petit-enfant remet son résultat à son agent parent : il fusionne dans la branche d'où il vient, pas dans main |
| ⑦ | Une branche coupée en chemin, avec un tampon RETIRÉ | L'agent a été arrêté en cours de route et n'a rien remis, comme une branche abandonnée jamais fusionnée |

Deux choses encore :

- **Lisez de bas en haut** : le bas est le point de départ ; plus on monte, plus c'est récent ; tout en haut, c'est le dernier événement.
- **Les nœuds du tronc sont des tâches** : chaque fois qu'une tâche commence, un nœud apparaît sur le tronc (un carré dans le thème Officiel), avec le nom de la tâche et sa durée.

Si une marque vous échappe, consultez la **légende** en bas du panneau.

### Pendant le travail

Les captures ci-dessus montrent l'état final. Tant que le travail est en cours, d'autres éléments apparaissent :

![Le panneau en cours d'exécution dans le thème Officiel (3 agents et 1 petit-enfant agent actifs en même temps, avec cercles en pointillés au bout des branches ; les repères jaunes ① à ④ renvoient au tableau ci-dessous)](screenshots/fr/running.png)

| N° | Ce que vous voyez | Ce que cela signifie |
|---|---|---|
| ① | La barre d'état affiche « En cours : Analyser trois modules en parallèle » | La tâche en cours ; la ligne suivante indique la progression (quelle tâche, combien d'agents actifs) |
| ② | La ligne du haut du graphe affiche « En cours · 4 agents actifs en même temps » | Chaque branche encore active se prolonge jusqu'à cette ligne : on voit d'un coup d'œil combien tournent en même temps |
| ③ | Un cercle en pointillés au bout d'une branche | Cet agent est encore en cours ; le bout de sa branche joue en continu l'animation « en traitement » |
| ④ | À côté du début du tronc : « session principale · lancement d'agents » | Ce que fait la session principale elle-même ; pendant ce temps, un point lumineux remonte le long du tronc |

---

## 4. Thèmes et légendes

`/agent-flow-theme` permet de passer d'un thème à l'autre parmi six. Le contenu reste le même ; seul le style de dessin change.

![La même exécution terminée (« Tout est terminé ») dans les six thèmes (rangée du haut, de gauche à droite : Officiel, Plan bleu, Graphe Git standard ; rangée du bas : Git log, Chemin critique, Circuit imprimé)](screenshots/fr/themes-compare.png)

| Thème | Style | Noms des zones | Particularités | Quand tout est terminé |
|---|---|---|---|---|
| Officiel (`official`, par défaut) | Document administratif avec visas : cadres et sceaux | Points à traiter / Circuit de visa / Avis de visa | Quand un agent rapporte, un sceau rouge RAPPORTÉ est apposé au point de fusion | Un grand sceau DOSSIER CLOS est apposé en haut à droite |
| Plan bleu (`blueprint`) | Dessin technique : cadres fins et quadrillage | Tâches / Graphe de branches / Résultats | Une ligne de cote de durée à côté de chaque branche ; un cartouche en bas de la colonne Résultats | Tout le panneau passe une fois en négatif |
| Graphe Git standard (`standard`) | Un graphe de branches git classique | Tâches / Branches / Résultats | Des points : les tâches et les fusions sont des disques pleins, les arrêts des carrés ambre ; aucune décoration en plus | Le titre « Tout est terminé » s'affiche en grandissant |
| Git log (`gitlog`) | Les caractères de `git log --graph --color` imprimés sur du papier listing en continu | # Tâches / # Branches / # Rapports | Les branches sont dessinées avec des caractères comme `*`, `/`, `\`, `_`, une couleur par voie ; la colonne Rapports indique `ok` / `ERR` / `^C` | Une ligne d'invite de plus s'imprime, suivie d'un curseur fixe |
| Chemin critique (`pert`) | Un diagramme fléché de gestion de projet (PERT) | Tâches / Réseau / Rapports | Met en évidence la chaîne d'agents qui détermine la fin du lot, c'est-à-dire le chemin critique ; les autres agents affichent leur marge, c'est-à-dire de combien ils peuvent finir plus tard | Le chemin critique est retracé une fois |
| Circuit imprimé (`pcb`) | Pistes et soudures d'un circuit imprimé | Tâches / Pistes / Rapports | Les branches sont des pistes à 45°, les rapports des soudures dorées, les agents actifs allument une LED ; les agents sont numérotés A1, A2… dans l'ordre de lancement | Toutes les pistes « s'allument » une fois ensemble |

### Les légendes comparées

![Les légendes des six thèmes empilées (de haut en bas : Officiel, Plan bleu, Graphe Git standard, Git log, Chemin critique, Circuit imprimé), chacune suivie de la ligne « Rôles : Explorateur = Explore (cherche des infos) Polyvalent = general-purpose (fait de tout) »](screenshots/fr/legends-compare.png)

Les deux tableaux ci-dessous décrivent le mode sombre visible sur les captures. En mode clair, le tronc et les cadres des sceaux du thème Officiel deviennent couleur encre, et Git log passe sur du papier listing à bandes vertes.

| Signification | Officiel | Plan bleu | Graphe Git standard |
|---|---|---|---|
| Session principale | Trait épais blanc cassé (tronc) | Trait épais blanc (tronc) | Trait bleu (tronc) |
| Agent lancé | Une branche, une couleur chacune | Une branche, une couleur chacune | Une branche, une couleur chacune |
| En cours | Cercle en pointillés au bout de la branche | Trait épais terminé par un cercle barré d'une croix | Cercle vide au bout |
| Rapporté | Sceau rouge RAPPORTÉ | Le trait devient fin et pâle et se termine par un petit disque plein | Point de fusion plein |
| Échec | Tampon REJETÉ | Trait rouge avec ✗ | ✗ blanc sur fond rouge |
| Arrêté | Tampon RETIRÉ à cadre gris | Trait ambre avec une barre transversale | Carré ambre |
| Tâche | Carré (cadre épais en cours, plein une fois terminé) | Cercle (point plein à l'intérieur une fois terminé) | Disque plein |
| Propre à ce thème | — | Lignes de cote de durée | — |

Les trois thèmes plus récents se distinguent davantage : Git log ne trace aucun trait, uniquement des caractères à chasse fixe ; dans Chemin critique et Circuit imprimé, les branches n'ont pas de couleur propre et les agents parallèles se distinguent par leur position.

| Signification | Git log | Chemin critique | Circuit imprimé |
|---|---|---|---|
| Session principale | Caractères `\|` (tronc) | Trait épais couleur chemin critique (le tronc est toujours sur le chemin critique) | La piste la plus épaisse, partant d'un boîtier « U1 » |
| Agent lancé | Se détache avec `/`, une couleur par voie | Trait fin couleur encre ; sur le chemin critique, il devient un trait épais couleur chemin critique | Une piste, toutes de la même couleur |
| En cours | Curseur `█` | Disque plein au bout ; sur le chemin critique, tracé en pointillés (chemin critique provisoire) | Une LED s'allume au bout |
| Rapporté | Fusion `*` | Flèche pointant vers un cercle d'événement, marquée « remis » | Soudure dorée |
| Échec | `!` sur un bloc de couleur | ✕, marqué « interrompu (échec) » | ✕ rouge, marqué « circuit ouvert (échec) » |
| Arrêté | `x`, avec `^C` devant le libellé | Barre à extrémité plate, marquée « arrêté » | Pastille vide, marquée « soudure sèche (arrêté) » |
| Tâche | `*` sur le tronc ; la liste utilise `[x]` / `[>]` / `[ ]` | Cercles d'événement ; la liste affiche des numéros dans des cercles | Pastilles carrées, numérotées TP1, TP2… |
| Propre à ce thème | Perforations d'entraînement et lignes de découpe du papier | Marge : de combien un agent peut finir plus tard sans retarder le lot | Pistes de la face inférieure : quand une piste croise une autre branche, elle passe en pointillés, avec un via à chaque extrémité |

---

## 5. Démo

Déroulez en direct le script [showcase.fr.md](showcase.fr.md) ; comptez environ 3–5 minutes. Le travail consiste en un bilan de santé en lecture seule de ce projet.

| Étape | Ce qui apparaît dans le panneau | Ce qu'il faut montrer au public |
|---|---|---|
| 0 Créer la liste | 5 étapes apparaissent dans la zone Tâches ; l'étape 1 s'allume | La session principale commence par découper le travail en 5 étapes |
| 1 Lancement unique | Une branche se détache du tronc et le rejoint lors du rapport | Lancement = ouvrir une branche, rapport = fusionner |
| 2 Lancement en parallèle | 3 branches s'ouvrent côte à côte ; la ligne du haut indique qu'elles tournent en même temps | Ces 3 agents travaillent en même temps, sans s'attendre |
| 2c Petit-enfant agent | Une autre branche se détache de la branche « Coordonner l'inventaire des tests » et la rejoint, pas le tronc | Le résultat va à l'agent parent |
| 3 Arrêt en cours de route | La branche est coupée en chemin, sans trait de fusion | Aucun résultat remis, donc aucune fusion dessinée |
| 4 La session principale fait la synthèse | Aucune nouvelle branche ; seul le tronc est actif | La session principale intègre elle-même les résultats |
| 5 Fin | La barre d'état affiche « Tout est terminé » ; le thème Officiel appose DOSSIER CLOS | Du lancement au rapport, tout reste sur un seul écran |

> L'état « échec » ne peut pas être reproduit de façon fiable par un script. Si quelqu'un pose la question, montrez la marque d'échec dans la légende.

Après la démo, vous pouvez passer en revue les six thèmes, augmenter la taille de police, puis réduire le panneau en mini-fenêtre pour montrer la ligne de résumé unique.

---

## Annexe

### Commandes

| Commande | Effet |
|---|---|
| `/agent-flow` | Ouvre le panneau ; s'il est en pause, le relance aussi |
| `/agent-flow off` | Met en pause : masque le panneau et arrête l'enregistrement ; les nouvelles sessions restent aussi en pause |
| `/agent-flow-theme [official\|blueprint\|standard\|gitlog\|pert\|pcb]` | Change de thème ; sans argument, passe au suivant |
| `/agent-flow-zoom [s\|m\|l\|xl\|+\|-]` | Change la taille de police (`l` ou `xl` sont courants en projection) |
| `/agent-flow-lang [zh-TW\|en\|es\|fr\|de\|pt-BR\|ja\|ko\|auto]` | Change la langue du panneau ; `auto` suit le réglage `language` de Claude Code |
| `/agent-flow-reset` | Efface les tâches et les agents enregistrés |

### Notes de l'orateur

- Toutes les captures de ce guide ont été dessinées par les fonctions de rendu du panneau lui-même, à partir de données de démo simulées (mode sombre) ; les cadres jaunes et les numéros ont été ajoutés ensuite. Les résumés de rapports et les textes de progression sont simulés, ce ne sont pas de vrais rapports d'agents.
- Ne les présentez pas comme de « vrais écrans de démo » ; au besoin, remplacez-les par des captures de votre propre exécution en direct.
- Si l'on vous demande d'où viennent les données : directement des événements de Claude Code (lancements et rapports d'agents, outils de tâches comme TaskCreate / TodoWrite) ; aucune analyse de la sortie du terminal.
