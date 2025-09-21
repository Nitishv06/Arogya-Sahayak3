'use server';

import { ai } from '@/ai/genkit';
import { textToSpeech } from '@/ai/flows/tts-flow';

const conversationalPrompt = ai.definePrompt({
    name: 'conversationalPrompt',
    prompt: `You are a helpful AI assistant for the Arogya Sahayak app. Be concise and friendly. Respond in the user's language.

    User query: {{{query}}}
    `,
});


export async function getAssistantResponse(query: string) {
    if (!query) {
        return null;
    }

    try {
        const llmResponse = await conversationalPrompt({ query });
        const responseText = llmResponse.text;

        if (!responseText) {
            return {
                response: "I'm sorry, I don't have a response for that.",
                audio: null
            };
        }

        const ttsResult = await textToSpeech({ text: responseText });
        
        return {
            response: responseText,
            audio: ttsResult.audio,
        };

    } catch (error) {
        console.error("Error in AI Assistant:", error);
        return {
            response: "An error occurred. Please try again.",
            audio: null,
        };
    }
}
