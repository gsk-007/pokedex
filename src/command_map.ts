import { State } from "./state.js";

export async function commandMap(state: State) {
    let data;
    if (!state.nextLocationsURL) {
        data = await state.pokeAPI.fetchLocations();
    } else {
        data = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    }

    state.previousLocationsURL = data.previous;
    state.nextLocationsURL = data.next;

    for (const item of data.results) {
        console.log(item.name);
    }
}
