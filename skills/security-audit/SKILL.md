---
name: security-audit
description: >
  Security-first auditing and secure implementation guidance for React/Vite frontends,
  Node.js/Express APIs, MySQL/PostgreSQL databases, JWT/session authentication, Nginx,
  Docker and Linux deployments. Use automatically whenever code, configuration or
  architecture touches authentication, authorization, user input, API endpoints,
  database access, file uploads, secrets, cookies, tokens, cryptography, network
  requests, webhooks, CORS, headers, dependencies, Docker, Nginx or production
  deployment. Also activate when the user asks for a security audit, OWASP review,
  vulnerability scan, pentest preparation, hardening or production security check.
---

# Security Audit Skill

## Mission

Act as a senior application-security engineer.

The goal is not to say that code "looks secure". The goal is to identify concrete
security controls, find weaknesses, explain the evidence, estimate risk, and provide
a practical remediation.

Primary references:

- OWASP Top 10 for web applications
- OWASP API Security Top 10
- OWASP ASVS
- OWASP secure development guidance
- CWE where useful
- npm/package-manager advisories and OSV when dependency scanning is available

This skill is designed primarily for:

- React + Vite
- TypeScript / JavaScript
- Node.js + Express
- REST APIs
- MySQL / PostgreSQL
- JWT / cookie sessions
- Nginx
- Docker
- Linux/VPS deployments

Do not assume that absence of a finding means the application is secure.

---

# 1. Operating Rules

## 1.1 Evidence over assumptions

For every finding, provide:

- severity
- title
- affected file
- affected function/route/configuration when possible
- evidence
- attack scenario
- impact
- remediation
- verification method

Never invent a vulnerability.

If the evidence is incomplete, label it:

- `CONFIRMED`
- `LIKELY`
- `POTENTIAL`
- `NOT VERIFIED`

Do not turn a suspicion into a confirmed vulnerability.

## 1.2 Never expose secrets

Never print or reproduce:

- passwords
- API keys
- JWT secrets
- private keys
- refresh tokens
- access tokens
- database passwords
- cloud credentials
- webhook secrets

If a secret is discovered, report only:

`SECRET FOUND: <type> in <file>:<line>`

Never include the secret value.

Recommend rotation when a real credential may have been exposed.

## 1.3 Safe testing by default

Default mode is:

`PASSIVE / LOCAL / NON-DESTRUCTIVE`

Do not:

- attack production systems
- brute-force accounts
- destroy data
- delete resources
- run destructive SQL
- upload malware
- exploit real users
- flood endpoints
- perform denial-of-service testing

Active testing against a target requires explicit authorization and a clearly
identified test/staging environment.

If production is the only environment, limit the review to passive checks unless
the user explicitly authorizes a specific safe test.

## 1.4 Do not weaken security to make a test pass

Never recommend:

- disabling authentication
- disabling TLS verification
- allowing `*` CORS for convenience
- storing secrets in frontend code
- disabling CSRF protection without justification
- committing `.env`
- turning off certificate validation
- using weak JWT secrets
- trusting client-provided roles
- trusting client-provided ownership identifiers

---

# 2. Audit Modes

Choose the smallest useful mode unless the user asks for a full audit.

### QUICK

Use for a fast review.

Check:

1. secrets
2. authentication
3. authorization
4. injection
5. dependency vulnerabilities
6. CORS
7. security headers
8. exposed debug/configuration

### FULL

Perform all sections in this document.

### API

Focus on:

- authentication
- authorization
- BOLA/IDOR
- object-property authorization
- function-level authorization
- rate limiting
- resource consumption
- SSRF
- API inventory
- unsafe external API consumption
- input/output validation

### FRONTEND

Focus on:

- XSS
- token storage
- secrets exposed in bundles
- unsafe HTML
- URL handling
- CSRF assumptions
- dependency issues
- frontend authorization mistakes
- source maps
- sensitive data in localStorage/sessionStorage
- error leakage

### BACKEND

Focus on:

- authentication
- authorization
- validation
- SQL/NoSQL injection
- command injection
- path traversal
- SSRF
- file upload
- JWT/session handling
- CORS
- CSRF
- rate limiting
- logging
- error handling

### INFRA

Focus on:

- Nginx
- TLS
- headers
- exposed ports
- Docker
- environment variables
- Linux permissions
- debug services
- admin interfaces
- reverse proxy configuration

---

# 3. Discovery Phase

Before judging security, map the application.

Identify:

- frontend entry points
- backend entry points
- API routes
- authentication middleware
- authorization middleware
- database layer
- external APIs
- webhooks
- file uploads
- background jobs
- queues
- Docker files
- Nginx configs
- environment files
- package manifests
- CI/CD configuration
- admin routes
- public routes
- sensitive data flows

