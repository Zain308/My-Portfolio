import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyDfYR-IfkGS4BT7aHhWB2YP4AhXWPElol4")

export async function POST() {
  try {
    console.log("Starting AI suggestion generation...")
    const model = genAI.getGenerativeModel({ model: "gemini-pro" })

    const prompt = `Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?||What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    console.log("AI response:", text)
    return Response.json({ success: true, message: text })
  } catch (error) {
    console.error("Error generating suggestions:", error)

    // Fallback suggestions if AI fails
    const fallbackSuggestions =
      "What's your favorite way to spend a weekend?||What's something that made you laugh recently?||What's a skill you'd love to learn?"

    return Response.json({
      success: true,
      message: fallbackSuggestions,
      fallback: true,
    })
  }
}
