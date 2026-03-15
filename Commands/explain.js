import chalk from "chalk";
import { getAIExplanation } from "../Services/ai-service.js";
import {
  formatExplanation,
  formatRisks,
  formatAlternatives,
} from "../Utils/formatter.js";

export async function explainCommand(command, options) {
  console.log(chalk.blue("🔍 Analyzing command:"), chalk.yellow(command), "\n");

  // Show loading indicator
  const spinner = ["|", "/", "-", "\\"];
  let i = 0;
  const interval = setInterval(() => {
    process.stdout.write(
      `\r${chalk.gray(spinner[i])} Getting AI explanation...`
    );
    i = (i + 1) % spinner.length;
  }, 100);

  try {
    const explanation = await getAIExplanation(command);
    clearInterval(interval);
    process.stdout.write("\r" + " ".repeat(50) + "\r"); // Clear loading line

    // Format output based on options
    if (options.risks) {
      console.log(formatRisks(explanation.risks));
    } else if (options.alternatives) {
      console.log(formatAlternatives(explanation.alternatives));
    } else {
      console.log(formatExplanation(explanation));
    }
  } catch (error) {
    clearInterval(interval);
    throw new Error(`Failed to get explanation: ${error.message}`);
  }
}
