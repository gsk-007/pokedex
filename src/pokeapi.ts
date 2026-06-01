export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const slug = "/location-area";
        if (!pageURL) {
            const res = await fetch(PokeAPI.baseURL + slug);
            return res.json();
        }
        const res = await fetch(pageURL);
        return res.json();
    }

    // async fetchLocation(locationName: string): Promise<Location> {
    //   // implement this
    // }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: ShallowLocation[];
};

type ShallowLocation = {
    id: number;
    name: string;
};

export type Location = {
    // add properties here
};
