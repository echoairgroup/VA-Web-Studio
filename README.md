# VA Web Studio

Custom websites and complete digital platforms for virtual airlines.

VA Web Studio is an independent development practice focused on virtual aviation. The public website presents real work, explains the development process and collects detailed project enquiries. A private administration area lets the developer review enquiries and prepare structured project briefs.

## Product principles

- Work is presented honestly. No invented clients, testimonials, metrics or integrations.
- Each project is scoped around the airline's actual needs.
- Public enquiries are stored server-side. Enquiry data and attachments are private.
- Administrator access is checked in server routes and reinforced with database Row Level Security.
- The interface is responsive, accessible and editorial rather than a generic agency template.

## Stack

- Next.js 16 App Router and React
- TypeScript
- Supabase PostgreSQL, Auth and private Storage
- Zod request validation
- Optional Resend email notifications

## Local development

1. Use Node.js 20.9 or newer.
2. Run npm install.
3. Copy .env.example to .env.local.
4. Configure the Supabase URL, publishable key and server secret.
5. Apply the SQL migration in supabase/migrations to your Supabase project.
6. Run npm run dev.

The public marketing pages work without Supabase credentials. Enquiry submission and administration stay unavailable until Supabase has been configured; the interface explains this instead of pretending that data was saved.

## Supabase setup

Follow docs/operations.md. Create an administrator in Supabase Auth and set the user's app metadata role to admin. Do not use user-editable metadata for authorization.

## Deployment

Deploy to a Node.js host that supports Next.js 16. Vercel is a suitable option. Configure the environment variables before enabling enquiries. Set NEXT_PUBLIC_SITE_URL to the final canonical URL for sitemap and robots metadata.

Never expose SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY in browser code or public environment variables.

## Project status

The repository contains the first implementation of the public website, request wizard, administrator dashboard, request brief export and Supabase migration. External services still require the account configuration described above. A production build and live integration test must be run after dependencies and Supabase credentials are available.

## Portfolio and interactive preview

- `/work` distinguishes the live Echo Air Group project from the fictional Arclight Virtual Airways design concept.
- `/work/arclight` explains the Arclight project and its fictional status.
- `/platform-preview` contains an interactive, browser-only demonstration of pilot, flight-planning and operations interfaces. It uses explicitly labelled illustrative data and does not create bookings or connect to a live airline.
- The project enquiry wizard can optionally save text answers in the current browser tab's session storage. This is opt-in, attachments are not included, and nothing is submitted until the visitor sends the request.

## Preview environment

The growth-preview branch is intended for review before merging. Set `NEXT_PUBLIC_SITE_URL` for the preview deployment so that the generated sitemap contains canonical preview URLs. Do not copy production Supabase secrets into preview unless a separate preview database has been deliberately created and secured.
