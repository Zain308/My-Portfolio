import { google } from "@ai-sdk/google"
import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { context } = await request.json()

    const { text } = await generateText({
      model: google("gemini-1.5-flash"),
      prompt: `Generate 5 creative and engaging message suggestions for someone wanting to contact a full-stack developer named Zain. The messages should be professional yet friendly, and cover topics like:
      - Project collaboration
      - Technical questions
      - Career advice
      - Technology discussions
      - General networking
      
      Context: ${context}
      
      Format each suggestion as a complete sentence, separated by "||". Make them diverse and interesting.`,
    })

    return Response.json({
      success: true,
      message: text,
      fallback: false,
    })
  } catch (error) {
    console.error("AI Suggestions Error:", error)

    // Fallback suggestions
    const fallbackSuggestions = [
      "What's your favorite project you've worked on recently?",
      "How do you approach learning new technologies?",
      "What advice would you give to someone starting in full-stack development?",
      "Which AI tools do you find most useful in your development workflow?",
      "What's the most challenging technical problem you've solved?",
    ].join("||")

    return Response.json({
      success: true,
      message: fallbackSuggestions,
      fallback: true,
    })
  }
}
