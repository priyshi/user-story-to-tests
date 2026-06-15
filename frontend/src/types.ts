export interface GenerateRequest {
  storyTitle: string
  acceptanceCriteria: string
  description?: string
  additionalInfo?: string
  format?: 'standard' | 'gherkin'
}

export interface TestCase {
  id: string
  title: string
  steps: string[]
  testData?: string
  expectedResult: string
  category: string
}

export interface TestCaseGherkin {
  id: string
  title: string
  feature: string
  scenario: string
  background?: string[]
  given: string[]
  when: string[]
  then: string[]
  examples?: Array<{
    headers: string[]
    rows: string[][]
  }>
  tags?: string[]
  category: string
}

export interface GenerateResponse {
  cases: TestCase[]
  model?: string
  promptTokens: number
  completionTokens: number
}

export interface GenerateResponseGherkin {
  cases: TestCaseGherkin[]
  gherkinFormat: boolean
  model?: string
  promptTokens: number
  completionTokens: number
}