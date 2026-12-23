import type { APIRoute } from 'astro';

// ARCHIVE: project frozen/suspended and renamed to O [Oxygen] Agent; no longer current.
// The archived site does not collect new leads or forward personal data to legacy sinks.
export const prerender = false;

const archivedResponse = () => new Response(
  JSON.stringify({
    error: 'ARCHIVE: Fathom is frozen and renamed to O [Oxygen] Agent. New deployment or access requests are not accepted.',
  }),
  { status: 410, headers: { 'Content-Type': 'application/json' } }
);

export const POST: APIRoute = archivedResponse;
export const GET: APIRoute = archivedResponse;
