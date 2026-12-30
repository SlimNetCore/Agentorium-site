# Email, file storage, scheduling and catalogue {#e-mails-stockages-de-fichiers-planification-et-catalogue}

## Sending email {#envoi-de-mails}

**Email sending** card (Connections group), administrators only. Off by default.

1. Give the SMTP server, the encryption (TLS, port 465, or STARTTLS, port 587), the account and the sender address.
2. **Notifications**: the listed addresses receive run endings, pending approvals, budget and quality alerts, with the same choices as Slack or Teams.
3. **Agents** (optional): “Give agents the sending tool” adds the `email_send` tool, which writes **only to the addresses or domains you list**. Empty list: nobody.

Without encryption, only a server on this machine is accepted. The general guardrails apply to the text agents send.

## Online file storage {#stockages-de-fichiers-en-ligne}

**File storage** card (Connections group). Each connection has a name and a starting folder, and is **read-only** until you allow uploads. Agents get `storage_list`, `storage_get` (copy to the working folder) and, when uploads are allowed, `storage_put`. They see nothing above the starting folder.

| Service | What you need |
|---|---|
| **Amazon S3 or compatible** | bucket, region, access key identifier and secret; for another provider, its address |
| **SharePoint / OneDrive** | tenant, identifier and secret of an Entra ID application allowed to read (or write) the site, and the site written `example.sharepoint.com:/sites/team` |
| **Google Drive** | the JSON file of a service account, and the identifier of a folder **shared with that account** |

A copied file weighs 25 MB at most. Google documents are converted (text, CSV or PDF).

> These connectors were tried against simulated services, not with real accounts. Use **Test** before relying on them.

## Scheduling {#planification}

In the Studio, **Actions → Trigger**, type **Scheduled**: every N minutes, or at **one or several times** (“Add a time”), some **days of the week**, and some **days of the month** (`1, 15`). A day the month does not have (31 in April) runs on the last day of the month.

## Community catalogue {#catalogue-de-la-communauté}

In the Studio's **Library** window, **Community catalogue** section. Nothing is read until an administrator saves the address of an index.

Each package is checked (fingerprint written in the index) before going through the usual import checks: nothing is overwritten, custom tools arrive disabled. Read the instructions of a pipeline coming from elsewhere before running it.
