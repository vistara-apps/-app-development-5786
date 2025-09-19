import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateEmailContent = async (prompt, context = {}) => {
  try {
    const systemPrompt = `You are an expert email marketing copywriter. Generate compelling email content based on the user's request. Consider best practices for email marketing including:
    - Clear, engaging subject lines
    - Personalized content
    - Strong calls-to-action
    - Mobile-friendly formatting
    - Industry-specific tone and style
    
    Context: ${JSON.stringify(context)}`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('AI Generation Error:', error)
    return "Sorry, I'm unable to generate content right now. Please try again later."
  }
}

export const improveSujectLine = async (subject, industry, goal) => {
  try {
    const prompt = `Improve this email subject line for better open rates:
    
    Current subject: "${subject}"
    Industry: ${industry}
    Goal: ${goal}
    
    Provide 3 improved versions with explanations of why they would perform better.`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        { role: 'user', content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('AI Subject Line Error:', error)
    return "Unable to improve subject line at this time."
  }
}

export const analyzeEmailContent = async (content) => {
  try {
    const prompt = `Analyze this email content and provide feedback on:
    1. Clarity and readability
    2. Call-to-action effectiveness
    3. Personalization opportunities
    4. Mobile optimization
    5. Overall engagement potential
    
    Email content: "${content}"
    
    Provide specific, actionable suggestions for improvement.`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        { role: 'user', content: prompt }
      ],
      max_tokens: 800,
      temperature: 0.7,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('AI Analysis Error:', error)
    return "Unable to analyze content at this time."
  }
}