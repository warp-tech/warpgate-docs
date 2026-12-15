---
title: Vault / OpenBao / Azure Key Vault
description: Fetch target passwords, SSH keys and Kubernetes tokens from HashiCorp Vault, OpenBao or Azure Key Vault at connection time instead of storing them in Warpgate, or have them sign a short-lived SSH certificate per connection.
---

# Secret backends

<div class="badge font-xs text-bg-warning mb-3">v0.30+</div>

Instead of storing target credentials in its own database, Warpgate can fetch them from **HashiCorp Vault** compatible secret stores (e.g. **OpenBao**) or from **Azure Key Vault** when a session is opened. Warpgate stores only a *reference* to the secret in its configuration. The value is read from the backend at connection time and never saved or shown.

A backend's SSH secrets engine, or a key in Azure Key Vault, can also sign SSH certificates ([Vault / OpenBao](targets/ssh.md#ssh-certificates-signed-by-vault-openbao), [Azure Key Vault](targets/ssh.md#ssh-certificates-signed-by-an-azure-key-vault-key)), so that the target SSH server can trust a CA instead of a stored service account credential.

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

### Allowing items by tag

<div class="badge font-xs text-bg-warning mb-3">v0.33+</div>

Instead of listing every name, or besides it, `Allowed tags` admits whatever carries a tag. One tag per line, either:

* `key=value` - the item has the tag `key` with exactly that value
* `key` - the item has the tag `key`, with any value

An item is allowed if the prefixes are empty and no tag is set, **or** a prefix matches, **or** a tag matches. A prefix and a tag add up, they do not both have to match.

* **Azure Key Vault** - the tags of the secret or key. Tags are read from the item when it is used, so a new tag takes effect without restarting anything. A secret reference with a version is allowed if that version carries the tag.
* **Vault / OpenBao** - the KV v2 *custom metadata* of the entry (`vault kv metadata put -custom-metadata=warpgate=true secret/app`). Vault does not accept empty tag values, so use `key=value` there. The token needs `read` on `[mount]/metadata/[path]`, which Warpgate reads once per use.
* **SSH signing roles in Vault / OpenBao** have no tags. Only a path prefix such as `ssh/sign/warpgate` can allow one, so a Vault backend that signs certificates needs a prefix even if everything else is allowed by tag. Warpgate refuses to save a backend that has tags but no prefix while an SSH target signs with it.
* An item that does not exist is refused, as it would be by a prefix.

!!! WARNING "Tag access is allow-list access"
    Whoever can change an item's tags can make it available through this backend: write access to tags (`Key Vault Secrets Officer` or `Key Vault Crypto Officer` in Azure, write access to the `custom_metadata` of the entry in Vault) is the same as the right to add it to the allowed list. Keep it with the people who may decide that, or use prefixes.

### Previewing what is allowed

<div class="badge font-xs text-bg-warning mb-3">v0.33+</div>

`Preview what is allowed` in the backend dialog lists the secrets, keys, KV v2 entries and SSH roles the backend can see, split into those the prefixes and tags allow and those they hide, with their tags. It works on the form as it stands, before saving, so a filter can be tried first. A preview connects to the address in the form with the credentials in the form, just as creating the backend and its health check would. A backend that signs in with an identity of Warpgate's own, such as a Kubernetes service account or an Azure managed identity, can only be previewed at its saved address. If the secret is left blank when editing a saved backend, the stored one is used, as when saving. Disabled and expired items are marked.

* Up to 500 items are shown; a note says when there are more.
* Only names, tags and state are shown, never a value.
* Each preview is recorded as a `SecretBackendBrowsed` audit event. It needs the permission to edit the configuration.
* Listing needs more than reading. In Azure, the `Key Vault Secrets User` and `Key Vault Crypto User` roles above already include it. In Vault it needs `list` on `[mount]/metadata/` of the KV mounts, `read` on `sys/mounts`, and `list` on `[mount]/roles` of the SSH mounts. If the credentials can't list, the preview says so, and references and signing keep working wherever access is granted per item.

## Referencing a secret

To use a referenced secret for a target login, click `Use secret backend` next to the password or PK field and choose the backend, secret path and field.

The backend, secret name, version and field are suggestions as you type: the dialog lists the allowed, usable secrets of the chosen backend, and you can type a name that is not listed. Disabled and expired items, and items the backend's filters hide, are not suggested. The field names of a secret are only read when you click `Load field names`, since that reads the secret itself, and values are never shown. If the backend can't be listed, a hint says why and the inputs stay plain text.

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
