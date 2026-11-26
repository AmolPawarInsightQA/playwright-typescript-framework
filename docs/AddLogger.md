
## **Logger Setup**

1. Install Chalk → `npm i --save-dev chalk`
2. Create a file `tests/helpers/logger.ts`
3. Import the log function and start logging
4. Run a test and see the logs
5. Done! 🎉

## **Use the following code to set up a logger util**

```ts
import { test } from "@playwright/test";
import chalk from "chalk";

type Level = "log" | "info" | "warn" | "error";

export async function log(level: Level, message: string) {
    const plainLine = `[${level.toUpperCase()}]: ${message}`; // For Allure
    let coloredLine = plainLine;

    // Pick color based on log level
    switch (level) {
        case "info":
            coloredLine = chalk.blue(plainLine);
            break;
        case "warn":
            coloredLine = chalk.yellow(plainLine);
            break;
        case "error":
            coloredLine = chalk.red(plainLine);
            break;
        default:
            coloredLine = chalk.white(plainLine);
    }

    // Print colored text in terminal
    (console[level] || console.log)(coloredLine);

    // Send plain text to Allure
    await test.step(plainLine, async () => {});
}

```
