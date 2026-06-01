import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter((word) => word !== "");
}

export function startREPL(state: State) {
    try {
        const { rl, commands } = state;
        rl.prompt();
        rl.on("line", async (input) => {
            const output = cleanInput(input);
            if (output.length > 0) {
            }
            if (output[0] == "exit") {
                await commands[output[0]].callback(state);
            }
            if (output[0] == "help") {
                await commands[output[0]].callback(state);
            }
            if (output[0] == "map") {
                await commands[output[0]].callback(state);
            }
            if (output[0] == "mapb") {
                await commands[output[0]].callback(state);
            }

            rl.prompt();
        });

        rl.on("SIGINT", () => {
            rl.pause();
        });
    } catch (err) {
        console.log("Error", err);
    }
}
