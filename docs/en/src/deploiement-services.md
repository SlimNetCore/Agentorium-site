# Deploying through GitHub, GitLab, Kubernetes or a cloud

An environment is not always a machine. It can be:

| Type | What the platform does | A version is |
|---|---|---|
| **GitHub Actions** | starts your workflow and follows it | a commit |
| **GitLab CI/CD** | starts your pipeline and follows it | a commit |
| **Kubernetes** | changes the image of a deployment | a published image |
| **Google Cloud Run** | creates a revision of the service | a published image |
| **Azure Container Apps** | creates a revision of the application | a published image |
| **AWS ECS** (Fargate or EC2) | changes the image of the service | a published image |

The agent's tools and the rules are those of [a machine](deploiement.md): a person's agreement, staging first, one deployment at a time, a journal, dry runs. There is nothing to install on your computer.

**The administrator sets everything except the version.** The agent cannot pick another repository, another service or another image. A commit from a fork of your repository or from a merge request is refused. It creates nothing: the service already exists, a person created it the first time.

## Setting up such an environment

1. **Environments** menu, **Add an environment**, then choose **Where the application goes**.
2. Fill in the name and the service's fields.
3. Paste the **secret**. It stays in the keyring, cannot be read back, and is erased if the service address changes.
4. **Test access**: the platform reads the service and says whether it is ready. Nothing changes.
5. Give the tools to the agent, as for [a machine](deploiement.md#setting-up-an-environment).

Then ask, for example: “put version 1.4.2 in staging”, or “deploy the main branch to staging”. A branch becomes the commit it points to at that moment: that commit, with its title, is what the person reads and approves. A commit given as is must be in the configured branch (GitHub), or in a branch or tag of the project (GitLab).

## GitHub Actions

The workflow declares two inputs, `version` and `environment`:

```yaml
on:
  workflow_dispatch:
    inputs:
      version:
        required: true
      environment:
        required: true

jobs:
  deployment:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ inputs.version }}
      - run: ./deploy.sh
        env:
          VERSION: ${{ inputs.version }}
          ENVIRONMENT: ${{ inputs.environment }}
```

**Token**: a fine-grained token, limited to this repository, with “Actions: read and write” and “Contents: read”.

One workflow can serve both staging and production: it receives the environment's name.

A GitHub Enterprise you host must be recent enough to accept version `2026-03-10` of the GitHub API.

## GitLab CI/CD

The pipeline receives two variables, `DEPLOY_VERSION` and `DEPLOY_ENVIRONMENT`:

```yaml
deployment:
  rules:
    - if: $DEPLOY_VERSION
  script:
    - git fetch origin "$DEPLOY_VERSION"
    - git checkout "$DEPLOY_VERSION"
    - ./deploy.sh "$DEPLOY_ENVIRONMENT"
```

**Token**: a project token with the `api` scope.

If GitLab answers “Insufficient permissions to set pipeline variables”, open **Settings → CI/CD → Variables** in the project and allow pipeline variables for the token's role. On GitLab.com, they are forbidden by default in recent projects.

## Kubernetes

Create an account reserved for this, in the one namespace concerned:

```yaml
apiVersion: v1
kind: ServiceAccount
metadata: { name: agentorium, namespace: staging }
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { name: agentorium, namespace: staging }
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    resourceNames: ["shop"]
    verbs: ["get", "patch"]
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get", "list"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: { name: agentorium, namespace: staging }
subjects: [{ kind: ServiceAccount, name: agentorium, namespace: staging }]
roleRef: { kind: Role, name: agentorium, apiGroup: rbac.authorization.k8s.io }
---
apiVersion: v1
kind: Secret
type: kubernetes.io/service-account-token
metadata:
  name: agentorium
  namespace: staging
  annotations: { kubernetes.io/service-account.name: agentorium }
```

The secret created holds the **token** (`token`) and the server **certificate** (`ca.crt`) to paste into the settings, once decoded.

Only `Deployment` objects are supported, not `StatefulSet`. If you use Argo CD or Flux, deploy through GitHub or GitLab instead: they would put back the image written in the repository.

## Google Cloud Run

**Secret**: the JSON key of a service account, pasted whole. Its roles:

- **Cloud Run Developer** on the service;
- **Service Account User** on the account the service runs as;
- **Logs Viewer**, so that the agent can read the log.

## Azure Container Apps

**Secret**: that of an application registered in Microsoft Entra. Give it the **Container Apps Contributor** role on this one application.

The log is read in the Azure portal, not from Agentorium.

## AWS ECS

**Secret**: the access key of a user reserved for this. Its permissions:

- `ecs:DescribeServices`, `ecs:UpdateService` on this service;
- `ecs:ListTasks`, `ecs:DescribeTasks` on all resources (`"Resource": "*"`), with the `ecs:cluster` condition set to your cluster's ARN: AWS does not allow limiting them to one service;
- `ecs:DescribeTaskDefinition`, `ecs:RegisterTaskDefinition`, and `ecs:TagResource` if the definition has tags;
- `iam:PassRole` on the task's roles;
- `logs:GetLogEvents`, to read the log.

Services deployed by CodeDeploy are not supported.

## Production gets the same image

A tag such as `1.4.2` can be moved to another image. After staging, the platform therefore keeps the **digest** of what really ran, and that is what goes to production. Azure does not give this digest: the tag is then used, and the approval request says so.

A required step links two environments that count versions in the same way: two machines, two pipelines, or two image hosts. From Kubernetes to Cloud Run, for example, is possible.

## If it does not hold

- **Refused at once** (missing permission, wrong name): nothing changed, and the platform says so.
- **The new version does not start**: the former image is put back. A pipeline is started again with the former commit.
- **A pipeline did not finish in time**: the platform does not know whether it will succeed. It records “outcome unknown” and starts nothing else, so as not to cross it. At the next request, it asks the pipeline and records how it ended. If the pipeline no longer answers, a person looks, then clicks **Unlock**.

The agent receives the link to the run and the end of the log of the failed steps.

## Good to know

- **The image must already be published**, by GitHub Actions or GitLab for example. The cloud must be able to read it.
- **The application's variables and passwords** stay configured in the service. The platform does not touch them.
- **A “successful” pipeline only proves its own success.** A deployment step that is manual and optional, or skipped by a condition, does not prevent success. Set **the address that must answer**, and keep that step mandatory.
- **A service set to zero copies** is refused: nothing would run, and nothing would be checked.
- **Traffic split by hand** between several revisions is refused: the new version would not be served.
- **Give each secret as few permissions as possible.** A secret that is too broad gives the agent nothing more, but losing it would be worse.
- **Start with a staging environment.** This feature is new: it was checked against services simulated from their documentation, not yet with a real account at each provider.
