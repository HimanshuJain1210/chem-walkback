import { NextResponse } from "next/server";

// Stage 1: error reports go to the server log (visible in Vercel → Logs, search "ERROR_REPORT").
// Stage 2 moves them into a Supabase table with a teacher inbox.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { conceptId?: string; questionId?: string; message?: string; page?: string } | null;
  const message = body?.message?.toString().slice(0, 2000).trim();
  if (!body?.conceptId || !message) return NextResponse.json({ error: "missing fields" }, { status: 400 });
  console.log(
    "ERROR_REPORT " +
      JSON.stringify({
        at: new Date().toISOString(),
        conceptId: String(body.conceptId).slice(0, 80),
        questionId: body.questionId ? String(body.questionId).slice(0, 80) : null,
        page: body.page ? String(body.page).slice(0, 200) : null,
        message,
      })
  );
  return NextResponse.json({ ok: true });
}
