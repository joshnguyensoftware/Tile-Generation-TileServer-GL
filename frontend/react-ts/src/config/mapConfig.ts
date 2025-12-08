import { HERE_API_KEY } from "./config.ts";

export const MAP_TILE_SIZE = 256;

export const MAP_CONFIG = {
    initialCenter: [174.7633, -36.8485] as [number, number], // Auckland, NZ
    initialZoom: 10,
    sources: {
        HERE: {
            url: `https://maps.hereapi.com/v3/base/mc/{z}/{x}/{y}/png8?apiKey=${HERE_API_KEY}`,
            attribution: '&copy; HERE 2025',
            minZoom: 0,
            maxZoom: 14
        },

        CUSTOM_TILES: {
            url: 'http://localhost:8080/styles/basic/512/{z}/{x}/{y}.png',
            minZoom: 0,
            maxZoom: 14
        }
    }

}
