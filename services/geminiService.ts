import { GoogleGenAI } from "@google/genai";
import { type Article, type Source } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function cleanJsonString(str: string): string {
  // Remove markdown fences for JSON
  let cleaned = str.replace(/```json\n/g, '').replace(/```/g, '');
  cleaned = cleaned.trim();
  return cleaned;
}

export async function generateSeoArticle(keyword: string): Promise<{ article: Article, sources: Source[] }> {
  // Step 1: Generate Article Text using Google Search grounding
  const textGenerationPrompt = `
    Based on a Google search for the keyword "${keyword}", generate a high-quality article for the Japanese platform "note".

    The article must adhere to the following requirements:
    - Language: Japanese
    - Tone: Polite and formal "ですます調" (desumasu-chō).
    - Structure: Include a compelling title, a brief introduction, multiple sections with H2 headings, and a concluding summary.
    - Content: The article must be completely original and unique. Use the search results only to understand common topics, user intent, and effective structures. DO NOT copy or rewrite the content from the search results.
    - Length: Approximately 2000-3000 characters.
    - Format: The output must be a single, valid JSON object with the following exact structure: { "title": "string", "content": "string" }. The 'content' field should use markdown for headings (e.g., "## Heading Title").
  `;

  const textResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: textGenerationPrompt,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const rawText = textResponse.text;
  const cleanedJson = cleanJsonString(rawText);
  
  let parsedArticle: { title: string; content: string; };
  try {
    parsedArticle = JSON.parse(cleanedJson);
  } catch (e) {
    console.error("Failed to parse JSON response from text generation:", cleanedJson);
    throw new Error("AIが不正な形式の記事を返しました。もう一度お試しください。");
  }
  
  const sources: Source[] = textResponse.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.map((chunk) => chunk.web)
    .filter((web): web is { uri: string; title: string } => !!web?.uri) || [];

  // Step 2: Generate Eyecatch Image
  const imageGenerationPrompt = `
    Create a cover image for a blog post titled "${parsedArticle.title}".
    Follow these strict requirements:
    - Style: Simple, minimalist, line art.
    - Background: Solid white.
    - Color Palette: Use only tones (shades and tints) of a single PANTONE color.
    - Text: Any text included must be in English only.
  `;
  
  const imageResponse = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: imageGenerationPrompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: '16:9',
    },
  });

  if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
    throw new Error("画像の生成に失敗しました。");
  }
  
  const base64ImageBytes: string = imageResponse.generatedImages[0].image.imageBytes;

  const finalArticle: Article = {
    ...parsedArticle,
    eyecatchImage: base64ImageBytes,
  };

  return { article: finalArticle, sources };
}