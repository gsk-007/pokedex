import { State } from "./state.js";

export async function commandExplore(state: State, args: string[]) {
    if (args.length == 0) {
        console.log("Location name is required");
        return;
    }
    const location = args[0];

    console.log("Exploring pastoria-city-area...");
    const data = await state.pokeAPI.fetchLocation(location);

    console.log("Found Pokemon:");
    for (const item of data.pokemon_encounters) {
        console.log(" - " + item.pokemon.name);
    }
}
