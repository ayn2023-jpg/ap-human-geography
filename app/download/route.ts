import completeStudySet from '../../public/downloads/atlas-complete.html?raw';

// Only course content is embedded. Accounts, scores, and bookmarks are never exported.
export function GET() {
  return new Response(completeStudySet, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Disposition': 'attachment; filename="atlas-complete.html"',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-cache',
    },
  });
}
