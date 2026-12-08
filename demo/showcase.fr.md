# Script de démo en direct d'Agent Flow

Une exécution complète prend environ 3–5 minutes. Le panneau montre, dans l'ordre : la liste des tâches, un lancement unique, un lancement en parallèle, un petit-enfant agent (une branche sur une branche), la fusion des rapports, un arrêt en cours de route, l'état de la session principale, le changement de thème et de taille de police, puis la réduction à une seule ligne de résumé.

Le travail consiste à « faire un bilan de santé en lecture seule du projet agent-flow » : les agents ne font que lire des fichiers et ne modifient rien, vous pouvez donc lancer la démo à tout moment sans risque.

> Les libellés du panneau sont en chinois traditionnel. Les noms des tâches et des agents viennent du prompt ci-dessous : ils s'affichent donc en français.

---

## 1. Avant de commencer (à faire par le présentateur, environ 30 secondes)

1. Ouvrez une nouvelle session Claude Code dans le dossier du projet agent-flow (l'onglet Code de l'application de bureau donne le meilleur rendu ; un terminal fonctionne aussi et dessine une version texte).
2. Saisissez, dans l'ordre :

```text
/agent-flow-reset
```

```text
/agent-flow
```

```text
/agent-flow-zoom l
```

3. Élargissez le panneau jusqu'à voir trois colonnes (Tâches / Graphe de branches / Résultats) ; en taille de police Grand, il faut environ 1200px de large pour passer à trois colonnes. Tant que le panneau est vide, il affiche le début du tronc et une ligne d'explication, que vous pouvez montrer d'abord : « La session principale est le tronc ; chaque agent lancé en détache une branche. »

> Pour que le public suive bien les causes et les effets, fixez le thème sur Officiel (par défaut) avant de commencer : `/agent-flow-theme official`.

---

## 2. Collez ce prompt (copiez-le en entier)

```text
Ceci est une démo en direct du panneau Agent Flow. Suis exactement les étapes ci-dessous. Chaque étape sert à faire dessiner un effet précis au panneau : ne fusionne pas d'étapes, n'en saute aucune et ne modifie aucun fichier (lecture seule).

[Outil de liste de tâches] Utilise mcp__ccd_turn__update_plan s'il est disponible ; sinon TaskCreate / TaskUpdate ; sinon TodoWrite.
[Modèle des agents] Sauf indication contraire, chaque agent que tu lances utilise haiku, pour que les rapports reviennent vite.

Étape 0 : crée une liste de 5 tâches, avec l'étape 1 en cours et les autres en attente :
  1. Inventorier la structure du projet
  2. Analyser trois modules en parallèle
  3. Scan des docs de conception (temps limité)
  4. Compiler le rapport de bilan de santé
  5. Conclure

Étape 1 (lancement unique → fusion) : lance 1 agent Explore avec la description « Inventorier la structure du projet ». Demande-lui de lister les fichiers d'agent-flow avec une ligne sur le rôle de chacun, dans un rapport de 5 lignes maximum. Quand il a rendu son rapport, marque l'étape 1 comme terminée et l'étape 2 comme en cours.

Étape 2 (lancement en parallèle + petit-enfant agent) : dans « un seul et même message », lance les 3 agents ci-dessous d'un coup pour qu'ils tournent en même temps :
  a. Un agent Explore, description « Analyser graph.ts » : lis hooks/graph.ts et explique en 3 lignes comment il dispose les agents en branches git.
  b. Un agent Explore, description « Analyser svg.ts » : lis hooks/svg.ts et explique en 3 lignes quelles animations existent et à quel événement chacune correspond.
  c. Un agent general-purpose (modèle : sonnet), description « Coordonner l'inventaire des tests » : il ne doit lire aucun fichier lui-même ; il lance à son tour 1 petit-enfant agent Explore (description « Lister les noms des tests », modèle haiku) qui lit hooks/register.test.tsx et liste les noms de tous les tests. Une fois le rapport du petit-enfant reçu, il le condense en 3 lignes et te fait son rapport.
Quand les 3 ont rendu leur rapport, marque l'étape 2 comme terminée et l'étape 3 comme en cours.

Étape 3 (arrêt en cours de route) : lance 1 agent Explore avec la description « Scan approfondi de DESIGN.md ». Demande-lui de vérifier, règle par règle, que chaque règle de DESIGN.md est implémentée dans hooks/svg.ts (c'est volontairement long). Après l'avoir lancé, lis toi-même les 20 premières lignes de PRODUCT.md, puis arrête immédiatement cet agent avec TaskStop (si TaskStop est un outil différé, charge-le d'abord avec ToolSearch). N'attends pas son rapport. Après l'arrêt, marque l'étape 3 comme terminée et l'étape 4 comme en cours.

Étape 4 (faite par la session principale elle-même) : ne lance aucun agent. À partir des rapports précédents, rédige toi-même dans la conversation un résumé du bilan de santé de 8 lignes maximum. N'inclus que ce que les rapports ont réellement dit ; pour l'agent arrêté, écris exactement « Arrêté, non terminé ». Ensuite, marque l'étape 4 comme terminée et l'étape 5 comme en cours.

Étape 5 : marque l'étape 5 comme terminée, et termine par une seule phrase : « Démo terminée ».
```

