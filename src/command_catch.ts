import { State } from "./state.js";

const THRESHOLD = 50;

export async function commandCatch(state: State, args: string[]) {
    if (args.length == 0) {
        console.log("Pokemon name is required");
        return;
    }
    const pokemonName = args[0];

    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    const isCaught =
        Math.floor(Math.random() * pokemon.base_experience) <= THRESHOLD;

    if (isCaught) {
        console.log(`${pokemon.name} was caught!`);
        state.pokedex[pokemon.name] = pokemon;
    } else {
        console.log(`${pokemon.name} escaped!`);
    }
}
