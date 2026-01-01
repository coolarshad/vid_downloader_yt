
import { GoogleGenAI, Type } from "@google/genai";
import { VideoMetadata, Platform } from "../../types";

const ai = new GoogleGenAI({ apiKey: 'AIzaSyCxcL5Eu2u7dhNSOi-_WqvGCMKDE17OTdQ' });

export const searchVideoMetadata = async (query: string, platform: Platform = 'youtube'): Promise<VideoMetadata[]> => {
  const platformPrompt = {
    youtube: "YouTube content (MP4/MP3)",
    instagram: "Instagram content (Reels/Photos MP4/JPG)",
    facebook: "Facebook videos (MP4 HD/SD)",
    tiktok: "TikTok videos (MP4 no-watermark simulation)",
    twitter: "Twitter/X videos (MP4 variants)",
    mp3: "YouTube content specifically optimized for MP3 conversion (320kbps focus)"
  }[platform];

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Extract or search video metadata for ${platformPrompt}: "${query}". 
    Return a JSON array of 5 video objects. 
    Properties: id, title, thumbnail (valid picsum.photos URL), duration, author, viewCount, and a formats array. 
    Ensure variety in formats based on the platform.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            thumbnail: { type: Type.STRING },
            duration: { type: Type.STRING },
            author: { type: Type.STRING },
            viewCount: { type: Type.STRING },
            formats: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  quality: { type: Type.STRING },
                  fileSize: { type: Type.STRING },
                  type: { type: Type.STRING },
                  bitrate: { type: Type.STRING },
                },
                required: ["quality", "fileSize", "type"]
              }
            }
          },
          required: ["id", "title", "thumbnail", "duration", "author", "viewCount", "formats"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};
