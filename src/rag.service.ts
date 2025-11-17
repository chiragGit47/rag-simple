import { Injectable } from "@nestjs/common";
import { VectorService } from "./vector.service";
import { LangChainService } from "./langchain.service";

@Injectable()
export class RagService {
  constructor(
    private vector: VectorService,
    private llm: LangChainService
  ) {}

  split(text: string, size = 800) {
    const out: string[] = [];

    for (let i = 0; i < text.length; i += size) {
      out.push(text.slice(i, i + size));
    }
    return out;
  }

  async savePdfText(text: string) {
    const chunks = this.split(text);
    await this.vector.addChunks(chunks);
    return { message: "PDF indexed successfully" };
  }

  async ask(question: string) {
    const docs = await this.vector.query(question);
    const context = docs.map(d => d.pageContent).join("\n\n");
    return { answer: await this.llm.askLLM(question, context) };
  }
}
