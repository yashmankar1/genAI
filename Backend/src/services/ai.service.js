const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const interactionSchema = z.object({
  technicalQuestions: z.array(
    z.object({
      question: z
        .string()
        .description("Technical question can be asked in the interview"),
      intension: z
        .string()
        .description(
          "The intension of interviewer behind asking this question",
        ),
      answer: z
        .string()
        .description(
          "How to answer this question, what points to cover, what approach to take, etc.",
        ),
    }),
  ),
});

async function invokeGeminiAi() {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input:
      "Explain what is interview preparation and how to do it effectively.",
  });
  console.log(interaction.output_text);
}

module.exports = invokeGeminiAi;
