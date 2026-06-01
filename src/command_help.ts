import { State } from "./state.js";

export async function commandHelp({ commands }: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage!\n");
    for (const command of Object.values(commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
}
