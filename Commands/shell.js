import inquirer from "inquirer";
import chalk from "chalk";
import fs from "fs/promises";
import { homedir } from "os";
import { join } from "path";

export async function setupShellIntegration() {
  console.log(chalk.blue("🔧 Setting up shell integration...\n"));

  const { shell } = await inquirer.prompt([
    {
      type: "list",
      name: "shell",
      message: "Which shell are you using?",
      choices: ["bash", "zsh", "fish"],
    },
  ]);

  let rcFile;
  let aliasLine =
    '\n# Explain command alias\nalias explain="npx explain-cmd"\n';

  switch (shell) {
    case "bash":
      rcFile = join(homedir(), ".bashrc");
      break;
    case "zsh":
      rcFile = join(homedir(), ".zshrc");
      break;
    case "fish":
      rcFile = join(homedir(), ".config", "fish", "config.fish");
      aliasLine =
        '\n# Explain command alias\nalias explain="npx explain-cmd"\n';
      break;
  }

  try {
    // Check if file exists and append alias
    await fs.appendFile(rcFile, aliasLine);
    console.log(chalk.green(`✅ Added alias to ${rcFile}`));
    console.log(chalk.yellow("\nPlease restart your shell or run:"));
    console.log(chalk.white(`source ${rcFile}`));
  } catch (error) {
    console.error(
      chalk.red("Failed to setup shell integration:"),
      error.message
    );
  }
}
