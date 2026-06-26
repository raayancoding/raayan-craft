import { BlockId } from '../world/block.js';
export var Biome;
(function (Biome) {
    Biome[Biome["Plains"] = 0] = "Plains";
    Biome[Biome["Forest"] = 1] = "Forest";
    Biome[Biome["Desert"] = 2] = "Desert";
    Biome[Biome["Mountains"] = 3] = "Mountains";
    Biome[Biome["Tundra"] = 4] = "Tundra";
    Biome[Biome["Jungle"] = 5] = "Jungle";
    Biome[Biome["Swamp"] = 6] = "Swamp";
    Biome[Biome["DarkForest"] = 7] = "DarkForest";
    Biome[Biome["Ocean"] = 8] = "Ocean";
    Biome[Biome["Savanna"] = 9] = "Savanna";
})(Biome || (Biome = {}));
const DATA = {
    [Biome.Plains]: { surface: BlockId.Grass, treeChance: 0.02, subDepth: 3, subSurface: BlockId.Dirt },
    [Biome.Forest]: { surface: BlockId.Grass, treeChance: 0.12, subDepth: 3, subSurface: BlockId.Dirt },
    [Biome.Desert]: { surface: BlockId.Sand, treeChance: 0, subDepth: 4, subSurface: BlockId.Sand },
    [Biome.Mountains]: { surface: BlockId.Stone, treeChance: 0.01, subDepth: 2, subSurface: BlockId.Stone },
    [Biome.Tundra]: { surface: BlockId.Snow, treeChance: 0.005, subDepth: 3, subSurface: BlockId.Dirt },
    [Biome.Jungle]: { surface: BlockId.Grass, treeChance: 0.20, subDepth: 3, subSurface: BlockId.Dirt },
    [Biome.Swamp]: { surface: BlockId.Sand, treeChance: 0.06, subDepth: 2, subSurface: BlockId.Dirt },
    [Biome.DarkForest]: { surface: BlockId.Grass, treeChance: 0.18, subDepth: 3, subSurface: BlockId.Dirt },
    [Biome.Ocean]: { surface: BlockId.Sand, treeChance: 0, subDepth: 4, subSurface: BlockId.Sand },
    [Biome.Savanna]: { surface: BlockId.Grass, treeChance: 0.01, subDepth: 3, subSurface: BlockId.Dirt },
};
export function biomeData(b) {
    return DATA[b];
}
export function selectBiome(temp, moist, height, seaLevel) {
    if (height <= seaLevel)
        return Biome.Ocean;
    if (height > seaLevel + 28)
        return Biome.Mountains;
    if (temp < 0.25)
        return Biome.Tundra;
    if (temp > 0.62 && moist < 0.4)
        return Biome.Desert;
    if (temp > 0.5 && moist > 0.65)
        return Biome.Jungle;
    if (moist > 0.75)
        return Biome.Swamp;
    if (moist > 0.6)
        return Biome.Forest;
    if (temp > 0.5 && moist < 0.35)
        return Biome.Savanna;
    return Biome.Plains;
}
