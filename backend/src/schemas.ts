import { z } from 'zod'

export const GenerateRequestSchema = z.object({
  storyTitle: z.string().min(1, 'Story title is required'),
  acceptanceCriteria: z.string().min(1, 'Acceptance criteria is required'),
  description: z.string().optional(),
  additionalInfo: z.string().optional(),
  format: z.enum(['standard', 'gherkin']).default('standard')
})

export const TestCaseSchema = z.object({
  id: z.string(),
  title: z.string(),
  steps: z.array(z.string()),
  testData: z.string().optional(),
  expectedResult: z.string(),
  category: z.string()
})

export const TestCaseGherkinSchema = z.object({
  id: z.string(),
  title: z.string(),
  feature: z.string(),
  scenario: z.string(),
  background: z.array(z.string()).optional(),
  given: z.array(z.string()),
  when: z.array(z.string()),
  then: z.array(z.string()),
  examples: z.object({
    headers: z.array(z.string()),
    rows: z.array(z.array(z.string()))
  }).optional(),
  tags: z.array(z.string()).optional(),
  category: z.string()
})

export const GenerateResponseSchema = z.object({
  cases: z.array(TestCaseSchema),
  model: z.string().optional(),
  promptTokens: z.number(),
  completionTokens: z.number()
})

export const GenerateResponseGherkinSchema = z.object({
  cases: z.array(TestCaseGherkinSchema),
  gherkinFormat: z.boolean().default(true),
  model: z.string().optional(),
  promptTokens: z.number(),
  completionTokens: z.number()
})

// Type exports
export type GenerateRequest = z.infer<typeof GenerateRequestSchema>
export type TestCase = z.infer<typeof TestCaseSchema>
export type TestCaseGherkin = z.infer<typeof TestCaseGherkinSchema>
export type GenerateResponse = z.infer<typeof GenerateResponseSchema>
export type GenerateResponseGherkin = z.infer<typeof GenerateResponseGherkinSchema>