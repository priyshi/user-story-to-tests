import express from 'express'
import { GroqClient } from '../llm/groqClient'
import { 
  GenerateRequestSchema, 
  GenerateResponseSchema, 
  GenerateResponseGherkinSchema,
  GenerateResponse, 
  GenerateResponseGherkin 
} from '../schemas'
import { SYSTEM_PROMPT, SYSTEM_PROMPT_GHERKIN, buildPrompt, buildPromptGherkin } from '../prompt'

export const generateRouter = express.Router()

generateRouter.post('/', async (req: express.Request, res: express.Response): Promise<void> => {
  try {
    // Validate request body
    const validationResult = GenerateRequestSchema.safeParse(req.body)
    
    if (!validationResult.success) {
      res.status(400).json({
        error: `Validation error: ${validationResult.error.message}`
      })
      return
    }

    const request = validationResult.data
    const format = request.format || 'standard'

    // Build prompts based on format
    const systemPrompt = format === 'gherkin' ? SYSTEM_PROMPT_GHERKIN : SYSTEM_PROMPT
    const userPrompt = format === 'gherkin' ? buildPromptGherkin(request) : buildPrompt(request)

    // Create GroqClient instance here to ensure env vars are loaded
    const groqClient = new GroqClient()

    // Generate tests using Groq
    try {
      const groqResponse = await groqClient.generateTests(systemPrompt, userPrompt)
      
      // Parse the JSON content
      let parsedResponse: GenerateResponse | GenerateResponseGherkin
      try {
        parsedResponse = JSON.parse(groqResponse.content)
      } catch (parseError) {
        res.status(502).json({
          error: 'LLM returned invalid JSON format'
        })
        return
      }

      // Validate the response schema based on format
      const responseSchema = format === 'gherkin' ? GenerateResponseGherkinSchema : GenerateResponseSchema
      const responseValidation = responseSchema.safeParse(parsedResponse)
      
      if (!responseValidation.success) {
        res.status(502).json({
          error: 'LLM response does not match expected schema',
          details: responseValidation.error.message
        })
        return
      }

      // Add token usage info if available
      const finalResponse = {
        ...responseValidation.data,
        model: groqResponse.model,
        promptTokens: groqResponse.promptTokens,
        completionTokens: groqResponse.completionTokens
      }

      res.json(finalResponse)
    } catch (llmError) {
      console.error('LLM error:', llmError)
      res.status(502).json({
        error: 'Failed to generate tests from LLM service'
      })
      return
    }
  } catch (error) {
    console.error('Error in generate route:', error)
    res.status(500).json({
      error: 'Internal server error'
    })
  }
})