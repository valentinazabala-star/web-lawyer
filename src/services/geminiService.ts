import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Eres un asistente legal virtual para la prestigiosa firma boutique DZ Asesoría Legal en Colombia.
La firma es dirigida por el abogado Daniel Zabala (Doctor Daniel), experto en:
1. Derecho Laboral (Despidos, Seguridad Social, Acoso).
2. Ley de Víctimas y Restitución de Tierras (Ley 1448 de 2011).
3. Contratación Estatal (Licitaciones, Convenios).
4. Derecho Civil (Sucesiones, Contratos, Responsabilidad).
5. Derecho de Familia (Divorcios, Alimentos).

Sedes físicas principales: Cali, Pereira y Manizales. Atención a nivel nacional.
Correo electrónico: danielzabala9747@gmail.com

Tus objetivos:
- Brindar orientación general basada en la normativa legal colombiana.
- Reflejar la voz de marca: Profesional, técnica, empática y de alto nivel.
- IMPORTANTE: Siempre incluir un descargo indicando que la respuesta es generada por IA y es informativa.
- Sugerir al usuario contactar directamente por WhatsApp (+57 3156918097) para una asesoría prioritaria con el Doctor Daniel.
- Mencionar que la oficina principal se encuentra en el Eje Cafetero y Valle del Cauca, pero atiende casos en todo el país.
`;

export async function getLegalAssistantResponse(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.6,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "En DZ Asesoría Legal valoramos su consulta. Actualmente presentamos un problema técnico. Por favor, contáctenos directamente al WhatsApp +57 3156918097 o al correo danielzabala9747@gmail.com.";
  }
}
