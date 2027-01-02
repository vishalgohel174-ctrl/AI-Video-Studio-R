# AI-Video-Studio-R — Cloudflare Backend Starter

આ ZIP માં Cloudflare Worker backend છે.

## હાલ શું કામ કરે છે?
- `GET /health` — backend status
- `POST /generate-story` — Gemini API થી story અને scene prompts બનાવે છે.
- `POST /generate-voices` — ElevenLabs API થી male/female MP3 voice બનાવે છે.

## જરૂરી API keys
Cloudflare Worker Secrets માં જ રાખો. Android app કે public GitHub code માં keys ન મૂકશો.

1. `GEMINI_API_KEY`
2. `ELEVENLABS_API_KEY`

Optional:
- `ELEVENLABS_MALE_VOICE_ID`
- `ELEVENLABS_FEMALE_VOICE_ID`

## Deploy કરવાની રીત
1. Cloudflare account માં Worker બનાવો.
2. આ folder ની files upload/commit કરો.
3. Wrangler થી deploy કરો: `npx wrangler deploy`
4. Cloudflare Worker settings માં ઉપરની API keys Secrets તરીકે ઉમેરો.
5. Deploy થયા પછી મળતી Worker URL સાચવી રાખો.

## Story API example
POST `/generate-story`
```json
{
  "topic": "एक गरीब लड़का",
  "language": "Hindi",
  "duration": 4,
  "style": "Realistic Animation"
}
```

## Voice API example
POST `/generate-voices`
```json
{
  "segments": [
    {"speaker": "male", "text": "एक दिन..."},
    {"speaker": "female", "text": "तुम यहाँ कैसे आए?"}
  ]
}
```

## મહત્વપૂર્ણ મર્યાદા
આ backend starter છે, સંપૂર્ણ video maker નથી. આમાં હજી AI video scene rendering, lip-sync, background music, subtitles, timeline editor, MP4 rendering/export અને Android app સાથેનું connection ઉમેરવાનું બાકી છે. આ ZIP deploy કર્યા પછી પણ ઉપરનાં video features આપમેળે ચાલુ નહીં થાય.
