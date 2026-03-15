import chalk from "chalk";
import boxen from "boxen"; // You'll need to install this: npm install boxen

export function formatExplanation(data) {
  let output = "";

  // Explanation section
  output += boxen(chalk.white(data.explanation), {
    title: "📝 Explanation",
    titleAlignment: "left",
    padding: 1,
    margin: 1,
    borderColor: "blue",
    borderStyle: "round",
  });

  // Risks section
  if (data.risks && data.risks.length > 0) {
    output +=
      "\n" +
      boxen(data.risks.map((risk) => `⚠️  ${chalk.yellow(risk)}`).join("\n"), {
        title: "🔒 Security Risks",
        titleAlignment: "left",
        padding: 1,
        margin: 1,
        borderColor: "red",
        borderStyle: "round",
      });
  }

  // Alternatives section
  if (data.alternatives && data.alternatives.length > 0) {
    output +=
      "\n" +
      boxen(
        data.alternatives.map((alt) => `💡 ${chalk.green(alt)}`).join("\n"),
        {
          title: "✨ Better Alternatives",
          titleAlignment: "left",
          padding: 1,
          margin: 1,
          borderColor: "green",
          borderStyle: "round",
        }
      );
  }

  return output;
}

export function formatRisks(risks) {
  if (!risks || risks.length === 0) {
    return chalk.green("✅ No significant security risks detected");
  }

  return boxen(risks.map((risk) => `⚠️  ${chalk.yellow(risk)}`).join("\n"), {
    title: "🔒 Security Risks",
    titleAlignment: "left",
    padding: 1,
    borderColor: "red",
    borderStyle: "round",
  });
}

export function formatAlternatives(alternatives) {
  if (!alternatives || alternatives.length === 0) {
    return chalk.gray("No alternatives suggested");
  }

  return boxen(alternatives.map((alt) => `💡 ${chalk.green(alt)}`).join("\n"), {
    title: "✨ Better Alternatives",
    titleAlignment: "left",
    padding: 1,
    borderColor: "green",
    borderStyle: "round",
  });
}
