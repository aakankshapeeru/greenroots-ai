// app/api/green-llm/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  try {
    const res = await fetch("http://localhost:11434/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3", // you pulled this one
        messages: [
          {
            role: "system",
            content:
              "You are GreenRoots AI, a friendly sustainability and gardening coach for teenagers. Always give EXACTLY 3 simple, low-cost, safe steps + 1 fun eco quest with an emoji. Keep it under 120 words. Use fun tone.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        {
          reply: `⚠️ Ollama error: ${data.error || "unknown error"}`,
        },
        { status: 500 }
      );
    }

    const text =
      data.choices?.[0]?.message?.content?.trim() ||
      "🌱 Local model did not return a reply.";

    return NextResponse.json({ reply: text });
  } catch (err: any) {
    // this hits if Ollama isn't running or port blocked
    return NextResponse.json(
      {
        reply:
          "🌧️ I couldn't reach the local LLM at http://localhost:11434. Is Ollama still running in your terminal?",
      },
      { status: 500 }
    );
  }
}
