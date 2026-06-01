import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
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
            name: "help",
            description:
                "Displays the names of 20 location areas in the Pokemon world",
            callback: commandMap,
        },
        mapb: {
            name: "help",
            description:
                "Displays the names of 20 location areas in the Pokemon world",
            callback: commandMapb,
        },
        // can add more commands here
    };
}
