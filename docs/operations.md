# Operations and deployment guide

This document is the operator checklist for VA Web Studio. Complete it before accepting a real enquiry.

## 1. Required accounts and environment

Create a Supabase project and choose a hosting region appropriate for the people whose information will be collected. Record the chosen region in the privacy notice and check the provider's data-processing terms.

Copy `.env.example` to `.env.local` for local work, or add the values as deployment environment variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical public URL used by sitemap and robots |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Publishable browser/SSR key |
| `SUPABASE_SECRET_KEY` | Yes for requests | Server-only secret used to create requests and private upload links |
| `RATE_LIMIT_SALT` | Recommended | Random secret used when hashing visitor IPs for the database rate limiter |
| `ADMIN_EMAILS` | Optional | Additional comma-separated administrator email allowlist |
| `RESEND_API_KEY` | Optional | Sends request notifications |
| `RESEND_FROM_EMAIL` | Optional | Verified sender address for notifications |
| `NOTIFICATION_EMAIL` | Optional | Administrator notification recipient |

Older Supabase projects may use `SUPABASE_SERVICE_ROLE_KEY` instead of `SUPABASE_SECRET_KEY`. Keep either value server-only. Never add a secret to a `NEXT_PUBLIC_*` variable, source file, issue, screenshot or client message.

## 2. Database and private file storage

1. Open the Supabase project's SQL Editor.
2. Apply the complete migration at `supabase/migrations/202612280001_initial_schema.sql`.
3. Check that the migration created `project_requests`, `project_request_notes`, `project_request_events`, the private `private.request_rate_limits` table, the request-submission RPC and the private `request-assets` bucket.
4. Confirm Row Level Security is enabled for all three public tables.
5. Keep the `request-assets` bucket private. The application creates short-lived signed URLs only after an administrator session is verified.

The public form calls the database RPC from a server route. Anonymous and ordinary authenticated clients are not granted direct insert or select access to project requests.

## 3. Create the first administrator

There is no public sign-up page. Create the administrator manually in Supabase Authentication.

1. In Supabase Authentication, create the administrator user and verify the email address.
2. In the SQL Editor, assign the role in `raw_app_meta_data` (not user-editable `raw_user_meta_data`):

```sql
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'YOUR-ADMIN-EMAIL';
```

3. If `ADMIN_EMAILS` is set in the deployment, include the exact same email address there.
4. Sign in at `/admin/login`.
5. Confirm the dashboard loads and a normal non-admin user cannot open `/admin`.

The application checks the signed-in user's verified JWT claims and the server-controlled `app_metadata.role`. Database Row Level Security independently checks the same app metadata. Never use user metadata for administrator privileges.

## 4. Email notifications

Email notifications are optional. To enable them:

1. Configure a Resend account and verify the sending domain/address.
2. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `NOTIFICATION_EMAIL`.
3. Submit a controlled test enquiry and check both the administrator and requester inboxes.
4. Confirm the site reports a saved enquiry even if the notification provider is temporarily unavailable.

Do not state that notifications are active until this end-to-end test passes.

## 5. Local development and checks

Use Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
# Add the Supabase values to .env.local
npm run typecheck
npm run build
npm run dev
```

Before a public launch, test at least:

- Every public route and navigation link.
- The request wizard on desktop and a narrow mobile viewport.
- Required-field validation, back navigation and conditional feature questions.
- Successful form submission and the database record.
- Rejection of malformed requests and disallowed attachment types.
- The database-backed per-IP rate limit.
- Administrator sign-in, sign-out and non-admin denial.
- Request detail view, status changes, internal notes, brief download and signed attachment access.
- Email success and email-provider failure paths.
- Keyboard navigation, focus visibility and form labels.

A successful static build is not a substitute for testing the live Supabase integration.

## 6. Deployment

1. Import `echoairgroup/VA-Web-Studio` into the chosen Next.js host.
2. Use the repository root as the project root and the default Next.js build settings.
3. Add the environment variables above to the production environment.
4. Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS URL.
5. Deploy and verify the public pages, `/robots.txt`, `/sitemap.xml` and `/admin/login`.
6. Apply any database migration before enabling public requests.
7. Submit and review a controlled request in production.
8. Remove test enquiries and attachments before announcing the service.

The repository does not include any credentials. The public website can render without Supabase configuration, but the request form correctly stays unavailable until the database setup is complete.

## 7. Privacy and data retention

Before public submissions are enabled, complete the privacy notice with the operator's contact details, hosting region and the actual providers in use. Review whether any additional legal operator information is required.

The current privacy page describes a proposed 12-month review period for enquiries that do not become projects. That review is an operational responsibility; no automatic deletion schedule is included in this first release. Set a recurring manual review or implement and test a scheduled retention job before treating the period as a guaranteed deletion deadline.

Only share client work in the public portfolio with the airline's permission. Do not put private request contents, personal contact details, uploaded files or credentials in public repositories, issues or portfolio pages.

## 8. Operational boundaries

- A submitted enquiry is not an accepted contract.
- Scope, price, dates, ownership, third-party costs and handover must be agreed before development.
- Third-party integrations are only promised after current API support and permissions are verified.
- The airline should retain ownership of its domain and provider accounts.
- Backups, restoration and database maintenance must be configured and periodically tested in the Supabase project.
