---
title: Session recordings
---

# Session recordings

Warpgate can record sessions and replay them from the admin UI:

* Visual terminal replay for SSH and Kubernetes `exec`/`attach`
* Video and input replay for RDP and VNC
* Request and query logs for the HTTP, Kubernetes API, PostgreSQL and MySQL.

Recording is enabled during setup or under `Config` > `Recordings` > `Record sessions`.

## Storage

Recordings are written to the selected `Storage backend`:

* **Local disk** - for a single node or a cluster with a shared filesystem.
* **S3** (v0.27+) - both AWS and compatible providers. On EC2/EKS, Warpgate can authenticate with its IAM role.
* **Azure Blob Storage** (v0.31+) - authenticates through Entra ID with a managed identity, AKS workload identity or a service principal. Storage account keys are not supported. The identity needs the `Storage Blob Data Contributor` role on the storage account or container.

Changing the storage location only affects new recordings and existing files must be copied manually.

With S3 and Azure, a recording is written to a local scratch file while the session runs and uploaded when it ends. The scratch location defaults to `data/recordings-scratch` next to the config file. If that isn't writable - the config in `/etc`, Warpgate running as an unprivileged user - set `Local scratch directory` in the storage settings (S3: v0.30+, Azure: v0.31+). A relative path is resolved against the config file's directory.

### Playback from object storage

By default, the admin UI loads recordings straight from the bucket or container through a short-lived signed URL. This requires the browser to be able to reach the bucket directly and the bucket to carry a CORS rule (see below).

Enable `Serve recordings through Warpgate` (v0.31+) to stream playback through Warpgate instead. This removes the requirement for a CORS rule, and works when the storage is only reachable from Warpgate, e.g. through a private endpoint. The [post-quantum policy](post-quantum.md#services) turns it on when it covers HTTP clients or recording storage.

### S3 bucket CORS policy

When playback isn't served through Warpgate, the bucket needs this CORS policy:

```json
[
  {
    "AllowedOrigins": ["https://warpgate.example.com"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 3000
  }
]
```

On AWS, you can set it up under `Permissions` > `Cross-origin resource sharing`.

MinIO allows every origin by default and doesn't need a policy.

### Azure Blob CORS rule

When playback isn't served through Warpgate, add a CORS rule for the Blob service under the storage account's `Settings` > `Resource sharing (CORS)`: allowed origin `https://warpgate.example.com`, methods `GET` and `HEAD`, allowed headers `*`. CORS rules apply to the whole storage account, not a single container.
