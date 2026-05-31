import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter((word) => word !== "");
}

export function startREPL(state: State) {
    const { rl, commands } = state;
    rl.prompt();
    rl.on("line", (input) => {
        const output = cleanInput(input);
        if (output.length > 0) {
        }
        if (output[0] == "exit") {
            commands[output[0]].callback(state);
        }
        if (output[0] == "help") {
            commands[output[0]].callback(state);
        }
        rl.prompt();
    });

    rl.on("SIGINT", () => {
        rl.pause();
    });
}
