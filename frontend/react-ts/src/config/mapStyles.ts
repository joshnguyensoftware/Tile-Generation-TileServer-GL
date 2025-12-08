import type { LayerSpecification, SourceSpecification } from "maplibre-gl";
import { MAP_CONFIG } from "./mapConfig";
import { MAP_TILE_SIZE } from "./mapConfig";

export const MAP_SOURCES: Record<string, SourceSpecification> = {
    "here-map": {
        type: "raster",
        tiles: [MAP_CONFIG.sources.HERE.url],
        tileSize: MAP_TILE_SIZE,
        attribution: MAP_CONFIG.sources.HERE.attribution,
        minzoom: MAP_CONFIG.sources.HERE.minZoom,
        maxzoom: MAP_CONFIG.sources.HERE.maxZoom
    },

    "custom-tiles": {
        type: "raster",
        tiles: [MAP_CONFIG.sources.CUSTOM_TILES.url],
        minzoom: MAP_CONFIG.sources.CUSTOM_TILES.minZoom,
        maxzoom: MAP_CONFIG.sources.CUSTOM_TILES.maxZoom
    }
} 

export const MAP_LAYERS: LayerSpecification[] = [

    {
        id: "base-map",
        type: "raster",
        source: "here-map",
        minzoom: 0,
        maxzoom: 22
    },

    {
        id: "custome-tiles-layer",
        type: "raster",
        source: "custom-tiles",
        minzoom: 0,
        maxzoom: 14
    }

   
];
