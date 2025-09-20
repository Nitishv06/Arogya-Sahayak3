'use server';

import { aiSymptomChecker, type AISymptomCheckerOutput } from "@/ai/flows/ai-symptom-checker";

export async function checkSymptoms(
  prevState: AISymptomCheckerOutput | null,
  formData: FormData
): Promise<AISymptomCheckerOutput | null> {
  const symptoms = formData.get('symptoms') as string;

  if (!symptoms || symptoms.trim().length < 10) {
    // This simple validation can be improved.
    // In a real app, use a library like Zod on the client and server.
    return null;
  }

  try {
    const result = await aiSymptomChecker({ symptoms });
    return result;
  } catch (error) {
    console.error('Error in AI Symptom Checker:', error);
    // In a real app, you would handle this error more gracefully
    return {
      possibleAilments: "An error occurred while analyzing symptoms.",
      shouldSeekLiveConsultation: true,
      reasoning: "The system encountered an unexpected error. Please seek a live consultation.",
    };
  }
}
