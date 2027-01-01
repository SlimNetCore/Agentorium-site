# Déployer par GitHub, GitLab, Kubernetes ou un cloud

Un environnement n'est pas toujours une machine. Il peut être :

| Type | Ce que fait la plateforme | La version, c'est |
|---|---|---|
| **GitHub Actions** | lance votre workflow et le suit | un commit |
| **GitLab CI/CD** | lance votre pipeline et le suit | un commit |
| **Kubernetes** | change l'image d'un déploiement | une image publiée |
| **Google Cloud Run** | crée une révision du service | une image publiée |
| **Azure Container Apps** | crée une révision de l'application | une image publiée |
| **AWS ECS** (Fargate ou EC2) | change l'image du service | une image publiée |

Les outils de l'agent et les règles sont ceux d'[une machine](deploiement.md) : accord d'une personne, passage par la recette, un seul déploiement à la fois, journal, essai à blanc. Rien n'est à installer sur votre poste.

**L'administrateur fixe tout, sauf la version.** L'agent ne peut pas choisir un autre dépôt, un autre service ou une autre image. Un commit venu d'une copie de votre dépôt (« fork ») ou d'une demande de fusion est refusé. Il ne crée rien : le service existe déjà, une personne l'a créé une première fois.

## Régler un environnement de ce type

1. Menu **Environnements**, **Ajouter un environnement**, puis choisissez **Où va l'application**.
2. Remplissez le nom et les champs du service.
3. Collez le **secret**. Il reste au trousseau, ne se relit pas, et s'efface si l'adresse du service change.
4. **Tester l'accès** : la plateforme lit le service et dit s'il est prêt. Rien ne change.
5. Donnez les outils à l'agent, comme pour [une machine](deploiement.md#régler-un-environnement).

Puis demandez par exemple : « mets la version 1.4.2 en recette », ou « déploie la branche main en recette ». Une branche devient le commit qu'elle montre à cet instant : c'est ce commit, avec son titre, que la personne lit et accorde. Un commit donné tel quel doit être dans la branche réglée (GitHub), ou dans une branche ou une étiquette du projet (GitLab).

## GitHub Actions

Le workflow déclare deux entrées, `version` et `environment` :

```yaml
on:
  workflow_dispatch:
    inputs:
      version:
        required: true
      environment:
        required: true

jobs:
  deploiement:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ inputs.version }}
      - run: ./deployer.sh
        env:
          VERSION: ${{ inputs.version }}
          ENVIRONNEMENT: ${{ inputs.environment }}
```

**Jeton** : un jeton à portée fine, limité à ce dépôt, avec « Actions : lecture et écriture » et « Contents : lecture ».

Un même workflow peut servir la recette et la production : il reçoit le nom de l'environnement.

Un GitHub Enterprise hébergé chez vous doit être assez récent pour accepter la version `2026-03-10` de l'API de GitHub.

## GitLab CI/CD

Le pipeline reçoit deux variables, `DEPLOY_VERSION` et `DEPLOY_ENVIRONMENT` :

```yaml
deploiement:
  rules:
    - if: $DEPLOY_VERSION
  script:
    - git fetch origin "$DEPLOY_VERSION"
    - git checkout "$DEPLOY_VERSION"
    - ./deployer.sh "$DEPLOY_ENVIRONMENT"
```

**Jeton** : un jeton du projet, avec le droit `api`.

Si GitLab répond « Insufficient permissions to set pipeline variables », ouvrez **Paramètres → CI/CD → Variables** dans le projet et permettez les variables de pipeline au rôle du jeton. Sur GitLab.com, elles sont interdites d'office dans les projets récents.

## Kubernetes

Créez un compte réservé à cela, dans le seul espace de noms concerné :

```yaml
apiVersion: v1
kind: ServiceAccount
metadata: { name: agentorium, namespace: recette }
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { name: agentorium, namespace: recette }
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    resourceNames: ["boutique"]
    verbs: ["get", "patch"]
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get", "list"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: { name: agentorium, namespace: recette }
subjects: [{ kind: ServiceAccount, name: agentorium, namespace: recette }]
roleRef: { kind: Role, name: agentorium, apiGroup: rbac.authorization.k8s.io }
---
apiVersion: v1
kind: Secret
type: kubernetes.io/service-account-token
metadata:
  name: agentorium
  namespace: recette
  annotations: { kubernetes.io/service-account.name: agentorium }
```

