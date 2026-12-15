---
title: Adding SSH targets
---

# Adding SSH targets

## Authentication setup

### Public-key auth

Warpgate has its own set of SSH keys which the target host must trust in order for connections to work.

The keys are stored in Warpgate's database and shared across all nodes of a cluster, so you never need to copy them between nodes by hand. On a fresh install Warpgate generates an Ed25519 and an RSA key automatically. Any keys found in the legacy on-disk location are imported into the database once, on first startup.

Manage the keys on the `Manage` > `SSH keys` page of the Admin UI:

![](../images/ssh-keys.png)
/// caption
Warpgate's public keys
///

<div class="badge font-xs text-bg-warning mb-3">v0.27+</div>

* **Generate** a new Ed25519 or RSA key,
* **Import** an existing private key (OpenSSH or PKCS#8 PEM format, without a passphrase),
* **reference** a private key kept in a [secret backend](../secret-backends.md) (v0.30+),
* **rename** a key,
* mark one or more keys as **default**,
* **delete** any key, except the last remaining one.

*Default* keys are the ones offered to a target that doesn't select a specific key (see [Choosing a key per target](#choosing-a-key-per-target) below).

You can also list the public keys with the `warpgate client-keys` CLI command:

```
$ warpgate client-keys
13:59:41  INFO Using config: "/etc/warpgate.yaml" (users: 1, targets: 2, roles: 1)
Warpgate SSH client keys:
(add these to your target's authorized_keys file)

ssh-ed25519 AAAAC3NzaC1lZDI1NTE[...]aM+3RBsT5 client-ed25519 (default)
rsa-sha2-256 AAAADHJzYS[...] client-rsa (default)
```

Copy one of them and paste it at the end of the `~/.ssh/authorized_keys` file on the target host (each target host OS user has their own `authorized_keys` file and you will need to create it if it doesn't exist yet).

#### Choosing a key per target

<div class="badge font-xs text-bg-warning mb-3">v0.27+</div>

An SSH target using public-key authentication is offered every *default* key by default. When editing the target, you can instead pick a **specific key** from the drop-down — useful when a host trusts only one particular key. If that key is later deleted, the target falls back to the default keys.

### SSH certificates signed by Vault / OpenBao

<div class="badge font-xs text-bg-warning mb-3">v0.30+</div>

Warpgate can obtain short-lived Ed25519 certificates from a Vault / OpenBao [secret backend](../secret-backends.md) instead of storing credentials. In this case, the target server only needs to trust the CA, not Warpgate directly. 

The issued certificate's key ID is `warpgate:<username>:<session ID>` and `sshd` logs it, providing attribution even with a shared access principal:

```
Accepted publickey for root from 10.0.0.5 port 50122 ssh2: ED25519-CERT SHA256:[...] ID warpgate:c.wilde:3f6c[...] (serial 8126[...]) CA ED25519 SHA256:[...]
```

Mount an SSH secrets engine with a signing key and create a role for Warpgate:

```
vault secrets enable ssh
vault write ssh/config/ca generate_signing_key=true key_type=ed25519
vault write ssh/roles/warpgate - <<EOF
{
  "key_type": "ca",
  "allow_user_certificates": true,
  "allow_user_key_ids": true,
  "allowed_users": "root,deploy",
  "default_extensions": {"permit-pty": ""}
}
EOF
```

* `allow_user_key_ids` is required, since Warpgate always sets the key ID
* `allowed_users` limits which accounts can be signed for
* Extensions come from the role. `permit-pty` is required for interactive PTY sessions, and port forwarding needs `permit-port-forwarding`.
* Warpgate asks for a 5-minute certificate, so a `max_ttl` on the role must be at least `5m`

The backend's token needs `update` on `ssh/sign/warpgate`. If the backend has [allowed path prefixes](../secret-backends.md#connecting-a-backend), one of them must cover `ssh/sign/warpgate`. Signing roles have no tags, so [allowed tags](../secret-backends.md#allowing-items-by-tag) cannot allow one.

On each target, [trust the CA](#trusting-the-ca-on-the-target) using its public key from `vault read -field=public_key ssh/config/ca`.

Then choose `Certificate signed by a secret backend's SSH CA` as the target's authentication and enter the mount and role. Both fields suggest the SSH engines and roles the backend lists and allows; type them if it can't list.

### SSH certificates signed by an Azure Key Vault key

<div class="badge font-xs text-bg-warning mb-3">v0.33+</div>

With an [Azure Key Vault backend](../secret-backends.md#azure-key-vault), the CA is a key in the vault. Warpgate builds a certificate for each connection and Key Vault signs it, so the CA private key never leaves the vault.

* Certificates are valid for 10 minutes, starting 5 minutes in the past to allow for clock drift.
* The key ID is `warpgate:<username>:<session ID>`, as with Vault.
* The principal is the target's `username`.
* Extensions are `permit-pty` and `permit-port-forwarding`.
* Supported keys: EC P-256, P-384 and P-521, and RSA (signed with `rsa-sha2-512`).

**1. Create the CA key** (needs `Key Vault Crypto Officer` on the vault, only for this step):

```
az keyvault key create --vault-name my-vault --name warpgate-ssh-ca \
  --kty EC --curve P-256 --ops sign verify
```

**2. Allow Warpgate to sign.** Grant Warpgate's identity `Key Vault Crypto User` on the vault. It can then sign and read the public key, but cannot export, change or delete the key. To limit it to this key alone, grant the role on the key instead of the vault:

```
az role assignment create --role "Key Vault Crypto User" \
  --assignee <warpgate identity object or client ID> \
  --scope "$(az keyvault show -n my-vault --query id -o tsv)/keys/warpgate-ssh-ca"
```

If the backend has [allowed path prefixes](../secret-backends.md#azure-key-vault), one of them must be the key name, or the key must carry one of its [allowed tags](../secret-backends.md#allowing-items-by-tag). Changing a key's tags needs `Key Vault Crypto Officer`, and lets whoever holds it make the key available to Warpgate.

**3. Export the public key** in OpenSSH format:

```
az keyvault key download --vault-name my-vault --name warpgate-ssh-ca \
  --encoding PEM --file warpgate_ca.pem
ssh-keygen -i -m PKCS8 -f warpgate_ca.pem > warpgate_ca.pub
ssh-keygen -lf warpgate_ca.pub
```

Note the fingerprint. `sshd` logs it on every login signed by this CA.

**4. Configure the target.** On each target, [trust the CA](#trusting-the-ca-on-the-target) using `warpgate_ca.pub`. On Azure VMs without SSH access yet, `az vm run-command invoke --command-id RunShellScript` can apply it. The VM itself never contacts Key Vault.

**5. Configure Warpgate.** Choose `Certificate signed by a secret backend's SSH CA` as the target's authentication, select the Azure Key Vault backend and enter the key name. The field suggests the signing keys the backend allows, and refreshes when you change the backend. In a GitOps file:

```yaml
apiVersion: warpgate/v1
kind: Target
metadata:
  name: my-azure-vm
spec:
  options:
    ssh:
      host: 10.0.0.4
      username: azureuser
      auth:
        kind: certificate
        backend: my-vault
        role: warpgate-ssh-ca
```

Warpgate always signs with the key's current version. After rotating the key, add the new public key to the targets before removing the old one.

### Trusting the CA on the target

Add the CA public key to a file, one key per line. Keep the previous key during a CA rotation:

```
install -m 644 warpgate_ca.pub /etc/ssh/warpgate_ca.pub
```

Point `sshd` at it in a drop-in file such as `/etc/ssh/sshd_config.d/50-warpgate.conf`:

```
TrustedUserCAKeys /etc/ssh/warpgate_ca.pub
```

Then check and reload. The unit is `sshd` on RHEL-based systems:

```
sshd -t && systemctl reload ssh
sshd -T | grep -i trustedusercakeys
```

!!! warning "Only the first `TrustedUserCAKeys` counts"
    `sshd` uses the first value it reads for each option and ignores later ones. Files in `sshd_config.d/` are read where `sshd_config` includes them, which is usually at the top, so a `TrustedUserCAKeys` line already set there overrides one added at the end of `sshd_config`. `sshd -T` shows the value in effect.

By default the certificate's principal must equal the login user. To map principals differently, see `AuthorizedPrincipalsFile` in `sshd_config(5)`. `ssh-keygen -lf /etc/ssh/warpgate_ca.pub` on the target must show the same fingerprint as the CA. A successful login is logged with that fingerprint:

```
Accepted publickey for azureuser from 10.0.0.5 port 52144 ssh2: ED25519-CERT SHA256:[...] ID warpgate:c.wilde:3f6c[...] (serial 5033[...]) CA ECDSA SHA256:[...]
```

### Password authentication

Although not recommended, you can use a password to authenticate against a target instead. The password can be a [secret backend](../secret-backends.md) reference (v0.30+).

### AWS EC2 Instance Connect

<div class="badge font-xs text-bg-warning mb-3">v0.22+</div>

If Warpgate runs on an EC2 instance, it can authenticate to EC2 SSH targets using **EC2 Instance Connect** — no key or password is stored on the target. Select **IAM Role** as the target's authentication method (this option only appears when Warpgate detects it is running on EC2).

When a user connects, Warpgate looks up the EC2 instance by its IP address, pushes its managed public key to the instance via EC2 Instance Connect, and authenticates with it. The target `username` is used as the instance OS user (e.g. `ec2-user`).

Warpgate's IAM role needs `ec2:DescribeRegions`, `ec2:DescribeInstances` and `ec2-instance-connect:SendSSHPublicKey`.

## Connection setup

Log into the Warpgate admin UI and navigate to `Manage` > `Targets` > `Add a target` and give the new target a name:

![](../images/adding-ssh.png)
/// caption
Adding an SSH target
///

Fill out the connection and authentication info and click `Update configuration`, for example:

![](../images/ssh-config.png)
/// caption
SSH target configuration
///

The target should show up on the Warpgate homepage for users that are allowed to access it:

![](../images/ssh-on-home.png)
/// caption
SSH target on the start page
///

Users will be able to click the entry to connect to it directly via a web-based terminal (v0.24+) and/or obtain connection instructions for their own SSH client:

![](../images/webssh.png)
/// caption
Web-based SSH terminal
///

![](../images/ssh-instructions.png)
/// caption
SSH connection instructions
///

The web-based terminal can be turned off globally (v0.26+) under `Config` > `UI` > `Web clients`, leaving users with connection instructions only.

## Client setup

Now, fire up your favorite SSH client and try connecting to Warpgate:

* Host: the Warpgate host
* Port: the Warpgate SSH port (default: 2222)
* Username: `admin:<target-name>`, in this example: `admin:vm1`
* Password: your Warpgate admin password

When connecting for the first time, Warpgate will ask you to check and confirm the target host's SSH host key fingerprint (which you really should do).

Here's what it looks like with OpenSSH:

```
$ ssh c.wilde:staging-env@warpgate.acme.inc
c.wilde:staging-env@warpgate.acme.inc's password:

 Warpgate  Selected target: staging-env
 Warpgate  Host key (ssh-ed25519): AAAAC3[...]
 Warpgate  There is no trusted ssh-ed25519 key for this host.
 Warpgate  Trust this key? (y/n)

 ✓ Warpgate connected

 root ~   $
```

From this point on, you can use this as a normal SSH connection, including SFTP etc.

While your SSH session is running, you'll be able to see its status in the Admin UI:

![](../images/ssh-log.png)
/// caption
SSH session log
///

Click the shell session entry in the `Recordings` section for a live view and replay of the terminal session:

![](../images/ssh-recording.png)
/// caption
SSH session recording
///

## Shell command auditing

<div class="badge font-xs text-bg-warning mb-3">v0.27+</div>

For interactive shell sessions, Warpgate will try to record the commands a user types as separate log entries for auditing. Detected commands appear tagged with `Shell command` entries in the session log.

This is a **heuristic audit aid, not a security boundary**: it is impossible to prevent a user from purposely obscuring their inputs in an unlimited shell.

## Connecting to legacy servers

By default Warpgate only offers modern, secure key-exchange and encryption algorithms. To reach an older device that only supports legacy algorithms (SHA-1 key exchanges - DH group 1, DH group 14 and DH GEX (v0.31+) - AES-CBC/3DES, HMAC-SHA1, RSA-SHA1 or DSA), enable **Allow insecure algorithms**.

### Up next

* [User authentication](../auth.md)
