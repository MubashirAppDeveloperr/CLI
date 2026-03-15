import { getAIExplanation } from "./Services/ai-service.js";
import dotenv from "dotenv";

dotenv.config();

async function test() {
  try {
    const result = await getAIExplanation("tar -xzvf archive.tar.gz");
    console.log("Test result:", result);
  } catch (error) {
    console.error("Test failed:", error);
  }
}

test();
