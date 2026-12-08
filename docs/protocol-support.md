---
title: Protocol support
---

# Protocol support

## SSH

* Ciphers: `chacha20-poly1305`, AES256-GCM, AES256-CTR, AES192-CTR, AES128-CTR.
* Key exchanges ([post-quantum restriction](post-quantum.md)): ML-KEM-768 + X25519, sntrup761 + X25519, ML-KEM-768 + NIST P-256, ML-KEM-1024 + NIST P-384 (post-quantum hybrids), Curve25519, DH GEX SHA-256, DH groups 14-18, ECDH NIST P-256/384/521.
* Keys: `ssh-ed25519`, `ssh-rsa`, `rsa-sha2-512`, `rsa-sha2-256`
* Client keys for targets: Ed25519, RSA and (v0.32.0+) post-quantum `ssh-mldsa44-ed25519`. 
* Host keys: Ed25519, RSA and (v0.32.0+) `ssh-mldsa44-ed25519` (ML-DSA-44 + Ed25519). 
* MACs: HMAC-SHA-1/256/512 with optional ETM.
* Compression: none.
* ✅ Tickets
* ✅ 2FA
* ✅ [Certificate authentication to targets](targets/ssh.md#ssh-certificates-signed-by-vault-openbao), signed by Vault / OpenBao <div class="badge font-xs text-bg-warning">v0.30+</div>

## MySQL

* MySQL text protocol only (prepared statements are not supported)
* As server:
    * Identifies itself as MySQL 8.0.3 (configurable; means you can use MySQL Workbench even if the target is a MariaDB)
    * ✅ TLS (forced)
    * `mysql_clear_password` auth over TLS
* As client:
    * ✅ TLS (optional)
    * ✅ `mysql_native_password` auth
    * ✅ `sha256_password` auth
    * ✅ `caching_sha2_password` auth (incl. MySQL 8.4) <div class="badge font-xs text-bg-warning">v0.27+</div>
    * ✅ AWS RDS IAM auth <div class="badge font-xs text-bg-warning">v0.22+</div>
* ✅ Tickets
* ❌ 2FA
* ❌ MariaDB protocol extensions (such as query progress bars)

## PostgreSQL

* As server:
    * ✅ TLS (forced)
    * `password` cleartext auth over TLS
* As client:
    * ✅ TLS (optional)
    * ✅ `password` auth
    * ✅ `md5` auth
    * ✅ `sha256-scram` auth
* ✅ Tickets
* ✅ 2FA <div class="badge font-xs text-bg-warning">v0.14+</div>

## HTTP

* ✅ HTTP/1.1
* ✅ HTTP/2
* ✅ TLS (as server: forced)
* ✅ Websockets
* ✅ Tickets
* ✅ 2FA

## Kubernetes

<div class="badge font-xs text-bg-warning mb-3">v0.21+</div>

* ✅ API proxy
* ✅ `kubectl` support
* ✅ TLS (forced)
* ✅ Client certificate authentication
* ✅ Bearer token authentication
* ✅ SSO / OIDC authentication via `kubelogin` <div class="badge font-xs text-bg-warning">v0.27+</div>
* ✅ AWS EKS IAM authentication <div class="badge font-xs text-bg-warning">v0.22+</div>
* ✅ Session recording (including `kubectl exec`)
* ✅ 2FA
* ✅ WebSocket streaming (`exec` / `attach` / `logs`)
* ✅ `port-forward` (SPDY and WebSocket) <div class="badge font-xs text-bg-warning">v0.27+</div>
* ✅ Tickets <div class="badge font-xs text-bg-warning">v0.29+</div>
* ❌ Protobuf transfer encoding

## RDP

<div class="badge font-xs text-bg-warning mb-3">v0.27+</div>

* ✅ In-browser desktop client
* ✅ Native RDP clients (mstsc, FreeRDP, Remmina, …)
* ✅ TLS + CredSSP/NLA (both to the target and from the viewer)
* ✅ Session recording
* ✅ Tickets
* ✅ 2FA (collected on an in-session holding screen)
* ✅ Clipboard redirection <div class="badge font-xs text-bg-warning">v0.28+</div>
* ✅ Dynamic resolution / live resize (mstsc and the in-browser client) <div class="badge font-xs text-bg-warning">v0.28+</div>
* ✅ Interactive (non-NLA) logon screen on the target <div class="badge font-xs text-bg-warning">v0.29+</div>
* ✅ Graphics pipeline (MS-RDPEGFX) to the target, required by GNOME Remote Desktop and KDE KRDP - experimental <div class="badge font-xs text-bg-warning">v0.30+</div>
* ❌ Legacy Standard RDP Security

## VNC

<div class="badge font-xs text-bg-warning mb-3">v0.27+</div>

* ✅ In-browser desktop client
* ✅ Native VNC viewers supporting VeNCrypt X509Plain (e.g. TigerVNC)
* ✅ TLS from the viewer (VeNCrypt); optional Apple-DH / ARD (no TLS)
* ✅ Session recording
* ✅ Tickets
* ✅ 2FA (collected on an in-session holding screen)
* ❌ Plain `None` / legacy `VncAuth` to the viewer
* ❌ macOS built-in Screen Sharing client
