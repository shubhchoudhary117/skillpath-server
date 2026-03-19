import ENV from "@src/common/constants/ENV";
import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: ENV.OPEN_AI_KEY!,
});