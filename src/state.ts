import { createInterface, type Interface } from "readline";
import { stdin, stdout } from "node:process";
import { getCommands } from "./command_registry.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
    commands: Record<string, CLICommand>;
    rl: Interface;
    pokeAPI: PokeAPI;
    previousLocationsURL: string | null;
    nextLocationsURL: string | null;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number): State {
    const rl = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > ",
    });

    const commands = getCommands();

    const pokeAPI = new PokeAPI(cacheInterval);

    return {
        commands,
        rl,
        pokeAPI,
        previousLocationsURL: null,
        nextLocationsURL: null,
    };
}
