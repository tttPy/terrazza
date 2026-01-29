/**
 * OpenAI Service for Martinify Image Transformation
 */

const STORAGE_KEY = 'martini_openai_key';

// Try to load from localStorage on init
let openAIKeyStore: string = '';
try {
  openAIKeyStore = localStorage.getItem(STORAGE_KEY) || '';
} catch (e) {
  // localStorage not available
}

export const setOpenAIKey = (key: string) => {
  openAIKeyStore = key;
  try {
    localStorage.setItem(STORAGE_KEY, key);
  } catch (e) {
    // localStorage not available
  }
};

export const getOpenAIKey = () => openAIKeyStore;

export const hasOpenAIKey = () => !!openAIKeyStore;

export const clearOpenAIKey = () => {
  openAIKeyStore = '';
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
};

/**
 * Martinify an image using OpenAI's DALL-E 3 API
 * Preserves the subject while adding MARTINI aesthetic
 */
export const martinifyImageWithOpenAI = async (base64Image: string): Promise<string | null> => {
  const apiKey = getOpenAIKey();
  
  if (!apiKey) {
    throw new Error("OpenAI API key not configured");
  }

  try {
    // Step 1: Get a VERY detailed description focused on preserving the subject
    const analysisResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Analyze this image in EXTREME detail. I need to recreate this EXACT scene with the SAME people/subjects. Describe:

1. PEOPLE (if any): Exact number, gender, approximate age, ethnicity, hair color/style, facial features, expression, body pose, what they're wearing in detail (colors, patterns, style)
2. COMPOSITION: Where subjects are positioned (left, right, center), their size in frame, camera angle
3. SETTING: What's in the background, any objects, furniture, environment details
4. LIGHTING: Direction, color temperature, shadows

Be extremely specific. If there's a man in a navy suit, say "man in his 30s with short dark hair, wearing a navy blue suit with white shirt, standing center-frame facing slightly left, neutral expression".

Output ONLY the description, no preamble.`
              },
              {
                type: 'image_url',
                image_url: {
                  url: base64Image,
                  detail: 'high'
                }
              }
            ]
          }
        ],
        max_tokens: 500
      })
    });

    if (!analysisResponse.ok) {
      const err = await analysisResponse.json();
      throw new Error(`GPT-4 Vision analysis failed: ${err.error?.message || analysisResponse.status}`);
    }

    const analysisData = await analysisResponse.json();
    const imageDescription = analysisData.choices?.[0]?.message?.content || '';
    
    console.log('Image analysis:', imageDescription);

    // Step 2: Generate with explicit instruction to KEEP the subject
    const martinifyPrompt = `RECREATE THIS EXACT SCENE with these EXACT subjects, but in a luxurious MARTINI advertisement style:

ORIGINAL SCENE TO RECREATE:
${imageDescription}

CRITICAL REQUIREMENTS:
- KEEP THE SAME PERSON/PEOPLE with the same clothing, pose, and appearance
- KEEP the same composition and framing
- The subject(s) should now be holding or near a MARTINI Spritz cocktail (orange/red drink in elegant glass)

STYLE TRANSFORMATION:
- Transform the setting to an elegant Italian rooftop terrace at golden hour
- Add warm amber/golden lighting suggesting sunset
- Premium lifestyle advertisement aesthetic
- Subtle MARTINI brand colors: red (#d4222a) accents in the scene
- Professional fashion photography quality
- Sophisticated aperitivo atmosphere

The final image must clearly show THE SAME PERSON from the original, just in this elevated MARTINI setting.`;

    console.log('Generation prompt:', martinifyPrompt);

    const generationResponse = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: martinifyPrompt,
        n: 1,
        size: '1792x1024',
        quality: 'hd',
        response_format: 'b64_json'
      })
    });

    if (!generationResponse.ok) {
      const errorData = await generationResponse.json();
      throw new Error(`DALL-E 3 generation failed: ${errorData.error?.message || generationResponse.status}`);
    }

    const generationData = await generationResponse.json();
    const generatedImageBase64 = generationData.data?.[0]?.b64_json;

    if (generatedImageBase64) {
      return `data:image/png;base64,${generatedImageBase64}`;
    }

    return null;
  } catch (error) {
    console.error("Martinify with OpenAI failed:", error);
    throw error;
  }
};
