import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter((word) => word !== "");
}

export async function startREPL(state: State) {
    state.rl.prompt();
    const { rl, commands } = state;
    rl.prompt();
    rl.on("line", async (input) => {
        const output = cleanInput(input);
        if (output.length == 0) {
            state.rl.prompt();
            return;
        }

        const commandName = output[0];
        const args = output.slice(1);
        const cmd = commands[output[0]];

        if (!cmd) {
            console.log(
                `Unknown command: "${commandName}". Type "help" for a list of commands.`,
            );
            state.rl.prompt();
            return;
        }
        try {
            await cmd.callback(state, args);
        } catch (err) {
            console.log("Error", (err as Error).message);
        }

        state.rl.prompt();
    });

    rl.on("SIGINT", () => {
        rl.close();
    });
}
