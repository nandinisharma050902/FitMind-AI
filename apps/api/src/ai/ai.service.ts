import { Injectable } from "@nestjs/common";

@Injectable()
export class AiService {
  async chat(message: string) {
    return {
      reply: `AI Coach says: ${message}`,
    };
  }
}