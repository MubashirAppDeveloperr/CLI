#!/usr/bin/env node

import { Command } from "commander";
import dotenv from "dotenv";
import chalk from "chalk";
import { explainCommand } from "./Commands/explain.js";
import { setupShellIntegration } from "./Commands/shell.js";

// Load environment variables
dotenv.config();

const program = new Command();

program
  .name("explain")
  .description("CLI tool that explains terminal commands using AI")
  .version("1.0.0");

// Main explain command
program
  .command("explain")
  .description("Explain a terminal command")
  .argument("<command>", "The command to explain")
  .option("-r, --risks", "Show only security risks")
  .option("-a, --alternatives", "Show only alternative suggestions")
  .action(async (cmd, options) => {
    try {
      await explainCommand(cmd, options);
    } catch (error) {
      console.error(chalk.red("Error:"), error.message);
      process.exit(1);
    }
  });

// Setup shell integration
program
  .command("setup-shell")
  .description("Setup shell integration for quick access")
  .action(setupShellIntegration);

// Allow running without subcommand (direct explain)
program
  .argument("[command]", "Command to explain (optional)")
  .action(async (cmd) => {
    if (cmd) {
      try {
        await explainCommand(cmd, {});
      } catch (error) {
        console.error(chalk.red("Error:"), error.message);
        process.exit(1);
      }
    } else {
      program.help();
    }
  });

program.parse();
