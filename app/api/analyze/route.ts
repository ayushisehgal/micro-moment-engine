import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { productDescription, userBehavior } = await req.json();

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a micro-moment marketing expert. Based on this product and user behavior signal, detect the user's micro-moment and generate hyper-personalized marketing copy.

Product: ${productDescription}
User Behavior Signal: ${userBehavior}

Respond ONLY in this exact JSON format, no extra text, no markdown backticks:
{
  "moment": "I-want-to-buy | I-want-to-know | I-want-to-go | I-want-to-do",
  "momentExplanation": "one sentence why",
  "headline": "rewritten headline",
  "subheadline": "supporting line",
  "cta": "call-to-action button text",
  "adCopy": "2-sentence ad copy",
  "urgencySignal": "short urgency line like 3 people viewing now"
}`
          }]
        }]
      })
    }
  );

  const data = await response.json();
  
  // LOG to see what Gemini actually returned
  console.log("GEMINI RAW RESPONSE:", JSON.stringify(data, null, 2));

  if (!data.candidates || !data.candidates[0]) {
    return NextResponse.json({ error: "Gemini error", details: data }, { status: 500 });
  }

  const text = data.candidates[0].content.parts[0].text;
  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  return NextResponse.json(parsed);
}