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
    // Tundra: cold regions
    if (temp < 0.30)
        return Biome.Tundra;
    // Desert: hot and dry
    if (temp > 0.55 && moist < 0.40)
        return Biome.Desert;
    // Jungle: hot and very wet
    if (temp > 0.50 && moist > 0.70)
        return Biome.Jungle;
    // Swamp: very wet
    if (moist > 0.80)
        return Biome.Swamp;
    // Dark Forest: wet and warm
    if (moist > 0.60 && temp > 0.45)
        return Biome.DarkForest;
    // Savanna: warm and dry-ish
    if (temp > 0.50 && moist < 0.45)
        return Biome.Savanna;
    // Forest: moderately wet (narrow band)
    if (moist > 0.55 && moist <= 0.60)
        return Biome.Forest;
    // Plains: everything else (small patches)
    return Biome.Plains;
}
