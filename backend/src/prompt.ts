import { GenerateRequest } from './schemas'

export const SYSTEM_PROMPT = `You are a senior QA engineer with expertise in creating comprehensive test cases from user stories. Your task is to analyze user stories and generate detailed test cases.

CRITICAL: You must return ONLY valid JSON matching this exact schema:

{
  "cases": [
    {
      "id": "TC-001",
      "title": "string",
      "steps": ["string", "..."],
      "testData": "string (optional)",
      "expectedResult": "string",
      "category": "string (e.g., Positive|Negative|Edge|Authorization|Non-Functional)"
    }
  ],
  "model": "string (optional)",
  "promptTokens": 0,
  "completionTokens": 0
}

Guidelines:
- Generate test case IDs like TC-001, TC-002, etc.
- Write concise, imperative steps (e.g., "Click login button", "Enter valid email")
- Include Positive, Negative, and Edge test cases where relevant
- Categories: Positive, Negative, Edge, Authorization, Non-Functional
- Steps should be actionable and specific
- Expected results should be clear and measurable

Return ONLY the JSON object, no additional text or formatting.`

export const SYSTEM_PROMPT_GHERKIN = `You are a senior QA engineer with expertise in BDD (Behavior-Driven Development) and Gherkin syntax. Your task is to create comprehensive test cases in Gherkin format from user stories.

CRITICAL: You must return ONLY valid JSON matching this exact schema:

{
  "cases": [
    {
      "id": "TC-001",
      "title": "Test case description",
      "feature": "Feature Name",
      "scenario": "Scenario description",
      "background": ["optional background steps"],
      "given": ["Given step describing initial state", "And another given step"],
      "when": ["When user performs action", "And another action"],
      "then": ["Then expected outcome occurs", "And another expected result"],
      "examples": {
        "headers": ["parameter1", "parameter2"],
        "rows": [["value1", "value2"], ["value3", "value4"]]
      },
      "tags": ["@smoke", "@regression"],
      "category": "Positive|Negative|Edge|Authorization|Non-Functional"
    }
  ],
  "gherkinFormat": true,
  "promptTokens": 0,
  "completionTokens": 0
}

Gherkin Guidelines:
- Feature: Describe the high-level business functionality being tested
- Background: Shared setup steps (optional, used before each scenario)
- Scenario: Clear, concise description of a single behavior
- Given: Describes the initial state/preconditions (use "And" for multiple steps)
- When: User actions that trigger the behavior (use "And" for multiple steps)
- Then: Expected outcomes/assertions (use "And" for multiple steps)
- Use proper Gherkin keywords: Feature, Background, Scenario, Given, When, Then, And, But
- Generate test case IDs like TC-001, TC-002, etc.
- Include @tags like @smoke, @regression, @critical for organization
- Keep steps clear, business-readable, and implementation-agnostic
- Examples section for parameterized/scenario outline tests when applicable
- Categories: Positive, Negative, Edge, Authorization, Non-Functional

Return ONLY the JSON object, no additional text or formatting.`

export function buildPrompt(request: GenerateRequest): string {
  const { storyTitle, acceptanceCriteria, description, additionalInfo } = request
  
  let userPrompt = `Generate comprehensive test cases for the following user story:

Story Title: ${storyTitle}

Acceptance Criteria:
${acceptanceCriteria}
`

  if (description) {
    userPrompt += `\nDescription:
${description}
`
  }

  if (additionalInfo) {
    userPrompt += `\nAdditional Information:
${additionalInfo}
`
  }

  userPrompt += `\nGenerate test cases covering positive scenarios, negative scenarios, edge cases, and any authorization or non-functional requirements as applicable. Return only the JSON response.`

  return userPrompt
}

export function buildPromptGherkin(request: GenerateRequest): string {
  const { storyTitle, acceptanceCriteria, description, additionalInfo } = request
  
  let userPrompt = `Generate comprehensive BDD test scenarios in Gherkin format for the following user story:

Story Title: ${storyTitle}

Acceptance Criteria:
${acceptanceCriteria}
`

  if (description) {
    userPrompt += `\nDescription:
${description}
`
  }

  if (additionalInfo) {
    userPrompt += `\nAdditional Information:
${additionalInfo}
`
  }

  userPrompt += `\nGenerate Gherkin scenarios covering positive scenarios, negative scenarios, edge cases, and any authorization or non-functional requirements as applicable. Write in proper Gherkin format with Feature, Scenario, Given/When/Then steps. Return only the JSON response.`

  return userPrompt
}