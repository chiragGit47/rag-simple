import { Injectable } from "@nestjs/common";
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { OpenAIEmbeddings } from '@langchain/openai';

@Injectable()
export class VectorService {
  private store: Chroma;

  constructor() {
    new OpenAIEmbeddings({
        apiKey: process.env.OPENAI_API_KEY,
        model: "text-embedding-3-small"
      })
      
    const embeddings = new OpenAIEmbeddings({
      apiKey: process.env.OPENAI_API_KEY,
    });

    this.store = new Chroma(embeddings, {
      collectionName: "pdf_chunks",
      url: "http://localhost:8000",
    });
  }

  async addChunks(chunks: string[]) {
    const docs = chunks.map((c, i) => ({
      pageContent: c,
      metadata: { chunk: i }
    }));
    await this.store.addDocuments(docs);
  }

  async query(question: string) {
    const results = await this.store.similaritySearch(question, 5);
    return results;
  }
}
