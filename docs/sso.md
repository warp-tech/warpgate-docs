---
title: Single sign-on (SSO)
---

# Single sign-on

## Intro

Warpgate can use arbitrary OpenID Connect (OIDC) providers to authenticate users based on their verified emails or their [subject IDs](#matching-users-by-subject).

OIDC providers include, but are not limited to:

* Google Accounts
* Sign in with Apple
* GitLab
* Microsoft Azure
* Okta
* Authentik

## Configuration

### External host

Set the primary external domain explicitly via the top-level `external_host` config option:

```diff
+ external_host: warpgate.acme.inc
```

`external_host` must be a bare hostname without a port. You can set the external HTTP port via `http.external_port` (and for other protocols as well - these are used to generate connection instructions in the UI):

```diff
  external_host: warpgate.acme.inc
  http:
    listen: 0.0.0.0:8888
+   external_port: 81
```

### Obtaining app credentials from a provider

You'll need to register your Warpgate instance as an "app" (terminology varies per provider) at the provider and obtain a _Client ID_ and a _Client secret_. You'll need to provide a _Redirect URL_, which will be verified by the SSO provider.

The _redirect URL_ (aka _return URL_) for Warpgate is `https://<warpgate-external-host>/@warpgate/api/sso/return`.

For providers that do not allow the @ sign in the URL (Azure), you can use an underscore instead: `https://<warpgate-external-host>/_warpgate/api/sso/return` (v0.22+ only):

```diff
  sso_providers:
  - name: azure
+   return_url_prefix: _
    provider:
      type: azure
      ...
```

Okta provides excellent guides on registering an app with various providers:

* [Google](https://developer.okta.com/docs/guides/social-login/google/main/#create-an-app-at-the-identity-provider)
* [Apple](https://developer.okta.com/docs/guides/social-login/apple/main/#create-an-app-at-the-identity-provider)
* [GitLab](https://developer.okta.com/docs/guides/social-login/gitlab/main/#create-an-app-at-the-identity-provider)
* [Microsoft Azure](https://docs.microsoft.com/en-us/azure/active-directory/develop/quickstart-register-app)

### Adding credentials to the config file

With a _Client ID_ and a _Client Secret_ in hand, you can add these to the Warpgate config file:

#### Google

```diff
  external_host: warpgate.acme.inc

+ sso_providers:
+ - name: google
+   label: Google login
+   provider:
+     type: google
+     client_id: 1234...
+     client_secret: ABC...
```

#### Microsoft Azure

```diff
  external_host: warpgate.acme.inc

+ sso_providers:
+ - name: azure
+   return_url_prefix: _
+   provider:
+     type: azure
+     client_id: 123...
+     client_secret: ABC...
+     tenant: XYZ...
```


#### Apple

```diff
  external_host: warpgate.acme.inc

+ sso_providers:
+ - name: apple
+   label: Apple ID
+   provider:
+     type: apple
+     team_id: ABC...  # your Apple Team ID
+     client_id: com.warpgate.test  # your Service ID (not the App ID!)
+     key_id: ABC...  # the ID of the key you've created
+     client_secret: ABC...  # Base64 encoded contents of the .p8 private key file you've got from Apple

```

#### Custom


```diff
  external_host: warpgate.acme.inc

+ sso_providers:
+ - name: custom
+   label: ACME SSO
+   provider:
+     type: custom
+     client_id: 123...
+     client_secret: ABC...
+     issuer_url: https://sso.acme.inc
+     scopes: ["email"]
```

> **Authentik**: assign a _Signing Key_ (RSA or ECDSA) to the provider. Without one, Authentik falls back to signing ID tokens with `HS256` and serves an empty `{}` document at its JWKS endpoint, omitting the mandatory `keys` member. Warpgate rejects that document and login fails before the user is ever redirected, with `provider discovery error: Failed to parse server response`.

> **Oracle IDCS** and other providers that host the discovery document apart from the issuer: set `discovery_url` (v0.31+) to the full URL of the discovery document. The document and the ID tokens must still name `issuer_url` as the issuer. [kubectl logins](#kubernetes-kubectl-login-via-sso) discover from `issuer_url` and ignore this setting.

Warpgate does not follow HTTP redirects from a provider (v0.32.0+). 

### Domain handling

There are two possible ways Warpgate can handle SSO when it's servicing multiple domains. Consider the following setup:

* Warpgate itself listens on `warpgate.acme.inc` and has SSO enabled.
* There is an HTTP target bound to `target.warpgate.acme.inc`.

#### Option A: return to the main domain for SSO

When a user logs in at `target.warpgate.acme.inc`, they will be redirected to SSO with a redirect URL constructed from `warpgate.acme.inc`. This means you can keep a single redirect URL in the SSO config, but for the user session to work across domains, every target-bound domain must be a strict subdomain of the `external_host`.

This is the default in Warpgate pre-0.23 and from 0.25 onwards.

#### Option B: stay on the same domain

When a user logs in at `target.warpgate.acme.inc`, they will be redirected to SSO with a redirect URL that retains `target.warpgate.acme.inc` as domain name. This means that the user will remain within the same domain throughout, but every target subdomain needs to be explicitly added to the SSO provider's redirect URL list.

This has briefly been the default in Warpgate 0.24.

In this mode, you can restrict which hosts are accepted as the return URL domain with `return_domain_whitelist`. Requests for any other hostname will be rejected:

```diff
  sso_providers:
  - name: custom
    return_url_domain: host_header
+   return_domain_whitelist:
+   - warpgate.acme.inc
+   - target.warpgate.acme.inc
    provider:
    ...
```

#### Choosing the option

Set `return_url_domain` to either `external_host` or `host_header`:

```diff
  sso_providers:
  - name: custom
    label: ACME SSO
+   return_url_domain: host_header
    provider:
    ...
```

### OIDC audience verification

Normally, the OIDC provider should issue a token that is only valid for Warpgate itself. If this is not possible, you have two options (for `custom` providers only):

* Explicitly whitelist additional trusted audiences:

```diff
  sso_providers:
  - name: custom
    label: ACME SSO
    provider:
      type: custom
      ...
+     additional_trusted_audiences:
+     - one
+     - two
      ...
```

* Fully ignore any additional audiences in the token (v0.13.1+):

```diff
  sso_providers:
  - name: custom
    label: ACME SSO
    provider:
      type: custom
      ...
+     trust_unknown_audiences: true
      ...
```

### Automatically creating users

<div class="badge font-xs text-bg-warning mb-3">v0.13+</div>

Warpgate can automatically create users for new SSO logins. The username is taken from the `preferred_username` OIDC claim (ID token or UserInfo), falling back to the `email` claim if it is missing or empty. Existing users with a matching username need to be linked to their SSO accounts manually (by adding an SSO credential to their credential list). 

```diff
  sso_providers:
  - name: custom
    label: ACME SSO
+   auto_create_users: true
    provider:
    ...
```

### Requiring SSO for a user

Users are linked to their SSO accounts based on their email. If the SSO provider advertises email verification status, Warpgate will require the email to be verified. An SSO credential without a provider matches the email at any provider.

To link a user to SSO, click `Add SSO` in the credentials section, and then (optionally) set SSO as the only accepted credential type for HTTP connections.

![](images/oob-policy.png)
/// caption
Setting SSO as the only authentication method
///

Here, we've also set SSO to be the only allowed login credential for HTTP auth, and have set SSH to use out-of-band web authentication.

> `In-browser auth` (OOB web authentication) means that Warpgate will send a login link to the SSH client and will wait for the user to authenticate themselves in a browser. The auth requirements will be the same as set for the `http` protocol.

```
❯ ssh cwilde:tnt@warpgate.acme.inc -p 2222
----------------------------------------------------------------
Warpgate authentication: please open https://warpgate.acme.inc/@warpgate#/login/31282192-ad29-4fa7-bdc2-5b481d531e58 in your browser

Make sure you're seeing this security key: E E 0 5
----------------------------------------------------------------

(cwilde:tnt@warpgate.acme.inc) Press Enter when done:
```

![](images/sso-buttons.png)
/// caption
Login page with SSO buttons
///


![](images/oob-request.png)
/// caption
In-browser auth request
///

### Matching users by subject

<div class="badge font-xs text-bg-warning mb-3">v0.31.1+</div>

Emails can change or be reassigned at the provider. Set `match_by: subject` to link users by the provider's `sub` claim instead, which the provider never changes:

```diff
  sso_providers:
  - name: custom
    label: ACME SSO
+   match_by: subject
    provider:
    ...
```

In this mode, the email is ignored entirely and doesn't need to be verified or even present. The SSO credential must explicitly indicate the specific SSO provider, since a `sub` is only unique per provider.

The subject field is automatically populated once a user logs in, so once everybody has logged in at least once, you can switch over to `match_by: subject` globally. 

### Setting roles via SSO

With `custom` type OIDC providers, Warpgate can also sync the user's role memberships when they log in.

For that, your provider must set a `warpgate_roles` OIDC claim (a JSON array of role names) either in the ID Token or the UserInfo response. By default, Warpgate will use these names as-is and completely overwrite the user's memberships.

The corresponding optional `warpgate_admin_roles` claim is interpreted as a list of admin roles to apply.

You can also set `role_mappings`/`admin_role_mappings` in the provider's configuration to explicitly map claim values to role names. In this case, only the roles mentioned here will be synced from SSO, and the memberships in other roles won't be affected. The mapped roles are strictly controlled by the claim: if the claim is missing or empty, that removes all managed roles (v0.31+), since providers leave the claim out for users without groups. If Warpgate could not read the UserInfo response, the roles stay unchanged. A mapping value can be a single role name or a list of them (v0.22+). In `role_mappings`, the special `*` key grants roles to any user who has at least one group in the claim, regardless of whether it's mapped (v0.22+). For example:

```yaml
- name: oidc-custom
  label: Custom SSO
  provider:
    type: custom
    client_id: ...
    client_secret: ...
    issuer_url: ...
    scopes: []
    role_mappings:
      'QA group': 'qa'
      Developers: ['dev', 'staging']
      '*': 'everyone'
    admin_role_mappings:
      Admins: 'warpgate:admin'
```

#### Mapping from a `groups` claim

<div class="badge font-xs text-bg-warning mb-3">v0.26+</div>

Some providers (e.g. Okta with an org authorization server) can only emit a standard `groups` claim and do not support arbitrarily-named claims like `warpgate_roles`. In that case, set `roles_claim`/`admin_roles_claim` to the name of the claim that carries the group memberships, and map those groups to Warpgate roles via `role_mappings` / `admin_role_mappings`:

```yaml
- name: oidc-custom
  label: Custom SSO
  provider:
    type: custom
    client_id: ...
    client_secret: ...
    issuer_url: ...
    scopes: ["openid", "groups"]
    roles_claim: groups
    role_mappings:
      'QA group': 'qa'
      Admins: 'warpgate:admin'
```

Warpgate reads the claim from the ID token first, then falls back to the UserInfo response. The claim may be a bare string, an array of strings, or an array of objects - SCIM-style `value`/`display` (RFC 7643) or Oracle IDCS-style `id`/`name` (v0.31+). Groups can be matched either by their stable ID or their display name.

#### Syncing Google Workspace groups

<div class="badge font-xs text-bg-warning mb-3">v0.22+</div>

Google Workspace does not expose group memberships in OIDC claims, but Warpgate can use Google's Directory API to fetch the user's groups during login.

For that you'll need to:

* Create a new Google Cloud [service account](https://console.cloud.google.com/iam-admin/serviceaccounts). Note the _Service Account E-mail_ and _Client ID_.

* Create a new JSON _private key_ for the account and download it.

* Open the key file and copy the `private_key` JSON value from it as-is, including the surrounding quotes.

* Add the new SSO provider properties:

```diff
  - name: google
    label: Google
    provider:
      type: google
      client_id: 123....
      client_secret: GOCSPX...
+     admin_email: admin@acme.inc
+     role_mappings:
+       qa@acme.inc: qa
+     admin_role_mappings:
+       admins@acme.inc: 'warpgate:admin'
+     service_account_email: warpgate@xyz.iam.gserviceaccount.com
+     service_account_key: "-----BEGIN PRIVATE...
```

  * `admin_email` is the email of a Google Workspace admin user that Warpgate will impersonate when calling the Directory API.

* Enable [Admin SDK API](https://console.cloud.google.com/apis/api/admin.googleapis.com).

* Enable [domain-wide delegation](https://admin.google.com/u/4/ac/owl/domainwidedelegation), using your service account's *Client ID* (visible in the [service accounts list](https://console.cloud.google.com/iam-admin/serviceaccounts)) and `https://www.googleapis.com/auth/admin.directory.group.readonly` scope value.


### Logging out

If the provider supports single logout (its discovery document has an `end_session_endpoint`), users who logged in through it can choose between `Log out of Warpgate` and `Log out everywhere`, which also ends their session at the provider.

#### Requiring single logout

<div class="badge font-xs text-bg-warning mb-3">v0.30+</div>

Set `disable_local_logout` to leave only `Log out everywhere` for sessions that logged in through this provider. It has no effect if the provider doesn't support single logout.

```diff
  sso_providers:
  - name: custom
    label: ACME SSO
+   disable_local_logout: true
    provider:
    ...
```

#### Back-channel logout

<div class="badge font-xs text-bg-warning mb-3">v0.30+</div>

Warpgate supports [OpenID Connect Back-Channel Logout](https://openid.net/specs/openid-connect-backchannel-1_0.html): when a user's session at the provider ends, the provider notifies Warpgate directly and Warpgate closes the matching sessions. Without it, logging out at the provider would not automatically log the user out of Warpgate.

Register this as the back-channel logout URL in the provider's client settings:

```
https://<warpgate-external-host>/@warpgate/api/sso/providers/<provider name>/backchannel-logout
```

### Kubernetes (kubectl) login via SSO

SSO providers can also issue tokens for `kubectl` via the `kubernetes` section of the provider config. See [Kubernetes targets](targets/kubernetes.md) for details.

### Hiding password login

If your users primarily use SSO, you can hide or disable password login form via `Config` > `Authentication` > `Login`.
