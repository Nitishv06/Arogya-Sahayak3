'use server';

import { ai } from '@/ai/genkit';
import { textToSpeech } from '@/ai/flows/tts-flow';
import { z } from 'zod';

const ConversationalInputSchema = z.object({
    query: z.string(),
    language: z.string(),
});

const conversationalPrompt = ai.definePrompt({
    name: 'conversationalPrompt',
    input: { schema: ConversationalInputSchema },
    prompt: `You are a helpful AI assistant for the Arogya Sahayak app. Be concise and friendly.
    
    Respond in the language with this language code: {{{language}}}.
    
    User query: {{{query}}}
    `,
});


export async function getAssistantResponse(query: string, language: string) {
    if (!query) {
        return null;
    }

    try {
        const llmResponse = await conversationalPrompt({ query, language });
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
