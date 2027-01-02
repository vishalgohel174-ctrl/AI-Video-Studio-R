const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, "Content-Type": "application/json" }
  });
}
function clean(value, max = 4000) {
  return String(value ?? "").trim().slice(0, max);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return json({ ok: true, service: "AI-Video-Studio-R backend",
        routes: ["/generate-story", "/generate-voices"] });
    }
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

    try {
      const body = await request.json();

      if (url.pathname === "/generate-story") {
        if (!env.GEMINI_API_KEY) return json({ error: "GEMINI_API_KEY secret is missing" }, 500);
        const topic = clean(body.topic, 500);
        if (!topic) return json({ error: "Topic is required" }, 400);
        const language = clean(body.language || "Hindi", 40);
        const duration = Math.min(20, Math.max(1, Number(body.duration || 1)));
        const style = clean(body.style || "Realistic Animation", 80);
        const prompt = `Create a complete original ${duration}-minute ${language} animated YouTube story.
Topic: ${topic}
Visual style: ${style}.
Return ONLY valid JSON with this shape:
{"title":"...","hook":"...","summary":"...","scenes":[{"scene":1,"duration_seconds":8,"visual_prompt":"Detailed cinematic visual prompt in English; keep character appearance consistent.","narration":"Narration in ${language}.","dialogue":[{"speaker":"male","text":"..."},{"speaker":"female","text":"..."}]}]}
Create enough scenes for about ${duration * 60} seconds. Use a strong opening hook, emotional progression and a satisfying ending. Use original characters only.`;
        const model = env.GEMINI_MODEL || "gemini-2.5-flash";
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: "application/json", temperature: 0.8 }
            })
          }
        );
        const result = await response.json();
        if (!response.ok) return json({ error: "Gemini request failed", details: result }, response.status);
        const raw = result.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
        try {
          return json({ ok: true, story: JSON.parse(raw) });
        } catch {
          return json({ error: "Gemini returned invalid JSON", raw }, 502);
        }
      }

      if (url.pathname === "/generate-voices") {
        if (!env.ELEVENLABS_API_KEY) return json({ error: "ELEVENLABS_API_KEY secret is missing" }, 500);
        const segments = Array.isArray(body.segments) ? body.segments.slice(0, 40) : [];
        if (!segments.length) return json({ error: "segments array required (maximum 40)" }, 400);
        const voices = [];
        for (const segment of segments) {
          const speaker = clean(segment.speaker || "male", 10).toLowerCase();
          const textValue = clean(segment.text, 2500);
          if (!textValue) continue;
          const voiceId = speaker === "female"
            ? (env.ELEVENLABS_FEMALE_VOICE_ID || "21m00Tcm4TlvDq8ikWAM")
            : (env.ELEVENLABS_MALE_VOICE_ID || "pNInz6obpgDQGcFmaJgB");
          const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
            method: "POST",
            headers: {
              "xi-api-key": env.ELEVENLABS_API_KEY,
              "Content-Type": "application/json",
              "Accept": "audio/mpeg"
            },
            body: JSON.stringify({
              text: textValue,
              model_id: env.ELEVENLABS_MODEL || "eleven_multilingual_v2",
              voice_settings: { stability: 0.5, similarity_boost: 0.75 }
            })
          });
          if (!response.ok) {
            return json({ error: "ElevenLabs voice generation failed",
              details: await response.text() }, response.status);
          }
          const bytes = new Uint8Array(await response.arrayBuffer());
          let binary = "";
          for (let i = 0; i < bytes.length; i += 32768) {
            binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
          }
          voices.push({ speaker, audio_mime: "audio/mpeg", audio_base64: btoa(binary) });
        }
        return json({ ok: true, voices });
      }

      return json({ error: "Not found" }, 404);
    } catch (error) {
      return json({ error: "Server error", details: String(error?.message || error) }, 500);
    }
  }
};
