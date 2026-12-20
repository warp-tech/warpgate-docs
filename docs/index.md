---
special: home
title: Warpgate — Open-Source, Clientless Bastion and PAM
description: Self-hosted access to SSH, Kubernetes, databases, web apps and RDP/VNC with SSO, RBAC and session recording—without proprietary client software.
---

<div class="homepage mb-5">
    <div class="row mt-5 jumbo-row">
        <div class="col-lg-6 jumbo">
            <h1>The last bastion.</h1>
            <p class="lead title">Secure access to SSH, HTTPS, RDP, VNC, Kubernetes, PostgreSQL and MySQL targets with SSO and RBAC.</p>
            <p class="lead subtitle">No client app.</p>
            <div class="buttons d-flex flex-column align-items-start">
                <a class="btn btn-success d-block" href="/getting-started-on-docker">Get started with Docker &rarr;</a>
                <a class="btn btn-secondary d-block" href="/getting-started">Get started (native) &rarr;</a>
            </div>
        </div>
        <div class="col-lg-6 d-flex align-items-center">
            <div id="animation-container-home"></div>
        </div>
    </div>

    <section class="trust-strip" aria-label="Made in the EU, used by">
      <div>
          <div class="d-flex align-items-center mb-3">
              <h4>Used by</h4>
              <small class="text-muted ms-auto opacity-50">logos used with explicit permission</small>
          </div>
          <ul class="customer-logos">
              <li><a target="_blank" href="https://www.ufz.de/"><img class="mono" src="./images/customers/ufz.png" alt="UFZ Helmholtz Centre for Environmental Research" /><small>Environmental research centre</small></a></li>
              <li><a target="_blank" href="https://zerodha.com/"><img class="mono" src="./images/customers/zerodha.svg" alt="Zerodha" /><small>Online stock brokerage</small></a></li>
              <li><a target="_blank" href="https://globalcyberalliance.org/"><img class="mono" src="./images/customers/gca.svg" alt="Global Cyber Alliance" /><small>Internet security nonprofit</small></a></li>
              <li><img class="mono" src="./images/customers/undisclosed-1.png" /><small>Warehouse automation provider</small></li>
              <li><img class="mono" src="./images/customers/undisclosed-6.png" /><small>Government IT security office</small></li>
              <li><a target="_blank" href="https://www.sarenet.es/"><img class="mono" src="./images/customers/sarenet.png" alt="Sarenet" /><small>Business ISP and cloud</small></a></li>
              <li><img class="mono" src="./images/customers/undisclosed-3.png" /><small>Government ID verificator</small></li>
              <li><img class="mono" src="./images/customers/undisclosed-5.png" /><small>EU university</small></li>
              <li><a target="_blank" href="https://www.sanfytech.com/en"><img class="mono" src="./images/customers/sanfytech.svg" alt="Sanfytech" /><small>Software development agency</small></a></li>
              <li><img class="mono" src="./images/customers/undisclosed-2.png" /><small>Major water supply operator</small></li>
              <li><img class="mono" src="./images/customers/undisclosed-4.png" /><small>Major payment processor</small></li>
              <li><div class="mono installations">2200+</div><small>self-reported production clusters</small></li>
          </ul>
      </div>
      <div class="trust-separator" aria-hidden="true"></div>
      <div class="made-in-eu">
          <svg viewBox="0 0 60 60" width="52" height="52" aria-hidden="true">
              <defs><polygon id="eu-star" fill="currentColor" points="0.00,-3.60 0.81,-1.11 3.42,-1.11 1.31,0.42 2.12,2.91 0.00,1.38 -2.12,2.91 -1.31,0.42 -3.42,-1.11 -0.81,-1.11"/></defs>
              <use href="#eu-star" x="30.00" y="8.00"/><use href="#eu-star" x="41.00" y="10.95"/><use href="#eu-star" x="49.05" y="19.00"/><use href="#eu-star" x="52.00" y="30.00"/><use href="#eu-star" x="49.05" y="41.00"/><use href="#eu-star" x="41.00" y="49.05"/><use href="#eu-star" x="30.00" y="52.00"/><use href="#eu-star" x="19.00" y="49.05"/><use href="#eu-star" x="10.95" y="41.00"/><use href="#eu-star" x="8.00" y="30.00"/><use href="#eu-star" x="10.95" y="19.00"/><use href="#eu-star" x="19.00" y="10.95"/>
          </svg>
          <span>Sovereign software<br/>Made in EU</span>
      </div>
    </section>

    <div class="row home-block">
        <div class="col col-lg-6">
            <img src="./images/home-startpage.png" />
        </div>
        <div class="col col-lg-6">
            <h2>Elevator pitch</h2>
            <p>
                Warpgate is a fully transparent proxy/bastion for your internal infrastructure that lets you skip manual <code>authorized_keys</code> management and both assign and audit access in a single place.
            </p>
            <p>
                It is an open-source alternative to <a href="/warpgate-vs-teleport/">Teleport</a>, <a href="/warpgate-vs-strongdm/">StrongDM</a> or <a href="/warpgate-vs-boundary/">Boundary</a> — or to a VPN — minus the client apps and connection rituals that your users must learn.
            </p>
            <p>
                Get it running in 15 minutes:
                <ul>
                <li>add your internal targets</li>
                <li>assign them to user groups</li>
                <li>tell your users where to log in.</li>
                </ul> Warpgate gives them a web page with copy-paste connection details and a browser-based terminal – and nothing to install.
            </p>
        </div>
    </div>

    <div class="row home-block">
        <div class="col col-lg-6">
            <img src="./images/home-connection.png" />
        </div>
        <div class="col col-lg-6">
            <h2>No client</h2>
            <p>
                Warpgate directly exposes native protocol listeners.
                <div>Connect your VSCode through it.</div>
                <div>Use it in your <code>DATABASE_URL</code>.</div>
                <div>Connect to your Kubernetes clusters.</div>
                <div>Open RDP and VNC desktops with a native client or in your browser.</div>
                <div>Or just open a terminal in your browser.</div>
            </p>
            <h2>Not a jump host</h2>
            <p>Warpgate handles authentication, and then transparently hands off the connection to the target server, while saving a live session record for audit.</p>
            <p>Built-in 2FA, SSO, brute-force protection and JIT session approvals keep the front door locked.</p>
        </div>
    </div>

    <div class="row home-block">
        <div class="col col-lg-6">
            <img src="./images/home-web-terminal.png" />
        </div>
        <div class="col col-lg-6">
            <h2>No SaaS bullshit</h2>
            <p>
                Warpgate is a single binary (or a Docker image) that you download and run locally on your own infrastructure.
            </p>
            <h2>No paywalls</h2>
            <p>
                Warpgate is 100% open-source, free and will stay this way forever.
            </p>
            <p>
                It is financed through support contracts, and custom-order feature development.
            </p>
            <p>
                This allows it to escape the otherwise inevitable cycle of enshittification.
            </p>
            <a class="btn btn-success" href="/for-business" target="_blank">Pro Support &rarr;</a>
        </div>
    </div>

    <section class="production-foundations" aria-labelledby="production-foundations-title">
        <div class="production-foundations-copy">
            <h2 id="production-foundations-title">Production operations</h2>
            <p>Run multiple Warpgate nodes behind a load balancer, share state through the database, store recordings in S3-compatible object storage or Azure Blob Storage and keep target credentials encrypted at rest or in Vault/OpenBao. Audited <a href="/targets/rdp/">RDP</a> and <a href="/targets/vnc/">VNC</a> desktop access, MFA enforcement and <a href="/approvals/">just-in-time session approvals</a> are all in the free build.</p>
            <a class="production-foundations-cta" href="/for-business/">Need help validating a production deployment? Get maintainer support &rarr;</a>
        </div>
        <div class="production-foundations-links" aria-label="Warpgate production capability documentation">
            <a href="/clustering/"><span>Multi-node clustering</span></a>
            <a href="/encryption/"><span>Credential encryption at rest</span></a>
            <a href="/secret-backends/"><span>Vault / OpenBao secret backends</span></a>
            <a href="/approvals/"><span>Just-in-time approvals</span></a>
            <a href="/gitops/"><span>GitOps</span></a>
            <a href="https://github.com/warp-tech/warpgate/releases/"><span>Release notes</span></a>
        </div>
    </section>

