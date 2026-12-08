---
title: Post-quantum cryptography
---

# Post-quantum cryptography

<div class="badge font-xs text-bg-warning mb-3">v0.32.0+</div>

Warpgate offers a way to gradually adopt post-quantum key exchange algorithms across the supported protocols, separately in the client-to-Warpgate and Warpgate-to-target directions.

## Accepted algorithms

* **TLS** (HTTP, Kubernetes, MySQL, PostgreSQL, RDP, VNC): TLS 1.3 with `X25519MLKEM768`, `SecP256r1MLKEM768`, `ML-KEM-768` or `ML-KEM-1024`, and `AES-256-GCM`[^1] or `ChaCha20-Poly1305`.
* **SSH**: `ML-KEM-768 + X25519`, `sntrup761 + X25519`, `ML-KEM-768 + NIST P-256` and `ML-KEM-1024 + NIST P-384`, and `chacha20-poly1305`, `AES256-GCM`[^1] or `AES256-CTR`[^1].

[^1]: CNSA 2.0 requires AES-256.

Even without the policy enabled, Warpgate will negotiate post-quantum key exchange and a strong cipher whenever possible.

## Global policy

`Config` > `Cryptography` > `Post-quantum only` offers switch per protocol and direction:

![](./images/pq.png)

* **Clients**: connections from browser and native protocol clients towards Warpgate.
* **Targets**: connections from Warpgate's to targets of that protocol. The switch overrides a target-specific policy if it sets lower level. Warpgate does not support VNC over TLS, which is why the VNC switch is absent.
* **Services**: Warpgate's own connections to the configured adjacent services. See below.

Any changes apply to new connections only.

### Services

* **LDAP**: also forces TLS on for all connected servers.
* **SSO providers**: OpenID requests and the Google Directory API for Google Workspace group sync.
* **Secret backends**: Vault and OpenBao API. 
* **Recording storage**: S3 and Azure Blob Storage APIs. A custom non-HTTPS S3 endpoints will be refused.
* **AWS APIs**: the EC2, EKS, RDS and STS calls behind IAM role authentication.
* **GitOps**: fetching from a Git repository.
* **Analytics**: the usage report, (if enabled).

AWS and Azure credentials from the instance metadata service (IMDS) or a local credential agent are fetched over plain HTTP from a link-local or loopback address. 

Switching **HTTP** for clients or **Recording storage** on will also enforce, the [served through Warpgate](recordings.md#playback-from-object-storage) option to ensure recordings are served from a Warpgate-controlled connection. 

### Avoiding an admin lockout

**HTTP** for clients cannot be activated if your own HTTPS connection does not support PQ key exchange.

## Per-target crypto level

The policy can also be activated for individual targets instead of an entire protocol in each individual target's settings under `Crypto level`.

## Protocol requirements

* **SSH**: OpenSSH 8.5 or newer. Before OpenSSH 9.0, `sntrup761x25519-sha512@openssh.com` has to be added to `KexAlgorithms` in `sshd_config`.
* **RDP**: TLS 1.3 with `X25519MLKEM768` or `SecP256r1MLKEM768`. xrdp and FreeRDP built with OpenSSL 3.5 use it by default. Windows Server 2025 requires enabling them via `Enable-TlsEccCurve`. Enabling only `SecP384r1_MLKEM1024` is not enough. A Kerberos KDC has to be an `https://` KDC proxy. `tcp://`, `udp://` and `http://` KDCs will be refused.

## Post-quantum SSH keys

Warpgate also supports hybrid `ssh-mldsa44-ed25519` (ML-DSA-44 + Ed25519) SSH keys. 

* **Host key**: offered by default except for existing installs where it needs to be manually enabled in under `Config` > `SSH` > `Host keys`. This is to avoid breakage with clients that would report "unknown host key" due to a new host key type. OpenSSH handles this gracefully, but other clients may not.
* **Client key for targets**: enabled by default except for existing installs.

## Cluster peers

Connections between [cluster](clustering.md) nodes always use TLS 1.3 with X25519MLKEM768 and ML-DSA-65 node keys independently of the policy settings.
