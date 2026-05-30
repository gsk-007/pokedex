import * as readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { getCommands } from "./command_registry.js";

const commands = getCommands()

export function cleanInput(input: string): string[] {
    return input
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter((word) => word !== "");
}

export function startREPL() {
    const rl = readline.createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > ",
    });
    rl.prompt();
    rl.on("line", (input) => {
        const output = cleanInput(input);
        if (output.length > 0) {
        }
            if (output[0] == "exit") {
              commands[output[0]].callback(commands)
          }
            if (output[0] == "help") {
              commands[output[0]].callback(commands)
          }
            rl.prompt();
    });

    rl.on("SIGINT", () => {
        rl.pause();
    });
}
