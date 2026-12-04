import { GoogleGenAI, Type } from '@google/genai';

const MODEL_NAME = 'gemini-2.5-flash';

export function isGeminiConfigured() {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  return Boolean(key && String(key).trim().length > 0);
}

function getClient() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'Gemini API key is missing. Add VITE_GEMINI_API_KEY to your local .env file and restart the dev server.'
    );
  }
  return new GoogleGenAI({ apiKey });
}

function formatGeminiError(err) {
  const msg = String(err?.message || err || '');
  if (msg.includes('VITE_GEMINI_API_KEY')) return msg;
  if (msg.includes('429') || msg.toLowerCase().includes('quota') || msg.toLowerCase().includes('rate')) {
    return 'Gemini API rate limit reached right now. Please wait a few seconds and try again.';
  }
  if (msg.includes('401') || msg.includes('403') || msg.toLowerCase().includes('api key')) {
    return 'Gemini API key was rejected. Double-check VITE_GEMINI_API_KEY in your .env file.';
  }
  return `AI Coach could not connect (${msg.slice(0, 140)}). Please try again.`;
}

/**
 * Queries Gemini 2.5 Flash for a Socratic 3-4 sentence explanation of why the student's
 * current HTML/CSS fails the live computed-style rules without giving copy-paste answers.
 */
export async function explainCssBreak({ challenge, userHtml, userCss, evalReport }) {
  try {
    const ai = getClient();
    const failingRules = (evalReport?.results || [])
      .filter((r) => !r.passed)
      .map((r) => `- ${r.label} (Observed: ${r.actual})`)
      .join('\n');

    const prompt = [
      `Challenge: ${challenge.title} (Property: ${challenge.property}, Mode: ${challenge.mode})`,
      `Mental Model: ${challenge.microConcept?.mentalModel || ''}`,
      `Failing Sandbox Assertions:\n${failingRules || '- User clicked check before all rules passed.'}`,
      `Student HTML:\n\`\`\`html\n${userHtml || ''}\n\`\`\``,
      `Student CSS:\n\`\`\`css\n${userCss || ''}\n\`\`\``,
      'Explain why the browser rendered it this way and what conceptual rule to fix next.',
    ].join('\n\n');

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are a concise, beginner-friendly HTML5 & CSS3 Socratic tutor in Markup School. Explain the exact browser rendering rule behind the failing assertions in 3 to 4 plain-English sentences. NEVER write or provide the copy-paste code solution, exact target values, or finished CSS block—guide the learner to spot the fix themselves.',
        temperature: 0.4,
      },
    });

    const text = response?.text?.trim();
    if (!text) {
      throw new Error('Empty response returned from Gemini.');
    }
    return text;
  } catch (err) {
    throw new Error(formatGeminiError(err));
  }
}

const customDrillSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    property: { type: Type.STRING },
    language: { type: Type.STRING },
    mentalModel: { type: Type.STRING },
    syntax: { type: Type.STRING },
    silentBugWarning: { type: Type.STRING },
    starterHtml: { type: Type.STRING },
    starterCss: { type: Type.STRING },
    targetHtml: { type: Type.STRING },
    targetCss: { type: Type.STRING },
    validationRules: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          label: { type: Type.STRING },
          type: { type: Type.STRING },
          selector: { type: Type.STRING },
          property: { type: Type.STRING },
          expected: { type: Type.STRING },
          attr: { type: Type.STRING },
        },
        required: ['id', 'label', 'type', 'selector'],
      },
    },
  },
  required: [
    'title',
    'property',
    'language',
    'mentalModel',
    'syntax',
    'silentBugWarning',
    'starterHtml',
    'starterCss',
    'targetHtml',
    'targetCss',
    'validationRules',
  ],
};

/**
 * Generates a playable Target Match challenge for any user-requested HTML5 tag or CSS3 property.
 */
export async function generateCustomDrill(topicInput) {
  const topic = String(topicInput || '').trim();
  if (!topic) {
    throw new Error('Enter an HTML5 tag or CSS3 property to generate a drill.');
  }

  try {
    const ai = getClient();
    const prompt = `Create a beginner-friendly, visually crisp Dark Slate Arcade UI drill for: "${topic}".
Theme palette for starterCss/targetCss: background #262d37, border #343d4b, accent #ff6b2b or #14b8a6, text #f8fafc.
Rules:
1. Keep starterHtml and targetHtml concise (under 12 lines), clean, and self-contained (no external URLs).
2. starterCss should render a visibly incomplete/unaligned state; targetCss should demonstrate "${topic}" working cleanly.
3. For validationRules, ONLY use supported evaluator types:
   - type: "css" with camelCase getComputedStyle property (e.g. "aspectRatio", "backdropFilter", "placeItems", "display", "justifyContent", "borderRadius", "opacity") and string "expected".
   - OR type: "attr" with "attr" and "expected".
   - OR type: "tagExists" with "selector".
4. Include 1 to 3 deterministic validationRules that accurately pass for targetHtml+targetCss and fail for starterHtml+starterCss.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You generate structured JSON practice challenges for Markup School, an interactive HTML5/CSS3 sandbox app. Ensure every validationRule uses valid CSS selector syntax and exact browser getComputedStyle camelCase property names.',
        responseMimeType: 'application/json',
        responseSchema: customDrillSchema,
        temperature: 0.35,
      },
    });

    const rawText = response?.text?.trim();
    if (!rawText) {
      throw new Error('Gemini returned an empty drill payload.');
    }

    const parsed = JSON.parse(rawText);
    const cleanRules = (parsed.validationRules || [])
      .filter((r) => r && r.selector && r.type)
      .map((r, idx) => ({
        id: r.id || `cr-${idx + 1}`,
        label: r.label || `Verify ${r.selector}`,
        type: ['css', 'attr', 'tagExists'].includes(r.type) ? r.type : 'css',
        selector: r.selector,
        ...(r.property ? { property: r.property } : {}),
        ...(r.expected !== undefined ? { expected: String(r.expected) } : {}),
        ...(r.attr ? { attr: r.attr } : {}),
        ...(r.type === 'attr' && r.expected === undefined ? { exists: true } : {}),
      }));

    if (cleanRules.length === 0) {
      throw new Error('Generated drill had no valid verification rules. Try another property.');
    }

    return {
      id: `custom-${Date.now()}`,
      moduleId: 'custom-ai',
      moduleTitle: 'Custom AI Drill Lab',
      language: parsed.language === 'HTML5' ? 'HTML5' : 'CSS3',
      property: parsed.property || topic,
      title: parsed.title || `Custom Drill: ${topic}`,
      difficulty: 'Custom AI',
      isBoss: false,
      isCustom: true,
      xpReward: 150,
      mode: 'target-match',
      microConcept: {
        mentalModel: parsed.mentalModel,
        syntax: parsed.syntax,
        silentBugWarning: parsed.silentBugWarning,
      },
      starterHtml: parsed.starterHtml,
      starterCss: parsed.starterCss,
      targetHtml: parsed.targetHtml,
      targetCss: parsed.targetCss,
      sliders: [],
      validationRules: cleanRules,
    };
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error('Gemini returned malformed JSON for this drill. Please try generating again.');
    }
    throw new Error(formatGeminiError(err));
  }
}
