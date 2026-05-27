// RSVP submission endpoint.
//
// Stores each response in two places (whichever you prefer to read from):
//
//   1. Vercel logs — every submission is written via console.log with the
//      "[RSVP]" prefix, viewable in the Vercel dashboard → Logs tab or
//      via `vercel logs` from the CLI. Zero setup required.
//
//   2. Optional webhook — if the `RSVP_WEBHOOK_URL` environment variable is
//      set (e.g. a Google Apps Script web app, Discord webhook, Zapier, or
//      Make.com endpoint), the response is forwarded there as JSON. This is
//      the easiest way to collect responses in a Google Sheet.

export const dynamic = "force-dynamic";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));

  const record = {
    guest: typeof body.guest === "string" ? body.guest.slice(0, 120) : "Guest",
    attendance: body.attendance === "yes" ? "yes" : "no",
    guests: typeof body.guests === "number" && body.guests > 0 ? body.guests : null,
    message: typeof body.message === "string" ? body.message.slice(0, 500) : "",
    submittedAt: new Date().toISOString(),
  };

  console.log("[RSVP]", JSON.stringify(record));

  const webhook = process.env.RSVP_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error("[RSVP] webhook forward failed:", err);
    }
  }

  return Response.json({ ok: true });
}
