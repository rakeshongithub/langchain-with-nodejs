import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";
import { ChatGroq } from "@langchain/groq";

// Initialize OpenAI LLM
const openAiLlm = new ChatOpenAI({
  model: "o1-mini",
  temperature: 0.5,
});

// Initialize Groq LLM
const groqLlm = new ChatGroq({
  model: "openai/gpt-oss-20b",
  temperature: 0,
});

const result = await groqLlm.invoke("What LLM are you?");

console.log("Assistant", result.content);