</div>

<section class="automation-section" aria-labelledby="automation-title">
    <div>
        <p class="comparison-eyebrow">Operations</p>
        <h2 id="automation-title">From five targets to hundreds</h2>
    </div>
    <p>Start in the admin UI, then manage larger installations through the API, <a href="/gitops/">GitOps</a>, <a href="https://github.com/warp-tech/terraform-provider-warpgate">Terraform</a>, <a href="/getting-started-on-helm/">Helm</a> or the <a href="/getting-started-on-kubernetes/">community-maintained Kubernetes operator</a>. </p>
</section>

<!--section class="comparison-section" aria-labelledby="comparison-title" data-overflow="false">
    <div class="comparison-heading">
        <div>
            <p class="comparison-eyebrow">At a glance</p>
            <h2 id="comparison-title">How the access models compare</h2>
        </div>
        <p>Compare what users install, where access is enforced, what gets recorded and which infrastructure you operate.</p>
    </div>

    <p class="comparison-scroll-hint" aria-hidden="true">Scroll horizontally to compare &rarr;</p>
    <div class="comparison-scroll" role="region" aria-label="Access gateway comparison" tabindex="0">
        <table class="comparison-table">
            <caption class="visually-hidden">Warpgate compared with an SSH jump host, a VPN, Teleport, StrongDM, HashiCorp Boundary and WALLIX.</caption>
            <thead>
                <tr>
                    <th class="comparison-feature" scope="col">What changes</th>
                    <th class="is-warpgate" scope="col">
                        <span class="comparison-product">Warpgate</span>
                        <span class="comparison-tag">You're here</span>
                    </th>
                    <th scope="col">
                        <a class="comparison-product-link" href="/warpgate-vs-teleport/">
                            <span class="comparison-product">Teleport</span>
                            <span>Full comparison →</span>
                        </a>
                    </th>
                    <th scope="col"><span class="comparison-product">SSH jump host</span></th>
                    <th scope="col"><span class="comparison-product">VPN</span></th>
                    <th scope="col">
                        <a class="comparison-product-link" href="/warpgate-vs-strongdm/">
                            <span class="comparison-product">StrongDM</span>
                            <span>Full comparison →</span>
                        </a>
                    </th>
                    <th scope="col">
                        <a class="comparison-product-link" href="/warpgate-vs-boundary/">
                            <span class="comparison-product">Boundary</span>
                            <span>Full comparison →</span>
                        </a>
                    </th>
                    <th scope="col">
                        <a class="comparison-product-link" href="/warpgate-vs-wallix/">
                            <span class="comparison-product">WALLIX</span>
                            <span>Full comparison →</span>
                        </a>
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th class="comparison-feature" scope="row">Access boundary</th>
                    <td class="is-warpgate is-positive"><strong>Per resource</strong><span>Assign individual services to users or roles.</span></td>
                    <td class="is-positive"><strong>Per resource</strong><span>Role-based access to enrolled resources.</span></td>
                    <td><strong>Usually per host<sup class="comparison-ref"><a href="#comparison-note-jump-host" aria-label="Clarification 1">[1]</a></sup></strong><span>Reach expands from the jump server.</span></td>
                    <td><strong>Usually per network<sup class="comparison-ref"><a href="#comparison-note-vpn" aria-label="Clarification 2">[2]</a></sup></strong><span>Users enter a routed network segment.</span></td>
                    <td class="is-positive"><strong>Per resource</strong><span>Role grants; Enterprise policies can refine access.</span></td>
                    <td class="is-positive"><strong>Per target</strong><span>Role grants authorize sessions to targets.</span></td>
                    <td class="is-positive"><strong>Per resource</strong><span>Authorizations bind user groups to target groups.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">Target provisioning</th>
                    <td class="is-warpgate is-positive"><strong>Once per target</strong><span>Add it in Warpgate; SSH normally requires a Warpgate public key in <a href="/targets/ssh/#authentication-setup"><code>authorized_keys</code></a>.</span></td>
                    <td><strong>Enroll each resource</strong><span>Usually install or configure a Teleport service or agent.</span></td>
                    <td><strong>Usually per user and host<sup class="comparison-ref"><a href="#comparison-note-jump-host" aria-label="Clarification 1">[1]</a></sup></strong><span>Manage target credentials or SSH trust.</span></td>
                    <td><strong>Once per network<sup class="comparison-ref"><a href="#comparison-note-vpn" aria-label="Clarification 2">[2]</a></sup></strong><span>Configure routing and policy; targets stay unchanged.</span></td>
                    <td class="is-positive"><strong>Once per resource</strong><span>Add it to StrongDM; a gateway must be able to reach it.</span></td>
                    <td><strong>Once per target or host set</strong><span>Define the endpoint and its worker path.</span></td>
                    <td class="is-positive"><strong>Once per target</strong><span>Declare the device and account; nothing is installed on targets.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">User setup</th>
                    <td class="is-warpgate is-positive"><strong>Standard clients or browser</strong><span>No Warpgate client to install.</span></td>
                    <td><strong>Teleport client or web</strong><span>Use <code>tsh</code>, Teleport Connect or the Web UI.</span></td>
                    <td><strong>SSH client config</strong><span>Often a <code>ProxyJump</code> entry.</span></td>
                    <td><strong>VPN software or profile</strong><span>Client, browser flow or OS setup varies by provider.</span></td>
                    <td><strong>StrongDM app or CLI</strong><span>A StrongDM client is required.</span></td>
                    <td><strong>Boundary client</strong><span>Use the CLI, Desktop app or Client Agent.</span></td>
                    <td class="is-positive"><strong>Standard clients or browser<sup class="comparison-ref"><a href="#comparison-note-wallix" aria-label="Clarification 7">[7]</a></sup></strong><span>A tunnelling client is needed for databases and other raw-TCP targets.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">Identity</th>
                    <td class="is-warpgate is-positive"><strong>Built in</strong><span>OIDC SSO, TOTP with enforced enrollment, SSH keys, LDAP user import and SSH key sync.</span></td>
                    <td class="is-positive"><strong>Built-in MFA</strong><span>SSO availability depends on edition.</span></td>
                    <td><strong>Assembled from components</strong><span>Usually SSH keys or certificates, PAM and external identity integrations.</span></td>
                    <td><strong>Provider-dependent<sup class="comparison-ref"><a href="#comparison-note-vpn" aria-label="Clarification 2">[2]</a></sup></strong><span>Usually tied to the VPN appliance or IdP.</span></td>
                    <td class="is-positive"><strong>SSO + MFA<sup class="comparison-ref"><a href="#comparison-note-strongdm" aria-label="Clarification 5">[5]</a></sup></strong><span>Native MFA is available; SSO MFA can come from the IdP.</span></td>
                    <td class="is-positive"><strong>Password, OIDC or LDAP<sup class="comparison-ref"><a href="#comparison-note-boundary" aria-label="Clarification 6">[6]</a></sup></strong><span>MFA comes from the OIDC provider.</span></td>
                    <td class="is-positive"><strong>SSO + MFA</strong><span>SAML, OIDC, LDAP/AD, RADIUS, Kerberos and X.509.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">Audit detail</th>
                    <td class="is-warpgate is-positive"><strong>Protocol-aware<sup class="comparison-ref"><a href="#comparison-note-warpgate-audit" aria-label="Clarification 4">[4]</a></sup></strong><span>Queries and API calls; SSH command detection is heuristic.</span></td>
                    <td class="is-positive"><strong>Protocol-aware</strong><span>Detailed audit events across supported resources.</span></td>
                    <td><strong>Connection-level<sup class="comparison-ref"><a href="#comparison-note-jump-host" aria-label="Clarification 1">[1]</a></sup></strong><span>Deeper logs need target-side tooling.</span></td>
                    <td><strong>Network-level</strong><span>Connection metadata, not application activity.</span></td>
                    <td class="is-positive"><strong>Protocol-aware</strong><span>Detailed logs across a broad resource catalog.</span></td>
                    <td><strong>Mixed</strong><span>SSH and RDP aware; other targets use TCP tunnels.</span></td>
                    <td><strong>Mixed<sup class="comparison-ref"><a href="#comparison-note-wallix" aria-label="Clarification 7">[7]</a></sup></strong><span>Aware of its session protocols; raw TCP is captured as packets.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">Session recording</th>
                    <td class="is-warpgate is-positive"><strong>SSH, Kubernetes, RDP + VNC<sup class="comparison-ref"><a href="#comparison-note-warpgate-audit" aria-label="Clarification 4">[4]</a></sup></strong><span>Replay in the admin UI; databases use query logs and HTTP is not replayed.</span></td>
                    <td class="is-positive"><strong>SSH, Kubernetes and desktop</strong><span>Database and app activity is captured as events.</span></td>
                    <td><strong>Not built in</strong><span>Requires separate target-side tooling.</span></td>
                    <td><strong>Not application-aware</strong><span>A VPN does not record target sessions.</span></td>
                    <td class="is-positive"><strong>SSH, RDP + Kubernetes<sup class="comparison-ref"><a href="#comparison-note-strongdm" aria-label="Clarification 5">[5]</a></sup></strong><span>Replayable sessions; databases use query logs.</span></td>
                    <td><strong>SSH and RDP<sup class="comparison-ref"><a href="#comparison-note-boundary" aria-label="Clarification 6">[6]</a></sup></strong><span>Enterprise Plus and HCP Plus only.</span></td>
                    <td class="is-positive"><strong>SSH, RDP, VNC + web</strong><span>Video and terminal replay with real-time monitoring.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">Infrastructure</th>
                    <td class="is-warpgate is-positive"><strong>Single binary + database</strong><span>Runs entirely in your infrastructure.</span></td>
                    <td><strong>Service cluster or cloud</strong><span>Multiple services and enrolled resources.</span></td>
                    <td class="is-positive"><strong>SSH server</strong><span>Small footprint, operated by you.</span></td>
                    <td><strong>Gateway or service</strong><span>Self-hosted and SaaS options exist.</span></td>
                    <td><strong>SaaS control plane</strong><span>You operate gateways or relays.</span></td>
                    <td><strong>Controllers and workers</strong><span>Self-hosted or managed through HCP.</span></td>
                    <td><strong>Appliance or SaaS</strong><span>Self-hosted appliance, cloud image, or WALLIX-hosted.</span></td>
                </tr>
                <tr>
                    <th class="comparison-feature" scope="row">License / model</th>
                    <td class="is-warpgate is-positive"><strong>Apache-2.0</strong><span>Free, with every feature included.</span></td>
                    <td><strong>Restricted Community binaries<sup class="comparison-ref"><a href="#comparison-note-teleport-license" aria-label="Clarification 3">[3]</a></sup></strong><span>Free only for companies with fewer than 100 employees and under US$10M in annual revenue.</span></td>
                    <td class="is-positive"><strong>Usually open source<sup class="comparison-ref"><a href="#comparison-note-jump-host" aria-label="Clarification 1">[1]</a></sup></strong><span>Built from standard SSH components.</span></td>
                    <td><strong>Varies<sup class="comparison-ref"><a href="#comparison-note-vpn" aria-label="Clarification 2">[2]</a></sup></strong><span>Open-source and commercial options.</span></td>
                    <td><strong>Commercial</strong><span>Subscription service.</span></td>
                    <td><strong>Commercial<sup class="comparison-ref"><a href="#comparison-note-boundary" aria-label="Clarification 6">[6]</a></sup></strong><span>Enterprise or HCP; the BUSL Community Edition is archived.</span></td>
                    <td><strong>Commercial</strong><span>Proprietary; subscription per asset or per user.</span></td>
                </tr>
            </tbody>
        </table>
    </div>
    <p class="comparison-footnote">Products and edition boundaries change. Follow the linked comparisons for details and verification dates.</p>
    <ol class="comparison-notes" aria-label="Comparison clarifications">
        <li id="comparison-note-jump-host"><strong>SSH jump host:</strong> “Usually” describes a conventional shared bastion. Firewall rules, SSH restrictions, certificate authorities and additional tooling can centralize credentials, narrow access or add recording; those are deployment choices rather than built-in jump-host capabilities.</li>
        <li id="comparison-note-vpn"><strong>VPN:</strong> Network-level access is common, but VPN and ZTNA products can enforce per-user or per-service policy. Identity, hosting and licensing depend on the selected implementation.</li>
        <li id="comparison-note-teleport-license"><strong>Teleport:</strong> Teleport’s official Community binaries use a commercial license. Free company use requires both fewer than 100 employees and less than US$10M in annual revenue. The source code remains AGPL-3.0. <a href="https://goteleport.com/docs/feature-matrix/">Teleport feature matrix</a>.</li>
        <li id="comparison-note-warpgate-audit"><strong>Warpgate:</strong> SSH command detection is a heuristic audit aid, not a security boundary. Replay is available for SSH, Kubernetes interactive streams, RDP and VNC; databases expose query logs, while HTTP sessions are not replayed. <a href="/targets/ssh/#shell-command-auditing">SSH auditing</a> and <a href="/protocol-support/">protocol support</a>.</li>
        <li id="comparison-note-strongdm"><strong>StrongDM:</strong> Access policies are an Enterprise feature. StrongDM documents session replay for SSH, RDP and Kubernetes; database activity is captured as query logs. <a href="https://docs.strongdm.com/admin/access/policies">Access policies</a> and <a href="https://docs.strongdm.com/admin/audit/logs/view-adminui">audit logs</a>.</li>
        <li id="comparison-note-boundary"><strong>Boundary:</strong> Session recording is edition-dependent: SSH and RDP, in Enterprise Plus and HCP Plus. The source-available Community Edition (BUSL) was archived in October 2026 with no further releases; current Boundary is Enterprise or HCP only. <a href="https://developer.hashicorp.com/boundary/docs/what-is-boundary">Feature matrix</a>, <a href="https://developer.hashicorp.com/boundary/docs/session-recording">session recording</a> and <a href="https://developer.hashicorp.com/boundary/docs/enterprise/licensing">licensing</a>.</li>
        <li id="comparison-note-wallix"><strong>WALLIX:</strong> Bastion is agentless, and clientless for SSH, RDP, VNC and telnet. Databases and other raw-TCP targets use Universal Tunneling, which requires a tunnelling client (WAMUT, WALLIX-PuTTY or OpenSSH) on the workstation and is captured as a PCAP file rather than an interpreted session; Kubernetes has no native support and can only be tunnelled as raw TCP. Verified against the <a href="https://pam.wallix.one/documentation/admin-doc/bastion_en_administration_guide.pdf">Bastion 12.5.0 administration guide</a>.</li>
    </ol>