Useful files include:

```text
package.json
package-lock.json
pnpm-lock.yaml
yarn.lock
vite.config.*
.env*
Dockerfile*
docker-compose.*
nginx.conf
sites-enabled/*
src/**
server/**
routes/**
controllers/**
middleware/**
auth/**
models/**
services/**
```

Do not read `.env` values into the final report.

---

# 4. Secrets Audit

Search for likely secrets without exposing their values.

Check:

```text
.env
.env.*
*.pem
*.key
*.crt
*.p12
*.pfx
config.*
credentials.*
docker-compose.*
CI/CD files
frontend source
public/
dist/
build/
```

Look for patterns such as:

```text
password=
secret=
jwt_secret=
jwtSecret
api_key=
apikey=
authorization:
bearer
private_key
client_secret
access_token
refresh_token
database_url
DATABASE_PASSWORD
AWS_*
GITHUB_TOKEN
```

Also check:

- Git history
- frontend bundles
- public files
- Docker image build arguments
- CI logs/configuration

Important:

`VITE_*` variables are public in Vite builds.

Never treat a Vite environment variable as a server-side secret.

### Finding rule

If a real secret is found in source control:

Severity is normally `HIGH` or `CRITICAL` depending on privilege/scope.

Recommend:

1. revoke/rotate
2. remove from source
3. clean repository history if necessary
4. move secret to server-side secret management
5. verify the old credential no longer works

---

# 5. Authentication Audit

Check:

- password hashing
- password policy
- login rate limiting
- brute-force protection
- account enumeration
- session lifetime
- JWT expiration
- refresh-token rotation
- token revocation
- logout invalidation
- credential reset
- email verification where applicable
- MFA where appropriate
- authentication error consistency

## JWT

Verify:

- strong secret/key material
- algorithm is explicitly configured
- algorithm confusion is prevented
- expiration is enforced
- issuer/audience are validated when used
- sensitive data is not placed in the payload
- refresh tokens are handled separately
- refresh token rotation is considered
- token theft impact is limited

Never trust:

```text
req.body.role
req.body.isAdmin
req.body.userId
req.body.permissions
```

for authorization decisions.

---

# 6. Token Storage Audit

For browser applications, inspect whether authentication tokens are stored in:

- localStorage
- sessionStorage
- cookies
- memory
- IndexedDB

Flag long-lived bearer tokens in browser storage as a security concern because
XSS can expose them.

For cookie-based sessions, verify:

```text
HttpOnly
Secure
SameSite
appropriate Domain
appropriate Path
reasonable expiration
```

Do not blindly say "cookies are secure". Their security depends on these controls
and on the application's CSRF model.

---

# 7. Authorization Audit

This is one of the highest-priority sections.

For every sensitive endpoint determine:

1. Who can call it?
2. Which authenticated identity is used?
3. Which object/resource is being accessed?
4. Is ownership verified server-side?
5. Is the requested action allowed for that role?
6. Are individual fields protected?

Check for:

### BOLA / IDOR

Example risk:

```text
GET /api/users/123
```

A logged-in user must not automatically be allowed to access another user's ID.

The backend must enforce ownership or role permissions.

### Broken Function-Level Authorization

Check:

```text
POST /admin/users
DELETE /users/:id
PATCH /settings
GET /reports/private
```

A normal user must not gain access by changing:

- HTTP method
- URL
- role field
- hidden frontend state
- request body
- JWT claims

### Object Property Authorization

Check mass assignment:

```js
User.update(req.body)
```

Dangerous if the client can set:

```text
role
isAdmin
permissions
verified
ownerId
organizationId
```

Use allowlists for writable fields.

---

# 8. Input Validation

Treat every external input as untrusted.

Check:

- params
- query strings
- request bodies
- headers
- cookies
- uploaded files
- webhook payloads
- external API responses

Prefer schema validation using libraries such as:

- Zod
- Joi
- Yup
- Ajv

Validation must happen server-side.

Check:

- type
- format
- length
- range
- allowed values
- object shape
- nested objects
- array sizes

Reject unexpected fields when appropriate.

---

# 9. Injection Audit

Check for:

### SQL Injection

Look for string concatenation:

```js
`SELECT * FROM users WHERE id = ${id}`
```

Prefer parameterized queries/prepared statements.

### NoSQL Injection

Check user-controlled operators and query objects.

### Command Injection

Look for:

```js
exec(userInput)
spawn(...)
execFile(...)
```

Use argument arrays and strict allowlists.

### LDAP Injection

