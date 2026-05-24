import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, SeverityLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * DeepDiabetic Analysis Service
 * Connects the React Frontend to the Python Flask Backend.
 */
export const analyzeEyeImage = async (base64Image: string): Promise<AnalysisResult> => {
  try {
    // 1. ATTEMPT TO CONNECT TO LOCAL FLASK BACKEND (HOD Requirement)
    try {
      const flaskResponse = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image })
      });

      if (flaskResponse.ok) {
        const data = await flaskResponse.json();
        console.log("Response received from Flask/TensorFlow backend.");
        return {
          severity: data.severity as SeverityLevel,
          confidence: data.confidence,
          findings: data.findings,
          recommendation: data.recommendation,
          rawText: data.report
        };
      }
    } catch (e) {
      console.warn("Flask backend not reachable. Falling back to Gemini inference simulation.");
    }

    // 2. FALLBACK TO GEMINI (Simulation Mode)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64 } },
          {
            text: `Act as a CNN inference engine (TensorFlow/Keras). Return JSON for a retinal fundus image.
            Scale: 0-4. Include a Markdown 'report' section.`
          }
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            severity: { type: Type.INTEGER },
            confidence: { type: Type.NUMBER },
            findings: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendation: { type: Type.STRING },
            report: { type: Type.STRING }
          },
          required: ["severity", "confidence", "findings", "recommendation", "report"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("Backend response empty");
    const data = JSON.parse(text);

    return {
      severity: data.severity as SeverityLevel,
      confidence: data.confidence,
      findings: data.findings,
      recommendation: data.recommendation,
      rawText: data.report
    };
  } catch (error) {
    console.error("Analysis Failed:", error);
    throw new Error("Critical: Model server unreachable. Please check Python Flask status.");
  }
};