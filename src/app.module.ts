import { Module } from "@nestjs/common";
import { PdfController } from "./pdf.controller";
import { RagService } from "./rag.service";
import { VectorService } from "./vector.service";
import { LangChainService } from "./langchain.service";

@Module({
  imports: [],
  controllers: [PdfController],
  providers: [RagService, VectorService, LangChainService],
})
export class AppModule {}