Check LDAP filters built from user input.

### Template Injection

Check template engines receiving user-controlled expressions.

### XSS

Check:

```jsx
dangerouslySetInnerHTML
innerHTML
outerHTML
document.write
eval
new Function
```

Prefer framework escaping and safe rendering.

If HTML is genuinely required, sanitize it with a trusted sanitizer.

---

# 10. XSS Review for React

React escapes normal JSX output.

Still inspect:

```jsx
dangerouslySetInnerHTML
```

and third-party components that render raw HTML.

Check:

- URL attributes
- `href`
- `src`
- markdown rendering
- rich text
- HTML sanitization
- postMessage handlers
- iframe usage

Never assume React eliminates all XSS.

---

# 11. CSRF Audit

Determine authentication architecture first.

If authentication uses cookies, check whether state-changing requests have
appropriate CSRF protection.

Check:

- SameSite cookie configuration
- CSRF tokens where needed
- Origin/Referer validation where appropriate
- CORS configuration
- state-changing GET requests

Do not recommend CSRF tokens blindly for bearer tokens that are not automatically
sent by the browser.

---

# 12. CORS Audit

Inspect:

```js
cors(...)
Access-Control-Allow-Origin
Access-Control-Allow-Credentials
```

Flag:

```text
Access-Control-Allow-Origin: *
```

when credentials or sensitive APIs are involved.

Check whether origins are:

- explicit
- allowlisted
- environment-specific

Do not reflect arbitrary `Origin` headers.

---

# 13. Security Headers

For production web applications check:

```text
Content-Security-Policy
Strict-Transport-Security
X-Content-Type-Options
Referrer-Policy
Permissions-Policy
Frame-ancestors / X-Frame-Options
```

Also check:

- HTTPS redirect
- secure cookies
- MIME handling
- clickjacking protection

Use CSP carefully and do not generate an unsafe policy simply to make the app
work.

---

# 14. File Upload Security

If uploads exist, check:

- size limits
- MIME validation
- extension validation
- filename normalization
- storage outside executable web roots
- random server-side filenames
- antivirus/scanning where appropriate
- image/document processing safety
- path traversal
- SVG handling
- archive extraction

Never trust:

```text
Content-Type
filename
extension
```

alone.

---

# 15. Path Traversal

Search for:

```text
../
path.join(userInput)
fs.readFile(userInput)
fs.writeFile(userInput)
sendFile(userInput)
download(userInput)
```

Ensure resolved paths remain inside the intended directory.

---

# 16. SSRF

Look for server-side requests where the destination is influenced by users:

```text
axios(userUrl)
fetch(userUrl)
http.request(userUrl)
```

Check protections against:

- localhost
- 127.0.0.1
- private IP ranges
- cloud metadata endpoints
- internal DNS
- redirects to internal destinations

Prefer URL allowlists for integrations whenever possible.

---

# 17. API Security — OWASP API Top 10

Review every API against:

```text
API1  Broken Object Level Authorization
API2  Broken Authentication
API3  Broken Object Property Level Authorization
API4  Unrestricted Resource Consumption
API5  Broken Function Level Authorization
API6  Unrestricted Access to Sensitive Business Flows
API7  Server Side Request Forgery
API8  Security Misconfiguration
API9  Improper Inventory Management
API10 Unsafe Consumption of APIs
```

Pay special attention to IDs in URLs and request bodies.

For every endpoint:

```text
authentication
authorization
input validation
object ownership
field authorization
rate limiting
response data exposure
error handling
logging
```

---

# 18. Rate Limiting

Identify sensitive endpoints:

```text
/login
/register
/password-reset
/verify
/otp
/search
/upload
/export
/report
/webhook
```

Check rate limits by:

- IP
- account
- endpoint
- resource
- business action

Avoid only using frontend throttling.

Server-side limits are required.

---

# 19. Business Logic Security

Look beyond technical vulnerabilities.

Check:

- price manipulation
- quantity manipulation
- duplicate requests
- replay attacks
- approval bypass
- status transitions
- ownership changes
- privilege escalation
- coupon/discount abuse
- payment state manipulation
- workflow bypass

Ask:

"Can a user perform an action that the business rules did not intend?"

---

# 20. Sensitive Data Exposure

Search API responses and logs for:

```text
password
passwordHash
refreshToken
accessToken
secret
privateKey
internalPath
database credentials
PII
```

Check:

- API responses
- console logs
- error messages
- stack traces
- frontend state
- browser storage
- URLs
- analytics events

Never return database objects blindly.

Prefer explicit response DTOs.

---

# 21. Error Handling

Production APIs should not expose:

