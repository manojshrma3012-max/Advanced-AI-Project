import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import {ChatMistralAI} from '@langchain/mistralai'
import dotenv from 'dotenv'
dotenv.config()
const groqllm = new ChatGroq({
    apiKey:process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
    temperature: 0.7,
    maxTokens: undefined,
    maxRetries: 2,
})
const geminillm = new ChatMistralAI({
  apiKey:"process.env.GOOGLE_API_KEY",
  mmodel:"mistral-small-2506",
  temperature: 0.7,
  maxRetries: 2,
  // apiKey: "...",
  // other params...
});
 export function getmodel(agent){
    switch (agent) {
        case "chat":
            return geminillm
         case "coding":
            return geminillm
         case "search":
            return geminillm      
        default:
            return geminillm;
    }
 }