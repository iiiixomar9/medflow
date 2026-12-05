import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { message, context } = body;

  const hasGemini = !!process.env.GEMINI_API_KEY;
  const hasGroq = !!process.env.GROQ_API_KEY;

  if (!hasGemini && !hasGroq) {
    return NextResponse.json({
      error: "No AI provider configured",
      detail: "Set GEMINI_API_KEY or GROQ_API_KEY in the server environment.",
      suggestion: "The rest of MedFlow continues to work. You can still manage lectures, attendance, and grades.",
    }, { status: 503 });
  }

  // Placeholder for real orchestration
  return NextResponse.json({
    provider: hasGemini ? "gemini" : "groq",
    reply: `I received your request: "${message || "no message"}". Full medical tutoring and document analysis will activate once the provider is called. Context length: ${context ? JSON.stringify(context).length : 0} chars.`,
    note: "This is a connectivity check. Structured actions and validation are ready to be wired.",
  });
}