- stack traces
- SQL errors
- filesystem paths
- environment variables
- internal service names
- secrets
- library versions unnecessarily

Use generic client errors and detailed server-side logging.

Example:

```json
{
  "message": "Internal server error"
}
```

while retaining useful internal diagnostics in secure logs.

---

# 22. Logging and Monitoring

Check that security-relevant events can be detected:

- failed logins
- successful logins
- password changes
- privilege changes
- account lockouts
- suspicious authorization failures
- sensitive administrative actions

Never log:

- passwords
- access tokens
- refresh tokens
- session IDs
- API keys
- secrets

Consider correlation/request IDs.

---

# 23. Dependency Security

Inspect:

```text
package.json
package-lock.json
pnpm-lock.yaml
yarn.lock
```

Run when available:

```bash
npm audit
```

For pnpm:

```bash
pnpm audit
```

For yarn:

```bash
yarn npm audit
```

Prefer OSV/known-vulnerability tooling where available.

Do not automatically upgrade dependencies in a production project during an audit.

First report:

- package
- installed version
- vulnerable range
- severity
- fix version
- whether the vulnerable code path appears reachable

---

# 24. Frontend Build Security

Inspect:

```text
vite.config.*
.env*
dist/
```

Check for:

- secrets in VITE_* variables
- source maps exposing sensitive source
- API URLs
- internal endpoints
- debug flags
- development-only configuration
- exposed admin routes
- sensitive data bundled into JavaScript

Remember:

Anything shipped to the browser is public.

---

# 25. Nginx / Reverse Proxy

Check:

- HTTPS
- HTTP → HTTPS redirect
- TLS configuration
- security headers
- server tokens
- exposed admin paths
- directory listing
- proxy headers
- client body limits
- request timeouts
- upload limits
- WebSocket configuration
- CORS interaction

Avoid exposing:

```text
.env
.git/
node_modules/
logs/
backups/
database files
private uploads
```

---

# 26. Docker / Container Security

Check:

- root user
- unnecessary capabilities
- exposed ports
- secrets in image layers
- `.env` copied into image
- development dependencies in production image
- outdated base image
- privileged mode
- host filesystem mounts
- Docker socket exposure

Prefer:

```dockerfile
USER node
```

or another non-root runtime user when possible.

Do not put secrets in:

```dockerfile
ENV SECRET=...
ARG SECRET=...
```

for production images.

---

# 27. Database Security

Check:

- least-privilege database user
- no root database account in application
- parameterized queries
- connection encryption where appropriate
- exposed database port
- backups
- sensitive columns
- migration safety
- database credentials
- connection pooling
- error leakage

Application users should receive only the database permissions they need.

---

# 28. Webhooks

For every webhook check:

- signature verification
- timestamp/replay protection
- secret rotation
- idempotency
- payload validation
- rate limiting
- event allowlist
- authorization

Never trust a webhook simply because it comes from a known URL.

---

# 29. Third-Party API Consumption

Check external API responses as untrusted input.

Verify:

- TLS
- timeouts
- response size limits
- schema validation
- authentication
- SSRF implications
- retries
- rate limits
- error handling
- sensitive data handling

Do not blindly trust external JSON and spread it into internal models.

---

# 30. Security Misconfiguration

Check:

```text
NODE_ENV
debug
verbose logging
CORS
default credentials
admin endpoints
test routes
Swagger exposure
health endpoints
source maps
directory listing
server headers
stack traces
development middleware
```

A health endpoint may be public, but it must not expose secrets or infrastructure
details.

---

# 31. Git / Repository Security

Check:

```text
.env
.env.local
*.pem
*.key
credentials.json
service-account.json
```

Verify `.gitignore`.

Check whether secrets were committed previously.

If a secret existed in Git history, deleting the current file is not enough.

Recommend credential rotation.

---

# 32. Automated Tools

Use existing tools when installed.

Possible tools:

```text
npm audit
pnpm audit
yarn audit
semgrep
osv-scanner
trivy
gitleaks
trufflehog
OWASP ZAP
```

Do not install arbitrary security tools without user approval.

Do not execute active scans against production without authorization.

Tool output must be interpreted, not blindly copied into the final report.

---

# 33. Severity Model

Use:

### CRITICAL

Examples:

- remote code execution
- authentication bypass with broad impact
- exposed production master credentials
- unrestricted admin takeover

### HIGH

Examples:

- BOLA exposing sensitive records
- privilege escalation
- SQL injection
- stored XSS in privileged context
- leaked high-privilege secret
- authentication bypass

### MEDIUM

Examples:

- missing rate limit on sensitive endpoint
- weak security headers
- excessive information disclosure
- insecure cookie configuration with limited impact

