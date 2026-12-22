export const dynamic = 'force-static';

const GEOFEED =
  [
    '# Self-published geofeed as defined in RFC 8805',
    '# Nathan Moore (AS213801) — https://as213801.net',
    '#',
    '# Routes',
    '44.30.111.0/24,US,US-CO,Loveland',
    '2a12:bec4:15f0::/44,US,US-CO,Loveland',
    '2602:f766:b::/48,US,US-CO,Loveland',
  ].join('\r\n') + '\r\n';   // RFC 8805 requires CRLF

export async function GET() {
  return new Response(GEOFEED, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
