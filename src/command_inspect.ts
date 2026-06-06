import { State } from "./state.js";

export async function commandInspect(state: State, args: string[]) {
    if (args.length == 0) {
        console.log("Pokemon name is required");
        return;
    }
    const pokemonName = args[0];

    if (!state.pokedex[pokemonName]) {
        console.log("you have not caught that pokemon");
        return;
    }

    const { name, height, weight, stats, types } = state.pokedex[pokemonName];

    console.log(`Name: ${name}`);
    console.log(`Height: ${height}`);
    console.log(`Weight: ${weight}`);
    console.log(`Stats:`);
    for (const stat of stats) {
        console.log(` -${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    for (const type of types) {
        console.log(` -${type.type.name}`);
    }
}