Le secret créé contient le **jeton** (`token`) et le **certificat** du serveur (`ca.crt`) à coller dans les réglages, une fois décodés.

Seuls les objets `Deployment` sont pris en charge, pas les `StatefulSet`. Si vous utilisez Argo CD ou Flux, déployez plutôt par GitHub ou GitLab : ils remettraient l'image écrite dans le dépôt.

## Google Cloud Run

**Secret** : la clé JSON d'un compte de service, collée en entier. Ses rôles :

- **Développeur Cloud Run** sur le service ;
- **Utilisateur du compte de service** sur le compte avec lequel le service tourne ;
- **Lecteur de journaux**, pour que l'agent lise le journal.

## Azure Container Apps

**Secret** : celui d'une application inscrite dans Microsoft Entra. Donnez-lui le rôle **Contributeur Container Apps** sur cette seule application.

Le journal se lit dans le portail Azure, pas depuis Agentorium.

## AWS ECS

**Secret** : la clé d'accès d'un utilisateur réservé à cela. Ses droits :

- `ecs:DescribeServices`, `ecs:UpdateService` sur ce service ;
- `ecs:ListTasks`, `ecs:DescribeTasks` sur toutes les ressources (`"Resource": "*"`), avec la condition `ecs:cluster` égale à l'adresse (ARN) de votre cluster : AWS ne permet pas de les limiter à un service ;
- `ecs:DescribeTaskDefinition`, `ecs:RegisterTaskDefinition`, et `ecs:TagResource` si la définition a des étiquettes ;
- `iam:PassRole` sur les rôles de la tâche ;
- `logs:GetLogEvents`, pour lire le journal.

Les services déployés par CodeDeploy ne sont pas pris en charge.

## La production reçoit la même image

Une étiquette comme `1.4.2` peut être déplacée vers une autre image. Après la recette, la plateforme garde donc **l'empreinte** de ce qui a vraiment tourné, et c'est elle qui part en production. Azure ne donne pas cette empreinte : l'étiquette est alors utilisée, et la demande d'accord le dit.

Un passage obligé relie deux environnements qui comptent les versions de la même façon : deux machines, deux chaînes, ou deux hébergeurs d'images. De Kubernetes vers Cloud Run, par exemple, c'est possible.

## Si cela ne tient pas

- **Refusé d'emblée** (droit manquant, nom faux) : rien n'a changé, et la plateforme le dit.
- **La nouvelle version ne démarre pas** : l'image d'avant est remise. Pour une chaîne, elle est relancée avec le commit d'avant.
- **Une chaîne n'a pas fini dans le délai** : la plateforme ne sait pas si elle aboutira. Elle note « issue inconnue » et ne lance rien d'autre, pour ne pas la croiser. À la demande suivante, elle interroge la chaîne et note comment elle a fini. Si la chaîne ne répond plus, une personne regarde, puis clique sur **Débloquer**.

L'agent reçoit le lien du passage et la fin du journal des étapes en échec.

## À savoir

- **L'image doit déjà être publiée**, par GitHub Actions ou GitLab par exemple. Le cloud doit pouvoir la lire.
- **Les variables et les mots de passe** de l'application restent réglés dans le service. La plateforme n'y touche pas.
- **Une chaîne « réussie » ne prouve que sa réussite.** Une étape de déploiement manuelle et facultative, ou sautée par une condition, n'empêche pas la réussite. Réglez **l'adresse qui doit répondre**, et gardez cette étape obligatoire.
- **Un service réglé sur zéro copie** est refusé : rien ne tournerait, et rien ne serait vérifié.
- **Un trafic réparti à la main** entre plusieurs révisions est refusé : la nouvelle version n'y serait pas servie.
- **Donnez à chaque secret le moins de droits possible.** Un secret trop large ne donne rien de plus à l'agent, mais il serait plus grave de le perdre.
- **Commencez par une recette.** Cette fonction est nouvelle : elle a été vérifiée avec des services simulés d'après leur documentation, pas encore avec un vrai compte chez chaque fournisseur.
