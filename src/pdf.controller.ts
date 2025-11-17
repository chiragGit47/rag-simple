import { Controller, Post, UploadedFile, UseInterceptors, Body } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { RagService } from "./rag.service";
import pdf from "pdf-parse";

@Controller("pdf")
export class PdfController {
  constructor(private rag: RagService) {}

  @Post("upload")
  @UseInterceptors(FileInterceptor("file"))
  async upload(@UploadedFile() file: Express.Multer.File) {
    const parsed = await pdf(file.buffer);
    return this.rag.savePdfText(parsed.text);
  }

  @Post("query")
  async query(@Body() body: { question: string }) {
    return this.rag.ask(body.question);
  }
}
