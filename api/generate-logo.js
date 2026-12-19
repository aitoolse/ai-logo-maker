// Vercel Serverless Function: AI Logo Generator with Round-Robin Key Rotation
// Plain JS with zero external dependencies.

let roundRobinIndex = 0;

function getConfiguredKeys() {
  const keys = [];

  if (typeof process.env.GEMINI_API_KEYS === 'string' && process.env.GEMINI_API_KEYS.trim()) {
    const split = process.env.GEMINI_API_KEYS.split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    keys.push(...split);
  }

  for (let i = 1; i <= 5; i += 1) {
    const val = process.env[`GEMINI_API_KEY_${i}`];
    if (typeof val === 'string' && val.trim() && !keys.includes(val.trim())) {
      keys.push(val.trim());
    }
  }

  return keys;
}

function sanitizeLogoField(value, maxLength = 80) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

function buildStrictLogoPrompt(payload) {
  const businessName = sanitizeLogoField(payload.businessName, 40);
  const tagline = sanitizeLogoField(payload.tagline, 60);
  const industry = sanitizeLogoField(payload.industry, 40) || 'General Business';
  const style = sanitizeLogoField(payload.style, 40) || 'Minimal';
  const primaryColor = sanitizeLogoField(payload.primaryColor, 16) || '#7C3AED';
  const accentColor = sanitizeLogoField(payload.accentColor, 16) || '#2563EB';
  const symbolIdea = sanitizeLogoField(payload.symbolIdea, 60);
  const layout = sanitizeLogoField(payload.layout, 30) || 'Icon + Name';
  const background = sanitizeLogoField(payload.background, 20) || 'White';

  const bgDirective =
    background.toLowerCase() === 'dark'
      ? 'solid deep dark charcoal #0F172A flat background'
      : 'pure solid crisp white #FFFFFF flat background';

  const symbolDirective = symbolIdea
    ? `Convert the symbol concept "${symbolIdea}" into ONE simple flat geometric vector logo icon (if it describes a scene or photo, distill it into a single minimalist flat brand symbol only).`
    : `Create ONE simple flat geometric logo mark suitable for the ${industry} industry.`;

  const taglineDirective = tagline
    ? `Include the small secondary tagline "${tagline}" cleanly beneath the business name.`
    : 'Do not add any tagline or extra subtitle.';

  return [
    'Design ONLY a clean, flat, professional 2D vector business logo.',
    `Exact business name text required (spelled verbatim, no typos): "${businessName}".`,
    taglineDirective,
    `Style: ${style}. Industry: ${industry}. Layout: ${layout}.`,
    `Primary colour: ${primaryColor}. Accent colour: ${accentColor}.`,
    symbolDirective,
    `Centered on a ${bgDirective}.`,
    'STRICT EXCLUSIONS: No 3D mockups, no stationery/t-shirt/signage mockups, no photography, no landscapes, no people, no scenery, no extra descriptive words, no watermarks, no frame borders.',
  ].join(' ');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ configured: false, message: 'Method not allowed' });
    return;
  }

  const keys = getConfiguredKeys();
  if (keys.length === 0) {
    res.status(501).json({
      configured: false,
      message: 'AI image API is not configured yet',
    });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const businessName = sanitizeLogoField(body.businessName, 40);

  if (!businessName) {
    res.status(400).json({
      configured: true,
      message: 'Business name is required.',
    });
    return;
  }

  const model = (process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image').trim();
  const prompt = buildStrictLogoPrompt(body);

  // Round-robin starting index per request
  const startIndex = roundRobinIndex % keys.length;
  roundRobinIndex = (roundRobinIndex + 1) % keys.length;

  let lastStatus = 500;
  let lastErrorMessage = 'Unable to generate AI logo image right now.';

  for (let attempt = 0; attempt < keys.length; attempt += 1) {
    const keyIndex = (startIndex + attempt) % keys.length;
    const apiKey = keys[keyIndex];
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            responseModalities: ['TEXT', 'IMAGE'],
          },
        }),
      });

      if (response.status === 429 || response.status === 403) {
        lastStatus = response.status;
        continue;
      }

      if (!response.ok) {
        lastStatus = response.status;
        const errData = await response.json().catch(() => ({}));
        lastErrorMessage = errData?.error?.message || `Upstream API error (${response.status})`;
        break;
      }

      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const imagePart = parts.find((p) => p?.inlineData?.data);

      if (!imagePart?.inlineData?.data) {
        lastStatus = 502;
        lastErrorMessage = 'Model response did not include an image.';
        continue;
      }

      const mimeType = imagePart.inlineData.mimeType || 'image/png';
      const imageDataUrl = `data:${mimeType};base64,${imagePart.inlineData.data}`;

      res.status(200).json({
        configured: true,
        imageDataUrl,
      });
      return;
    } catch {
      lastStatus = 502;
      lastErrorMessage = 'Network error while contacting Gemini image endpoint.';
    }
  }

  res.status(lastStatus).json({
    configured: true,
    message: lastErrorMessage,
  });
}
