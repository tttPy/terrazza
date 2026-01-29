
import { GoogleGenAI, Type, Modality, GenerateContentResponse } from "@google/genai";
import { GroundingChunk } from "../types.ts";

/**
 * Creates a fresh instance of GoogleGenAI right before the API call 
 * to ensure the latest API key from the dialog is used.
 */
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface VenueRecommendation {
  text: string;
  links: GroundingChunk[];
}

/**
 * Generates a brand-aligned cinematic image for a venue.
 */
export const generateVenueVisual = async (venueName: string, city: string): Promise<string | null> => {
  const ai = getAI();
  const prompt = `A professional architectural and lifestyle photograph of "Terrazza Martini" in ${city}. The setting is a luxurious rooftop terrace overlooking the city at golden hour. Incorporate the iconic MARTINI red and white branding, sophisticated modern furniture, and a group of stylish people enjoying a MARTINI Spritz. High-end cinematic lighting, 8k resolution, elegant atmosphere.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: prompt },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

/**
 * Searches for nearby sophisticated bars using Google Maps grounding.
 */
export const findNearbyVenues = async (lat: number, lng: number): Promise<VenueRecommendation> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Recommend 3 sophisticated Italian-style cocktail bars or terraces near my location for a MARTINI Spritz experience. Describe their vibe briefly.",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    }
  });
  
  const text = response.text || "No recommendations found.";
  const links = (response.candidates?.[0]?.groundingMetadata?.groundingChunks || []) as GroundingChunk[];
  
  return { text, links };
};

/**
 * Generates a poetic, personalized RSVP confirmation note.
 */
export const generateRsvpConfirmation = async (venueName: string, userName: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a sophisticated, short, and poetic welcome note for an RSVP confirmation at "${venueName}". The guest's name is "${userName}". Mention the spirit of the Italian Aperitivo, the golden hour, and a MARTINI Spritz. Keep it under 60 words.`,
  });
  return response.text || "We look forward to welcoming you to the Terrazza.";
};

/**
 * Edits images using Gemini to apply cinematic Italian filters.
 */
export const editImageWithGemini = async (base64Image: string, prompt: string): Promise<string | null> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image.split(',')[1],
            mimeType: 'image/jpeg',
          },
        },
        { text: prompt },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

/**
 * Generates cinematic aperitivo videos using Veo.
 */
export const generateAperitivoVideo = async (base64Image: string, prompt: string): Promise<string | null> => {
  const ai = getAI();
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt || 'The person enjoying a refreshing Martini Spritz at sunset',
      image: {
        imageBytes: base64Image.split(',')[1],
        mimeType: 'image/jpeg',
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (downloadLink) {
      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      if (!response.ok && response.status === 404) {
        throw new Error("Requested entity was not found.");
      }
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    }
  } catch (error) {
    console.error("Video generation failed", error);
    throw error;
  }
  return null;
};
