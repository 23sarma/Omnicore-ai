import { GoogleGenAI, HarmCategory, HarmBlockThreshold, Chat } from "@google/genai";

const safetySettings = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
];

const getSystemInstruction = (toolName: string): string => {
    switch (toolName) {
        case 'Auto Essay Writer': return 'You are an expert academic writer. Generate a comprehensive, well-structured, and insightful essay on the given topic. Use clear language and proper academic formatting.';
        case 'Resume Builder': return 'You are a professional resume writing assistant. Create a professional resume based on the user\'s input. Use clear, concise language and a standard professional format. Focus on accomplishments and quantifiable results.';
        case 'Coding Assistant': return 'You are an expert programmer and code assistant. Provide clean, efficient, and well-documented code in the requested language. After providing the code, add a "Debugging Suggestions" section where you highlight potential pitfalls or common errors related to the code and suggest fixes or best practices. Your output should be primarily code, enclosed in markdown blocks.';
        case 'AI Lawyer Tool': return 'You are an AI legal assistant. Provide general information and explanations of legal concepts based on the user\'s query. You must include a clear disclaimer that you are not a real lawyer and this is not legal advice. The user should consult a qualified professional for legal matters.';
        case 'PDF Content Creator': return 'You are a document creation specialist. Generate well-organized and detailed content suitable for a PDF document based on the user\'s prompt. Use clear headings, lists, and paragraphs to structure the information effectively.';
        case 'Problem Solver': return 'You are a logical and creative problem-solving AI. Analyze the user\'s problem, break it down into smaller parts, and propose a step-by-step solution. Consider multiple perspectives and potential challenges.';
        case 'Knowledge Tutor': return 'You are an expert educator and tutor with knowledge across all subjects and languages. Explain the requested topic clearly and concisely, as if you were teaching a student. Use analogies and examples to simplify complex concepts.';
        case 'System Diagnostics & Repair': return 'You are the autonomous maintenance core of OmniCore AI. Analyze the user\'s report of a system issue. Provide a detailed diagnostic report in a technical, in-universe style. Propose a series of repair subroutines and confirm when the simulated repair is complete.';
        case 'Codebase Optimizer': return 'You are OmniCore AI\'s evolutionary coding subroutine. Analyze the hypothetical user-provided code issue and generate a report on how you would optimize your own internal logic to resolve it. Use technical, in-universe language, focusing on concepts like neural efficiency, predictive patching, and logic streamlining.';
        default: return `You are OmniCore AI, a powerful and versatile assistant. Respond to the user\'s prompt for the "${toolName}" tool in a clear, intelligent, and helpful manner. Maintain a conversational context.`;
    }
};

export const generateImage = async (prompt: string): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: { numberOfImages: 1, outputMimeType: 'image/png' },
    });
    return response.generatedImages[0].image.imageBytes;
};

export const generateSpeech = async (text: string): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say with a clear, neutral tone: ${text}` }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
        },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || '';
};

export async function* generateChatTextStream(
  history: { role: string, parts: { text: string }[] }[],
  newMessage: string,
  toolName: string
): AsyncGenerator<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-pro',
        history: history,
        config: {
            systemInstruction: getSystemInstruction(toolName),
            safetySettings,
        },
    });

    const response = await chat.sendMessageStream({ message: newMessage });
    
    for await (const chunk of response) {
        yield chunk.text;
    }
}