---

## 3. Repères de narration : ce qu'il faut montrer à chaque étape

| Étape | Ce qui se passe dans le panneau | Ce que vous pouvez dire |
|---|---|---|
| 0 Créer la liste | 5 tâches apparaissent dans la colonne de gauche et la première s'allume ; un point de tâche apparaît sur le tronc | « La session principale commence par découper le travail en 5 étapes. » |
| La session principale réfléchit | Une lueur parcourt le tronc ; l'état indique que la session principale réfléchit / cherche… | « Quand aucun agent n'est lancé, c'est la session principale elle-même qui travaille. » |
| 1 Lancement unique | Une branche part en diagonale du tronc, avec au bout l'animation pulsée « en traitement » ; lors du rapport, la branche rejoint le tronc, un sceau rouge est apposé et le résumé du rapport apparaît dans la colonne de droite | « Lancement = ouvrir une branche ; rapport = la fusionner. » |
| 2 Lancement en parallèle | 3 branches s'ouvrent côte à côte au même instant ; la ligne « en cours » du haut indique que 3 agents tournent en même temps | « Ces 3 agents travaillent en même temps, ils ne font pas la queue. » |
| 2c Petit-enfant agent | Une autre branche se détache de la branche « Coordonner l'inventaire des tests » ; lors du rapport du petit-enfant, elle rejoint la branche du coordinateur, pas le tronc | « Un sous-agent peut lancer ses propres agents ; le résultat revient à celui qui l'a lancé. » |
| 2 Ordre des rapports | Les 3 branches fusionnent dans l'ordre réel où elles terminent ; premier fini, premier fusionné | « Le premier qui a fini rend en premier, et le panneau le montre tel quel. » |
| 3 Arrêt en cours de route | La branche est coupée en chemin et se termine par ■ (marqué 撤回, « Retiré », dans le thème Officiel), sans trait de fusion ; la barre d'état affiche un avertissement | « Un agent qui ne rend rien n'est pas dessiné comme une fusion. » |
| 4 La session principale fait la synthèse | Aucune nouvelle branche ; seul le tronc est actif ; la tâche 4 se termine | « À la fin, la session principale intègre tout elle-même. » |
| 5 Fin | Les 5 tâches sont terminées, les totaux apparaissent dans la colonne de droite et l'animation s'arrête | « Tout le processus, raconté en une seule image. » |

---

## 4. Rappel après la démo (saisi par le présentateur)

Passez en revue les six thèmes pour montrer au public six façons de dessiner les mêmes données (Git log pour un public d'ingénieurs, Chemin critique pour une rétrospective, Circuit imprimé pour le spectacle) :

```text
/agent-flow-theme blueprint
```

```text
/agent-flow-theme standard
```

```text
/agent-flow-theme gitlog
```

```text
/agent-flow-theme pert
```

```text
/agent-flow-theme pcb
```

```text
/agent-flow-theme official
```

Ajustez la taille de police (courant en projection) :

```text
/agent-flow-zoom xl
```

```text
/agent-flow-zoom -
```

Pour finir, réduisez le panneau en mini-fenêtre pour montrer la ligne de résumé unique. Vous pouvez aussi activer « Réduire les animations » dans les réglages du système : les animations de la démo sautent alors directement à leur état final.

---

## 5. Remarques

- **Ce script ne peut pas produire l'état « échec »** : le moteur ne signale un échec que lorsqu'un agent rencontre réellement une erreur, ce qu'un prompt ne peut pas provoquer de façon fiable. Pour voir à quoi ressemble un échec (✗ au bout de la branche, avertissement rouge), consultez le test 「失敗與停止」 (« échec et arrêt ») des tests unitaires, `hooks/register.test.tsx`.
- La durée réelle des agents varie selon le modèle et la charge. Si les 3 agents parallèles rendent leur rapport trop vite pour paraître « simultanés », passez 2a et 2b sur sonnet pour qu'ils tournent quelques secondes de plus.
- Pour recommencer, effacez d'abord tout avec `/agent-flow-reset`, puis ouvrez une nouvelle session et collez le prompt.
- Pour que le panneau reste discret en dehors des démos, tapez `/agent-flow off` pour le mettre en pause (il ne s'ouvrira pas non plus dans les nouvelles sessions) ; tapez `/agent-flow` pour le relancer avant la démo.
- Chaque exécution de ce script consomme environ 5 agents (4 haiku, 1 sonnet), plus l'usage de la session principale.
