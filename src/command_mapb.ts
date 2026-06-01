import { State } from "./state.js";

export async function commandMapb(state: State) {
    let data;
    if (!state.previousLocationsURL) {
        console.log("you're on the first page");
    } else {
        data = await state.pokeAPI.fetchLocations(state.previousLocationsURL);
        state.previousLocationsURL = data.previous;
        state.nextLocationsURL = data.next;

        for (const item of data.results) {
            console.log(item.name);
        }
    }
}
