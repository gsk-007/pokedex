import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor(cacheInterval: number) {
        this.cache = new Cache(cacheInterval);
    }

    closeCache() {
        this.cache.stopReapLoop();
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url =
            pageURL || `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;

        const cacheData = this.cache.get<ShallowLocations>(url);
        if (cacheData != undefined) {
            return cacheData;
        }
        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            const locations = await res.json();
            this.cache.add(url, locations);
            return locations;
        } catch (e) {
            throw new Error(
                `Error fetching locations: ${(e as Error).message}`,
            );
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

        try {
            const res = await fetch(url);

            const cacheData = this.cache.get<Location>(url);
            if (cacheData != undefined) {
                return cacheData;
            }
            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            const location = await res.json();
            this.cache.add(url, location);
            return location;
        } catch (e) {
            throw new Error(
                `Error fetching location '${locationName}': ${(e as Error).message}`,
            );
        }
    }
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
    encounter_method_rates: {
        encounter_method: {
            name: string;
            url: string;
        };
        version_details: {
            rate: number;
            version: {
                name: string;
                url: string;
            };
        }[];
    }[];
    game_index: number;
    id: number;
    location: {
        name: string;
        url: string;
    };
    name: string;
    names: {
        language: {
            name: string;
            url: string;
        };
        name: string;
    }[];
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
        version_details: {
            encounter_details: {
                chance: number;
                condition_values: any[];
                max_level: number;
                method: {
                    name: string;
                    url: string;
                };
                min_level: number;
            }[];
            max_chance: number;
            version: {
                name: string;
                url: string;
            };
        }[];
    }[];
};
