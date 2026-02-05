'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant tasks to employees based on their skills and current projects.
 *
 * The flow takes an employee's skills and current projects as input and returns a list of suggested tasks.
 *
 * @exports {suggestRelevantTasks} - The main function to trigger the task suggestion flow.
 * @exports {SuggestRelevantTasksInput} - The input type for the suggestRelevantTasks function.
 * @exports {SuggestRelevantTasksOutput} - The output type for the suggestRelevantTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantTasksInputSchema = z.object({
  employeeSkills: z.array(z.string()).describe('A list of the employee\u2019s skills.'),
  currentProjects: z.array(z.string()).describe('A list of the employee\u2019s current projects.'),
});
export type SuggestRelevantTasksInput = z.infer<typeof SuggestRelevantTasksInputSchema>;

const SuggestRelevantTasksOutputSchema = z.object({
  suggestedTasks: z.array(z.string()).describe('A list of suggested tasks for the employee.'),
});
export type SuggestRelevantTasksOutput = z.infer<typeof SuggestRelevantTasksOutputSchema>;

/**
 * Suggests relevant tasks for an employee based on their skills and current projects.
 * @param input - The input containing employee skills and current projects.
 * @returns A promise resolving to the suggested tasks.
 */
export async function suggestRelevantTasks(input: SuggestRelevantTasksInput): Promise<SuggestRelevantTasksOutput> {
  return suggestRelevantTasksFlow(input);
}

const suggestRelevantTasksPrompt = ai.definePrompt({
  name: 'suggestRelevantTasksPrompt',
  input: {schema: SuggestRelevantTasksInputSchema},
  output: {schema: SuggestRelevantTasksOutputSchema},
  prompt: `You are an AI assistant designed to suggest relevant tasks for employees based on their skills and current projects.

  Consider the following information about the employee:
  Skills: {{#each employeeSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Current Projects: {{#each currentProjects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Suggest tasks that would be a good fit for the employee, considering their skills and current projects.  Be brief and to the point.
  The tasks should be specific and actionable, and should help the employee be more productive and focus on the most important work.
  Return the tasks as a list of strings.
  `,
});

const suggestRelevantTasksFlow = ai.defineFlow(
  {
    name: 'suggestRelevantTasksFlow',
    inputSchema: SuggestRelevantTasksInputSchema,
    outputSchema: SuggestRelevantTasksOutputSchema,
  },
  async input => {
    const {output} = await suggestRelevantTasksPrompt(input);
    return output!;
  }
);