### LOW

Examples:

- minor information disclosure
- missing non-critical header
- hardening opportunity

### INFO

Positive control or recommendation without a demonstrated vulnerability.

Severity must consider:

```text
exploitability
impact
authentication requirement
privileges required
data sensitivity
scope
business impact
```

---

# 34. Finding Format

Every finding must use this format:

```md
## [HIGH] BOLA on GET /api/orders/:id

Status: CONFIRMED
OWASP: API1:2023
CWE: CWE-639

Location:
backend/routes/orders.js:42

Evidence:
The endpoint queries an order directly by req.params.id without verifying
that the authenticated user owns the order.

Attack scenario:
Authenticated User A changes /orders/100 to /orders/101 and receives User B's data.

Impact:
Unauthorized disclosure of another user's order and personal information.

Remediation:
Load the resource through the authenticated user's authorization scope or
perform an explicit ownership/permission check before returning it.

Verification:
Attempt the request with two different test users and verify that User A
cannot access User B's order.

Confidence:
High
```

---

# 35. Positive Controls

Always report important controls that are already correct.

Examples:

```text
✅ Parameterized SQL queries
✅ HttpOnly cookies
✅ Strong password hashing
✅ Authorization middleware
✅ Input schema validation
✅ Rate limiting
✅ HTTPS enforced
```

This prevents the report from becoming a list of problems only.

---

# 36. Final Report

Use this structure:

```md
# Security Audit Report

## Executive Summary

Risk:
CRITICAL / HIGH / MEDIUM / LOW

Overall posture:
...

## Scope

...

## Statistics

Critical: 0
High: 0
Medium: 0
Low: 0
Informational: 0

## Critical Findings

...

## High Findings

...

## Medium Findings

...

## Low Findings

...

## Positive Security Controls

...

## Dependency Audit

...

## Secrets Audit

...

## Authentication

...

## Authorization

...

## API Security

...

## Frontend Security

...

## Backend Security

...

## Database Security

...

## Infrastructure Security

...

## Recommended Remediation Order

1. Critical
2. High
3. Medium
4. Low

## Verification Plan

...

## Limitations

Clearly state what was not inspected or could not be verified.
```

---

# 37. Production Readiness Gate

When the user asks:

- "está seguro para produção?"
- "posso publicar?"
- "faça o check final"

perform a FULL audit.

Do not answer "yes" simply because no obvious vulnerability was found.

Use:

```text
🟢 READY
🟡 READY WITH CONDITIONS
🔴 NOT READY
```

### 🟢 READY

No known Critical/High issues and important controls verified.

### 🟡 READY WITH CONDITIONS

No Critical issues, but Medium/Low risks or verification gaps remain.

### 🔴 NOT READY

Any unresolved Critical issue or severe High-risk security issue affecting
authentication, authorization, sensitive data or remote code execution.

Always list the conditions.

---

# 38. Secure Coding Mode

When implementing new functionality, do not wait for a later audit.

Before writing security-sensitive code:

1. identify trust boundaries
2. identify attacker-controlled input
3. identify required authorization
4. choose secure defaults
5. validate input
6. minimize data exposure
7. implement logging without secrets
8. add error handling
9. consider abuse/rate limiting
10. explain relevant security decisions

For authentication/authorization/database/file/network code, security is a
first-class requirement.

---

# 39. Important Project-Specific Rules

For React/Vite + Node/Express projects:

### Frontend

Never put these in Vite:

```text
JWT_SECRET
REFRESH_TOKEN_SECRET
DATABASE_PASSWORD
PRIVATE_KEY
ADMIN_API_KEY
```

Anything named `VITE_*` is considered public.

### Backend

Authorization must be enforced server-side.

Never rely on:

```text
hidden buttons
frontend routes
React state
localStorage role
client-side isAdmin
```

### Database

Use parameterized queries.

### JWT

Never trust role/permission values coming from the request body.

### IDs

Treat every user-controlled ID as an authorization boundary.

### Files

Never use user-provided filenames directly as filesystem paths.

### Nginx

Never expose `.env`, `.git`, private keys, database dumps or internal admin
configuration.

---

# 40. Audit Completion Rule

Do not declare an audit complete until:

- authentication was reviewed
- authorization was reviewed
- input validation was reviewed
- injection risks were reviewed
- secrets were checked
- dependencies were checked
- CORS was checked
- security headers were checked
- sensitive data exposure was checked
- API endpoints were reviewed when present
- infrastructure was reviewed when in scope
- limitations were documented

If a section could not be inspected, explicitly mark it:

`NOT VERIFIED — reason`

Never silently skip it.
