import { Injectable } from "@nestjs/common";
import { ChatGroq } from "@langchain/groq";
import { PromptTemplate } from "@langchain/core/prompts";


@Injectable()
export class LangChainService {
  private model;

  constructor() {
    this.model = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY,
      model: "llama3-8b-8192",
    });
  }

  async askLLM(question: string, context: string) {
    const prompt = PromptTemplate.fromTemplate(`
You are a helpful assistant. Use the context to answer.

Context:
{context}

Question:
{question}

Answer:
`);

    const fullPrompt = await prompt.format({ question, context });

    const res = await this.model.invoke(fullPrompt);

    return res.content;
  }
}
