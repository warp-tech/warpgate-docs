---
title: Vault / OpenBao / Azure Key Vault
description: Fetch target passwords, SSH keys and Kubernetes tokens from HashiCorp Vault, OpenBao or Azure Key Vault at connection time instead of storing them in Warpgate, or have them sign a short-lived SSH certificate per connection.
---

# Secret backends

<div class="badge font-xs text-bg-warning mb-3">v0.30+</div>

Instead of storing target credentials in its own database, Warpgate can fetch them from **HashiCorp Vault** compatible secret stores (e.g. **OpenBao**) or from **Azure Key Vault** when a session is opened. Warpgate stores only a *reference* to the secret in its configuration. The value is read from the backend at connection time and never saved or shown.

A backend's SSH secrets engine, or a key in Azure Key Vault, can also [sign SSH certificates](targets/ssh.md#ssh-certificates-signed-by-vault-openbao), so that the target SSH server can trust a CA instead of a stored service account credential.

Backends are managed under `Config` > `Secret backends`. 

## Connecting a backend

A backend is a Vault or OpenBao address plus credentials:

* **Token** - a static token. Warpgate will renew it as long as it's renewable, but cannot replace it once it expires.
* **AppRole** - role ID and secret ID. Warpgate logs in again on its own when the token expires.
* **Kubernetes** - the pod's service account token is exchanged for a Vault token through the given role. On Helm or Kubernetes deployments this means no Vault credential is stored in Warpgate at all.

Vault Enterprise and OpenBao namespaces are supported. Secret references can only read **KV version 2** secrets engines.

`Allowed path prefixes` limits the prefixes that may be referenced: `[mount]/[path]` for secret references and `[mount]/sign/[role]` for [SSH certificate signing](targets/ssh.md#ssh-certificates-signed-by-vault-openbao). If left empty, anything is allowed.

### Azure Key Vault

<div class="badge font-xs text-bg-warning mb-3">v0.33+</div>

Choose `Azure Key Vault` as the backend type and enter the vault URI, e.g. `https://my-vault.vault.azure.net/`. Warpgate signs in to Entra ID with one of:

* **Managed identity** - when Warpgate runs on an Azure VM or App Service. Leave the client ID empty for the system-assigned identity.
* **Workload identity (AKS)** - read from `AZURE_TENANT_ID`, `AZURE_CLIENT_ID` and `AZURE_FEDERATED_TOKEN_FILE`, which the AKS workload identity webhook sets.
* **Service principal** - tenant ID, client ID and client secret. The only option outside Azure, and the only one that stores a credential in Warpgate.
* **Azure CLI (development)** - the session of the user running Warpgate, from `az login`. For a workstation only: it is not a service identity and expires with the login.

The two identity modes store no credential in Warpgate. Prefer them when Warpgate runs in Azure.

The vault must use Azure RBAC. Grant Warpgate's identity, on the vault:

* `Key Vault Secrets User` to read secrets
* `Key Vault Crypto User` to [sign SSH certificates](targets/ssh.md#ssh-certificates-signed-by-an-azure-key-vault-key) with a key

If the vault firewall is on, allow Warpgate's outbound IP or use a private endpoint. The backend list shows a badge for each backend, checked each time the list is opened:

* `Healthy` - Warpgate reached the vault and listed its secrets.
* `Reachable, not authorised` - the vault answered but refused to list secrets. This is expected when the identity holds roles on single secrets or keys only. References to those still resolve, so check one with a target before treating it as broken.
* `Unhealthy` - the vault could not be reached or refused to sign Warpgate in. The reason is shown next to the badge.

For Azure Key Vault, `Allowed path prefixes` lists secret and key names. A secret reference is `[name]`, optionally followed by `/[version]`. Without a version, the current one is read.

Secrets and signing keys share this one list, because Key Vault keeps them in separate namespaces that can use the same name. Allowing `ssh-ca` allows both the key `ssh-ca` and a secret named `ssh-ca`. Give them different names if you need them apart.

## Referencing a secret

To use a referenced secret for a target login, click `Use secret backend` next to the password or PK field and choose the backend, secret path and field.

Azure Key Vault secrets hold a single value, so the field is optional. If the secret holds a JSON object, a field picks one of its keys. For example, field `password` reads `s3cr3t` from `{"username": "deploy", "password": "s3cr3t"}`.

References work for:

* SSH, RDP, VNC, MySQL and PostgreSQL target passwords
* Kubernetes bearer tokens and client-certificate private keys
* Warpgate's own SSH client keys: under `Manage` > `SSH keys`, a key can be added by reference instead of pasting it. The referenced field holds the private key in OpenSSH or PKCS#8 PEM format without a passphrase.

## Secret resolution

* The secret is loaded from the backend for every new session and is not stored. Kubernetes targets reuse their upstream API clients for up to 5 minutes.
* Every secret read is logged as a `SecretResolved` audit event, and every certificate request as `SshCertificateIssued`.

## Encryption at rest

The backend's own auth credentials (token, AppRole secret ID or Azure client secret) are stored in Warpgate's database and are covered by [encryption at rest](encryption.md). References are not secret and are stored as-is.

### Up next

* [Encrypting credentials at rest](encryption.md)
* [Running a cluster](clustering.md)
