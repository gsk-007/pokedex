export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;

        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            return res.json();
        } catch (e) {
            throw new Error(
                `Error fetching locations: ${(e as Error).message}`,
            );
        }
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
