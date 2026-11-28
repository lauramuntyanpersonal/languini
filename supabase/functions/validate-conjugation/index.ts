const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const jsonHeaders = {
  ...corsHeaders,
  "Content-Type": "application/json",
};

async function callGemini(prompt: string, apiKey: string, generationConfig: Record<string, unknown>) {
  return await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig,
      }),
    },
  );
}

// Thinking tokens are billed as output, so keep them to a minimum and cap the total output.
async function askGemini(prompt: string, apiKey: string, maxOutputTokens = 1200) {
  const base = { temperature: 0.3, responseMimeType: "application/json", maxOutputTokens };
  let response = await callGemini(prompt, apiKey, { ...base, thinkingConfig: { thinkingLevel: "minimal" } });
  // If the model rejects the thinking setting, retry without it rather than breaking the game.
  if (response.status === 400) response = await callGemini(prompt, apiKey, base);

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  return JSON.parse(text);
}

// Spoken pronunciation for a flashcard word. Returns the audio as a base64 WAV (24 kHz, mono).
const TTS_MODEL = "gemini-3.8-flash-tts";
const TTS_VOICE = "Sulafat";
const TTS_MAX_CHARS = 200;

async function speakWithGemini(text: string, apiKey: string) {
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      model: TTS_MODEL,
      input: [{
        type: "user_input",
        content: [{
          type: "text",
          text,
          annotations: [{ type: "speech_metadata", style: "clear and unhurried, for a language learner" }],
        }],
      }],
      response_format: { type: "audio", mime_type: "audio/wav" },
      generation_config: { speech_config: [{ voice: TTS_VOICE }] },
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const data = await response.json();
  const clips = (data.steps || [])
    .filter((step: { type?: string }) => step.type === "model_output")
    .flatMap((step: { content?: { type?: string; data?: string }[] }) => step.content || [])
    .filter((part: { type?: string; data?: string }) => part.type === "audio" && part.data);
  const audio = clips[clips.length - 1]?.data;
  if (!audio) throw new Error("Gemini returned no audio");
  return { audio, mimeType: "audio/wav" };
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await request.json();
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

    if (body.mode === "generate") {
      const words = Array.isArray(body.words) ? body.words.slice(0, 10) : [];
      const prompt = `
Write a short beginner Ukrainian paragraph with exactly ${words.length} blanks, one per vocabulary item, as a grammar fill-in exercise.

Vocabulary JSON:
${JSON.stringify(words)}

Return JSON only:
{"paragraph":"Ukrainian text with placeholders {0}, {1}, ...","blanks":[{"index":0,"infinitive":"dictionary form","answer":"form used in the paragraph","alternatives":[]}]}

Rules:
- Each placeholder has exactly one blanks entry, and each vocabulary item is one blank.
- Verbs: the answer is an inflected form, never the infinitive. Nouns and adjectives: use a declined form.
- The paragraph must be natural Ukrainian, with no explanations inside it.
- "alternatives" lists other correct forms, usually empty.
`;
      const exercise = await askGemini(prompt, apiKey, 900);
      return new Response(JSON.stringify(exercise), { headers: jsonHeaders });
    }

    if (body.mode === "speak") {
      const text = String(body.text || "").trim().slice(0, TTS_MAX_CHARS);
      if (!text) throw new Error("No text to speak");
      const clip = await speakWithGemini(text, apiKey);
      return new Response(JSON.stringify(clip), { headers: jsonHeaders });
    }

    if (body.mode === "translate") {
      const translation = await askGemini(`Translate this Ukrainian paragraph into natural English. Return JSON only: {"translation":"..."}\n\n${body.paragraph}`, apiKey, 500);
      return new Response(JSON.stringify(translation), { headers: jsonHeaders });
    }

    const prompt = `
Validate this Ukrainian grammar answer in context.

Paragraph:
${body.sentence}

Infinitive:
${body.infinitive}

Learner answer:
${body.typedAnswer}

Required grammar:
${body.grammar || "Infer the required grammar from context."}

Return JSON only:
{
  "correct": true,
  "correctedAnswer": "",
  "explanation": "brief English explanation",
  "grammarNote": "brief grammar note",
  "confidence": 0.0
}
`;
    const result = await askGemini(prompt, apiKey);
    return new Response(JSON.stringify(result), { headers: jsonHeaders });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 500,
      headers: jsonHeaders,
    });
  }
});