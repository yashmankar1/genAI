const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const interviewReportSchema = z.object({
  technicalQuestions: z.array(
    z.object({
      question: z
        .string()
        .describe("Technical question can be asked in the interview"),
      intenstion: z
        .string()
        .describe(
          "The intension of interviewer behind asking this question",
        ),
      answer: z
        .string()
        .describe(
          "How to answer this question, what points to cover, what approach to take, etc.",
        ),
    }),
  ),
});

const behavioralQuestionsSchema = z.object({
  technicalQuestions: z.array(
    z.object({
      question: z
        .string()
        .describe("Technical question can be asked in the interview"),
      intenstion: z
        .string()
        .describe(
          "The intension of interviewer behind asking this question",
        ),
      answer: z
        .string()
        .describe(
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