</section-->

<div class="how-it-be">
    <h2>How does all this work?</h2>
    <p class="mt-5">You download and run a single binary or a Docker container:</p>
    <img src="images/login.png" />

    <p>You add your services:</p>
    <img src="images/adding-ssh.png" />

    <p>
        You add your users and decide who can access what:
        <small class="d-block text-muted">(OIDC SSO supported)</small>
    </p>


    <img src="images/editing-pk.png" />

    <p>Your users get a specially formatted username to connect to targets:</p>

<pre class="text-start">
$ ssh c.wilde:staging-env@warpgate.acme.inc

 Warpgate  Selected target: staging-env
 Warpgate  Host key (ssh-ed25519): AAAAC3[...]

 ✓ Warpgate connected

 root@staging-env ~ $
</pre>

    <p>You get audit and observability:</p>
    <img src="images/ssh-log.png" />

    <p>And they get a web interface with instructions so you don't have to keep explaining it:</p>
    <img src="images/ssh-instructions.png" />

    <p>Sounds good?</p>
    <a class="btn btn-warning" href="/docs">Read the docs</a>

</div>

<style>
    .homepage {
        /* width: 400px; */
    }

    .jumbo-row {
        margin: 10rem 0;
    }

    .jumbo {
        display: flex;
        flex-direction: column;
    }

    .jumbo h1 {
        font-size: 7rem;
        letter-spacing: -0.035em;
        line-height: 6rem;
        margin-bottom: 1rem;
        text-indent: -1rem;
    }

    .jumbo .buttons {
        display: flex;
        gap: 1rem;
        margin-top: 1rem;
        margin-bottom: 1rem;
    }

    #animation-container-home {
        flex: auto;
        padding: 0 50px;
        /* background: #070c1a;
        border-radius: 20px;
        box-shadow: 0 0 1px 1px #ffffff21 inset, 0 1px 3px 1px black; */
    }

    .lead {
        max-width: 442px;
    }

    .title {
        font-size: 1.5rem;
    }

    .jumbo-row {
        margin-bottom: 4rem;
    }

    .trust-strip {
        display: flex;
        align-items: center;
        gap: 2rem;
        margin-bottom: 8rem;
    }

    .made-in-eu {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-shrink: 0;
        color: #fff;
        font-weight: 600;
        white-space: nowrap;
    }

    .trust-separator {
        align-self: stretch;
        border-left: 1px solid rgba(255, 255, 255, 0.2);
    }

    .customer-logos {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem 2rem;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 1.25rem;
        font-weight: 600;
        opacity: 0.7;
    }

    .customer-logos img {
        display: block;
        height: 1.6rem;
        width: auto;
    }

    .customer-logos .mono {
        width: 13rem;
        height: 2.75rem;
    }

    .customer-logos img.mono {
        filter: brightness(0) invert(1);
        object-fit: contain;
        object-position: left;
    }
    
    .customer-logos .installations {
        font-size: 2rem;
    }


    @media (max-width: 767px) {
        .trust-strip {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
        }

        .trust-separator {
            align-self: stretch;
            border-left: 0;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
    }

    .customer-logos small {
        display: block;
        margin-top: 0.4rem;
        font-size: 0.8rem;
        font-weight: 400;
    }

    .home-block {
        font-size: 1.1rem;
        margin-bottom: 5rem;
    }

    .production-foundations {
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.95fr);
        gap: clamp(1.5rem, 4vw, 3.5rem);
        align-items: center;
        margin: -1rem 0 5rem;
        padding: clamp(1.5rem, 4vw, 2.25rem) 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .production-foundations h2,
    .automation-section h2 {
        margin: 0;
        font-size: clamp(1.8rem, 4vw, 3rem);
        line-height: 1.08;
        letter-spacing: -0.035em;
    }

    .production-foundations-copy > p:last-of-type,
    .automation-section > p {
        color: rgba(var(--bs-body-color-rgb), 0.72);
        font-size: 1.05rem;
        line-height: 1.65;
        margin: 1rem 0 0;
    }

    .production-foundations-cta {
        display: inline-flex;
        margin-top: 1rem;
        color: #c3e0a0;
        font-weight: 700;
        text-decoration: none;
    }

    .production-foundations-cta:hover,
    .production-foundations-cta:focus-visible {
        color: var(--bs-body-color);
        text-decoration: underline;
    }

    .production-foundations-links {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.75rem;
    }

    .production-foundations-links a {
        min-height: 4.25rem;
        display: flex;
        align-items: center;
        padding: 0.95rem 1rem;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 0.5rem;
        background: rgba(255, 255, 255, 0.035);
        color: inherit;
        font-weight: 700;
        line-height: 1.25;
        text-decoration: none;
    }

    .production-foundations-links a:hover,
    .production-foundations-links a:focus-visible {
        border-color: rgba(195, 224, 160, 0.45);
        color: #c3e0a0;
    }

    article {
        max-width: 100% !important;
    }

    .automation-section {
        display: grid;
        grid-template-columns: minmax(0, 0.8fr) minmax(280px, 1.2fr);
        gap: 2rem;
        align-items: start;
        margin: clamp(4.5rem, 9vw, 7rem) 0 0;
        padding: 0 0 clamp(3rem, 6vw, 4.5rem);
        border-bottom: 1px solid rgba(255, 255, 255, 0.09);
    }

    .automation-section a {
        font-weight: 700;
    }

    .automation-section span {
        display: block;
        margin-top: 0.55rem;
        color: rgba(var(--bs-body-color-rgb), 0.56);
        font-size: 0.88rem;
    }

    .comparison-section {
        margin: clamp(5rem, 10vw, 8rem) 0 5rem;
        max-width: 100%;
    }

    .comparison-heading {
        display: grid;
        grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.6fr);
        gap: 2rem;
        align-items: end;
        margin-bottom: 1.75rem;
    }

    .comparison-heading h2 {
        max-width: 680px;
        margin: 0;
        font-size: clamp(2rem, 5vw, 3.5rem);
        line-height: 1.05;
        letter-spacing: -0.035em;
    }

    .comparison-heading > p {
        max-width: 440px;
        margin: 0 0 0.2rem;
        color: rgba(var(--bs-body-color-rgb), 0.72);
        font-size: 1.05rem;
        line-height: 1.55;
    }

    .comparison-eyebrow {
        margin: 0 0 0.65rem;
        color: var(--bs-success, #20c997);
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
    }

    .comparison-scroll {
        max-width: 100%;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        border: 1px solid rgba(255, 255, 255, 0.13);
        border-radius: 1.2rem;
        background: rgba(255, 255, 255, 0.025);
        box-shadow: 0 22px 60px rgba(0, 0, 0, 0.2);
        scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
        scrollbar-width: thin;
    }

    .comparison-scroll:focus-visible {
        outline: 3px solid #7ce7c1;
        outline-offset: 4px;
    }

    .comparison-scroll-hint {
        display: none;
        margin: -0.65rem 0 0.75rem;
        color: rgba(var(--bs-body-color-rgb), 0.64);
        font-size: 0.82rem;
        font-weight: 700;
        text-align: right;
    }

    .comparison-section[data-overflow="true"] .comparison-scroll-hint {
        display: block;
    }

    .comparison-table {
        width: 100%;
        min-width: 1555px;
        margin: 0;
        border: 0;
        border-collapse: separate;
        border-spacing: 0;
        table-layout: fixed;
    }

    .comparison-table th,
    .comparison-table td {
        width: 195px;
        padding: 1.15rem 1.1rem;
        border-right: 1px solid rgba(255, 255, 255, 0.09);
        border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        vertical-align: top;
    }

    .comparison-table tr > :last-child {
        border-right: 0;
    }

    .comparison-table tbody tr:last-child > * {
        border-bottom: 0;
    }

    .comparison-table thead th {
        height: 96px;
        padding-top: 1.35rem;
        background: #17171e;
        text-align: left;
        vertical-align: middle;
    }

    .comparison-table .comparison-feature {
        position: sticky;
        left: 0;
        z-index: 2;
        width: 170px;
        background: #17171e;
    }

    .comparison-table thead .comparison-feature {
        z-index: 3;
        color: rgba(var(--bs-body-color-rgb), 0.58);
        font-family: "Work Sans", sans-serif;
        font-size: 0.72rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .comparison-table tbody .comparison-feature {
        color: var(--bs-body-color);
        font-size: 0.9rem;
        line-height: 1.35;
    }

    .comparison-table .is-warpgate {
        position: sticky;
        left: 170px;
        z-index: 1;
        background: #19230d;
        box-shadow: inset 1px 0 rgba(195, 224, 160, 0.16), inset -1px 0 rgba(195, 224, 160, 0.16);
    }

    .comparison-table thead .is-warpgate {
        z-index: 2;
        color: #d9efbf;
        box-shadow: inset 1px 0 rgba(195, 224, 160, 0.2), inset -1px 0 rgba(195, 224, 160, 0.2), inset 0 3px #86bd45;
    }

    .comparison-table tbody tr:hover > * {
        background-color: rgba(255, 255, 255, 0.055);
    }

    .comparison-table tbody tr:hover > .comparison-feature {
        background-color: #202029;
    }

    .comparison-table tbody tr:hover > .is-warpgate {
        background-color: #2b3a16;
    }

    .comparison-product {
        display: block;
        color: inherit;
        font-family: "Poppins", sans-serif;
        font-size: 1rem;
        font-weight: 700;
        line-height: 1.25;
    }

    .comparison-tag {
        display: inline-flex;
        margin-top: 0.45rem;
        padding: 0.22rem 0.5rem;
        border: 1px solid rgba(195, 224, 160, 0.26);
        border-radius: 999px;
        background: rgba(195, 224, 160, 0.08);
        color: #c3e0a0;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
    }

    .comparison-product-link {
        display: block;
        color: inherit;
        text-decoration: none;
    }

    .comparison-product-link > span:last-child {
        display: block;
        margin-top: 0.45rem;
        color: rgba(var(--bs-body-color-rgb), 0.62);
        font-size: 0.74rem;
        font-weight: 600;
    }

    .comparison-product-link:hover > span:last-child,
    .comparison-product-link:focus-visible > span:last-child {
        color: var(--bs-body-color);
    }

    .comparison-product-link:focus-visible {
        outline: 2px solid #7ce7c1;
        outline-offset: 5px;
        border-radius: 0.15rem;
    }

    .comparison-ref {
        margin-left: 0.18em;
        font-family: "Work Sans", sans-serif;
        font-size: 0.7em;
        font-weight: 700;
        line-height: 1;
        vertical-align: super;
    }

    .comparison-ref a {
        color: #8dc9de;
        text-decoration: none;
    }

    .comparison-ref a:hover,
    .comparison-ref a:focus-visible {
        color: #c7ebf7;
        text-decoration: underline;
    }

    .comparison-table td strong,
    .comparison-table td span {
        display: block;
    }

    .comparison-table td strong {
        margin-bottom: 0.38rem;
        color: var(--bs-body-color);
        font-size: 0.91rem;
        line-height: 1.35;
    }

    .comparison-table td.is-positive > strong {
        display: flex;
        gap: 0.48rem;
        align-items: flex-start;
    }

    .comparison-table td.is-positive > strong::before {
        content: "✓";
        display: inline-grid;
        flex: 0 0 1.05rem;
        width: 1.05rem;
        height: 1.05rem;
        margin-top: 0.08rem;
        place-items: center;
        border-radius: 50%;
        background: #86bd45;
        color: #10150a;
        font-family: system-ui, sans-serif;
        font-size: 0.68rem;
        font-weight: 900;
        line-height: 1;
    }

    .comparison-table td span {
        color: rgba(var(--bs-body-color-rgb), 0.64);
        font-size: 0.82rem;
        line-height: 1.45;
    }

    .comparison-table td.is-warpgate span {
        color: rgba(226, 241, 208, 0.74);
    }

    .comparison-table code {
        padding: 0;
        background: transparent;
        color: inherit;
        font-size: 0.9em;
    }

    .comparison-footnote {
        margin: 0.85rem 0 0;
        color: rgba(var(--bs-body-color-rgb), 0.52);
        font-size: 0.78rem;
    }

    .comparison-notes {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem 2rem;
        margin: 1.25rem 0 0;
        padding: 1.15rem 0 0 1.35rem;
        border-top: 1px solid rgba(255, 255, 255, 0.09);
        color: rgba(var(--bs-body-color-rgb), 0.58);
        font-size: 0.78rem;
        line-height: 1.55;
    }

    .comparison-notes li {
        padding-left: 0.2rem;
        scroll-margin-top: 2rem;
    }

    .comparison-notes li::marker {
        color: #8dc9de;
        font-weight: 700;
    }

    .comparison-notes strong {
        color: rgba(var(--bs-body-color-rgb), 0.82);
    }

    .how-it-be {
        text-align: center;
        margin-top: 3rem;
    }

    .how-it-be h2 {
        font-size: calc(1.375rem + 1.5vw);
    }

    .how-it-be p {
        font-size: 1.2rem;
    }

    .how-it-be img,
    .how-it-be pre{
        max-width: calc(min(100%, 500px));
        margin: 0 auto 2rem;
    }

    @media (max-width: 767px) {
        .production-foundations,
        .automation-section {
            grid-template-columns: 1fr;
        }

        .production-foundations-links {
            grid-template-columns: 1fr;
        }

        .comparison-heading {
            grid-template-columns: 1fr;
            gap: 1rem;
        }

        .comparison-scroll {
            border-radius: 0.85rem;
        }

        .comparison-table {
            min-width: 1495px;
        }

        .comparison-table .is-warpgate {
            position: static;
        }

        .comparison-table th,
        .comparison-table td {
            padding: 1rem 0.9rem;
        }

        .comparison-notes {
            grid-template-columns: 1fr;
        }
    }
</style>
