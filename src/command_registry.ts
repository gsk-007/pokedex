import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description:
                "Displays the names of 20 location areas in the Pokemon world",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description:
                "Displays the names of 20 location areas in the Pokemon world",
            callback: commandMapb,
        },
        explore: {
            name: "explore <location_name>",
            description: "Displays a list of all the Pokemon in a given area",
            callback: commandExplore,
        },
        catch: {
            name: "catch <pokemon_name>",
            description: "Catch Pokemon! and add them to you Pokedex",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect <pokemon_name>",
            description: "Displays the stats of a pokemon in your pokedex",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays your pokedex",
            callback: commandPokedex,
        },
        // can add more commands here
    };
}
