# Les types de relations

Une relation va d'un agent **A** (source) vers un agent **B** (cible). Il en existe sept. On les classe en deux familles.

## Famille « flux » : l'ordre d'exécution

Ces relations définissent *qui travaille après qui*. Elles forment un graphe **sans cycle** (la plateforme refuse un cycle de flux).

| Type | Couleur | Comportement |
|---|---|---|
| **Délégation** | bleu | B reçoit le résultat de A et continue. C'est le lien par défaut. |
| **Parallèle** | violet | A confie la même entrée à plusieurs agents B, C… qui travaillent **en même temps** ; leurs résultats sont réunis. |
| **Validation** | rose | Une personne doit valider le résultat de A avant que B démarre. La demande apparaît dans **Validations** : on peut modifier la sortie avant d'approuver, ou la rejeter avec des remarques, et A refait son travail. |
| **Pour chaque élément** | vert | A produit une **liste** (un tableau JSON, ou une liste Markdown) ; B est exécuté **une fois par élément** (en parallèle), puis les résultats sont réunis. 50 éléments au plus ; si la sortie n'est pas une liste, elle compte pour un seul élément. |

Chaque lien de flux peut porter une **condition** : « Toujours », « Si la sortie contient… » ou « Si la sortie ne contient pas… », sans tenir compte des majuscules. La branche n'est suivie que si la sortie de A satisfait la condition. Cela permet des aiguillages (« si le texte contient `URGENT`, aller chez B, sinon chez C »).

## Famille « boucle » : l'itération entre deux agents

Ces relations ne changent pas l'ordre du flux : B est un **partenaire** de A, appelé *à l'intérieur* de l'étape de A, plusieurs fois si besoin. Elles sont exclues de la détection de cycle, donc A et B peuvent se renvoyer la balle sans créer de cycle de flux. Un **nombre maximal de tours** sert de garde-fou.

| Type | Couleur | Comportement |
|---|---|---|
| **Revue** | jaune | B relit la production de A. B approuve en commençant sa réponse par `APPROVED` (ou « APPROUVÉ ») ; toute autre réponse est un refus, et A corrige avec les remarques de B et B relit à nouveau, jusqu'à approbation ou limite de tours. Atteindre la limite fait **échouer** l'étape (la qualité n'est pas garantie). |
| **Boucle jusqu'à condition** | orange | B traite la production de A (ex. lance des tests) ; tant que sa réponse **ne contient pas le mot-clé d'arrêt** (`APPROVED` si vous n'en indiquez pas), A reprend son travail en tenant compte du retour de B. Atteindre la limite de tours **garde le dernier résultat sans échec**. |
| **Dialogue (deux sens)** | turquoise | A et B s'écrivent **à tour de rôle** (A ouvre, B répond, A réplique…) jusqu'à ce qu'une réponse contienne le mot-clé d'arrêt (facultatif) ou que la limite de tours soit atteinte. Le résultat de l'étape est **toute la conversation**. |

### Choisir le bon type

```text
Je veux qu'un agent en relise un autre jusqu'à validation   → Revue
Je veux répéter « produire → tester/vérifier » jusqu'à OK   → Boucle jusqu'à condition
Je veux que deux agents débattent / négocient / co-écrivent → Dialogue
Je veux que B travaille après A, une seule fois             → Délégation
Je veux plusieurs avis simultanés                           → Parallèle
Je veux traiter chaque élément d'une liste                  → Pour chaque élément
Je veux un feu vert humain                                  → Validation
```

### Revue ou boucle ?

- **Revue** : le critère est la **qualité subjective** (« est-ce bien écrit ? »), le mot-clé est `APPROVED`, dépasser la limite est un **échec**.
- **Boucle** : le critère est un **fait vérifiable** (« les tests passent », « le JSON est valide »), le mot-clé est **personnalisable** (`TESTS OK`), dépasser la limite **n'échoue pas** : on garde la meilleure tentative.

## Régler une relation de boucle

Cliquez le lien dans le Studio :

- **Itérations max. (garde-fou)** ou **Tours d'échange max.** : de 1 à 20, 3 au départ.
- **Condition d'arrêt** (boucle et dialogue) : le texte que la réponse de B (ou de l'un des deux, pour le dialogue) doit contenir pour arrêter. **Demandez-le explicitement dans le prompt de B** : « Réponds `TESTS OK` uniquement si tout passe, sinon détaille les erreurs ».
- Dans le mode **harnais**, ces relations sont décrites à l'orchestrateur en langage naturel : il sait qu'il peut boucler ou faire dialoguer deux agents.

## À savoir

- **Un seul partenaire par agent.** Un agent ne peut avoir qu'un lien de revue, de boucle ou de dialogue : un second est refusé.
- **Changer le type d'un lien** le supprime et le recrée. En passant à « Revue », sa condition est perdue.
- **À l'écran**, pendant une revue, une boucle ou un dialogue, le Studio allume à chaque tour l'agent qui travaille.
- Le lien **Délégation** est une simple suite. À ne pas confondre avec la délégation qu'un agent décide lui-même, ni avec les [sous-agents](sous-agents.md).
