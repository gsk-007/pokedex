import * as readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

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
        prompt: "Pokedox > ",
    });
    rl.prompt();
    rl.on("line", (input) => {
        const output = cleanInput(input);
        if (output.length > 0) {
            console.log(`Your command was: ${output[0]}`)
        }
            rl.prompt();
    });

    rl.on("SIGINT", () => {
        rl.pause();
    });
}
