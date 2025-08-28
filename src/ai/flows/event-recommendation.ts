'use server';

/**
 * @fileOverview Provides personalized event recommendations based on user interests and past activity.
 *
 * - eventRecommendation - A function that returns event recommendations for a user.
 * - EventRecommendationInput - The input type for the eventRecommendation function.
 * - EventRecommendationOutput - The return type for the eventRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EventRecommendationInputSchema = z.object({
  userId: z.string().describe('The ID of the user for whom to generate recommendations.'),
  interests: z.array(z.string()).describe('The user\u0027s interests, e.g., [\"Hackathon\", \"Workshops\"]'),
  pastEvents: z.array(z.string()).optional().describe('The user\u0027s past registered event IDs, e.g., [\"E123\", \"E456\"]'),
});
export type EventRecommendationInput = z.infer<typeof EventRecommendationInputSchema>;

const EventRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      eventId: z.string().describe('The ID of the recommended event.'),
      title: z.string().describe('The title of the recommended event.'),
      description: z.string().describe('A brief description of the recommended event.'),
    })
  ).describe('A list of recommended events for the user.'),
});
export type EventRecommendationOutput = z.infer<typeof EventRecommendationOutputSchema>;

export async function eventRecommendation(input: EventRecommendationInput): Promise<EventRecommendationOutput> {
  return eventRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'eventRecommendationPrompt',
  input: {schema: EventRecommendationInputSchema},
  output: {schema: EventRecommendationOutputSchema},
  prompt: `You are an AI event recommendation system for a college event hub.

  Based on the user's interests and past events, you will provide personalized event recommendations.

  User Interests: {{interests}}
  Past Events: {{pastEvents}}

  Here are some event recommendations:
  {{#each recommendations}}
  - Event ID: {{this.eventId}}, Title: {{this.title}}, Description: {{this.description}}
  {{/each}}`,
});

const eventRecommendationFlow = ai.defineFlow(
  {
    name: 'eventRecommendationFlow',
    inputSchema: EventRecommendationInputSchema,
    outputSchema: EventRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
