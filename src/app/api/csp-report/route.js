// Browsers POST Content-Security-Policy-Report-Only violations here
// (report-uri sends application/csp-report; report-to sends
// application/reports+json). The body is logged and discarded — function
// logs are the only record. Nothing is blocked while the policy is report-only.

export async function POST(request) {
  let body = '';
  try {
    body = await request.text();
  } catch {
    body = '';
  }
  console.log('[csp-report]', body.slice(0, 12000));
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}
