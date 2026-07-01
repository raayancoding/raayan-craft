import { BlockId } from '../world/block.js';
export var Biome;
(function (Biome) {
    Biome[Biome["Plains"] = 0] = "Plains";
    Biome[Biome["SunflowerPlains"] = 1] = "SunflowerPlains";
    Biome[Biome["SnowyPlains"] = 2] = "SnowyPlains";
    Biome[Biome["Forest"] = 3] = "Forest";
    Biome[Biome["BirchForest"] = 4] = "BirchForest";
    Biome[Biome["DarkForest"] = 5] = "DarkForest";
    Biome[Biome["FlowerForest"] = 6] = "FlowerForest";
    Biome[Biome["Taiga"] = 7] = "Taiga";
    Biome[Biome["SnowyTaiga"] = 8] = "SnowyTaiga";
    Biome[Biome["OldGrowthTaiga"] = 9] = "OldGrowthTaiga";
    Biome[Biome["Jungle"] = 10] = "Jungle";
    Biome[Biome["BambooJungle"] = 11] = "BambooJungle";
    Biome[Biome["SparseJungle"] = 12] = "SparseJungle";
    Biome[Biome["Savanna"] = 13] = "Savanna";
    Biome[Biome["WindsweptSavanna"] = 14] = "WindsweptSavanna";
    Biome[Biome["Badlands"] = 15] = "Badlands";
    Biome[Biome["WoodedBadlands"] = 16] = "WoodedBadlands";
    Biome[Biome["CherryGrove"] = 17] = "CherryGrove";
    Biome[Biome["Meadow"] = 18] = "Meadow";
    Biome[Biome["Swamp"] = 19] = "Swamp";
    Biome[Biome["MangroveSwamp"] = 20] = "MangroveSwamp";
    Biome[Biome["Mountains"] = 21] = "Mountains";
    Biome[Biome["JaggedPeaks"] = 22] = "JaggedPeaks";
    Biome[Biome["SnowySlopes"] = 23] = "SnowySlopes";
    Biome[Biome["StonyPeaks"] = 24] = "StonyPeaks";
    Biome[Biome["Beach"] = 25] = "Beach";
    Biome[Biome["River"] = 26] = "River";
    Biome[Biome["Ocean"] = 27] = "Ocean";
    Biome[Biome["MushroomFields"] = 28] = "MushroomFields";
    Biome[Biome["IceSpikes"] = 29] = "IceSpikes";
    Biome[Biome["LushCaves"] = 30] = "LushCaves";
    Biome[Biome["DripstoneCaves"] = 31] = "DripstoneCaves";
    Biome[Biome["DeepDark"] = 32] = "DeepDark";
})(Biome || (Biome = {}));
const DATA = {
    [Biome.Plains]: { surface: BlockId.Grass, treeChance: 0.02, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'oak' },
    [Biome.SunflowerPlains]: { surface: BlockId.Grass, treeChance: 0.03, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'oak' },
    [Biome.SnowyPlains]: { surface: BlockId.Snow, treeChance: 0, subDepth: 3, subSurface: BlockId.Dirt, treeType: null },
    [Biome.Forest]: { surface: BlockId.Grass, treeChance: 0.10, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'oak' },
    [Biome.BirchForest]: { surface: BlockId.Grass, treeChance: 0.15, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'birch' },
    [Biome.DarkForest]: { surface: BlockId.Grass, treeChance: 0.18, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'darkOak' },
    [Biome.FlowerForest]: { surface: BlockId.Grass, treeChance: 0.12, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'oak' },
    [Biome.Taiga]: { surface: BlockId.Grass, treeChance: 0.10, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'spruce' },
    [Biome.SnowyTaiga]: { surface: BlockId.Snow, treeChance: 0.05, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'spruce' },
    [Biome.OldGrowthTaiga]: { surface: BlockId.Podzol, treeChance: 0.12, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'tallSpruce' },
    [Biome.Jungle]: { surface: BlockId.Grass, treeChance: 0.20, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'jungle' },
    [Biome.BambooJungle]: { surface: BlockId.Grass, treeChance: 0.25, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'bamboo' },
    [Biome.SparseJungle]: { surface: BlockId.Grass, treeChance: 0.05, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'jungle' },
    [Biome.Savanna]: { surface: BlockId.Grass, treeChance: 0.02, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'acacia' },
    [Biome.WindsweptSavanna]: { surface: BlockId.Grass, treeChance: 0.01, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'acacia' },
    [Biome.Badlands]: { surface: BlockId.RedSand, treeChance: 0, subDepth: 4, subSurface: BlockId.Terracotta, treeType: null },
    [Biome.WoodedBadlands]: { surface: BlockId.RedSand, treeChance: 0.03, subDepth: 4, subSurface: BlockId.Terracotta, treeType: 'oak' },
    [Biome.CherryGrove]: { surface: BlockId.Grass, treeChance: 0.15, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'cherry' },
    [Biome.Meadow]: { surface: BlockId.Grass, treeChance: 0.03, subDepth: 3, subSurface: BlockId.Dirt, treeType: 'oak' },
    [Biome.Swamp]: { surface: BlockId.Mud, treeChance: 0.06, subDepth: 2, subSurface: BlockId.Dirt, treeType: 'oak' },
    [Biome.MangroveSwamp]: { surface: BlockId.Mud, treeChance: 0.15, subDepth: 2, subSurface: BlockId.Dirt, treeType: 'mangrove' },
    [Biome.Mountains]: { surface: BlockId.Stone, treeChance: 0.01, subDepth: 2, subSurface: BlockId.Stone, treeType: 'spruce' },
    [Biome.JaggedPeaks]: { surface: BlockId.Stone, treeChance: 0, subDepth: 2, subSurface: BlockId.Stone, treeType: null },
    [Biome.SnowySlopes]: { surface: BlockId.Snow, treeChance: 0, subDepth: 2, subSurface: BlockId.Stone, treeType: null },
    [Biome.StonyPeaks]: { surface: BlockId.Stone, treeChance: 0, subDepth: 2, subSurface: BlockId.Stone, treeType: null },
    [Biome.Beach]: { surface: BlockId.Sand, treeChance: 0, subDepth: 3, subSurface: BlockId.Sand, treeType: null },
    [Biome.River]: { surface: BlockId.Sand, treeChance: 0, subDepth: 3, subSurface: BlockId.Sand, treeType: null },
    [Biome.Ocean]: { surface: BlockId.Sand, treeChance: 0, subDepth: 4, subSurface: BlockId.Sand, treeType: null },
    [Biome.MushroomFields]: { surface: BlockId.Mycelium, treeChance: 0, subDepth: 3, subSurface: BlockId.Dirt, treeType: null },
    [Biome.IceSpikes]: { surface: BlockId.PackedIce, treeChance: 0, subDepth: 3, subSurface: BlockId.PackedIce, treeType: null },
    [Biome.LushCaves]: { surface: BlockId.Stone, treeChance: 0, subDepth: 4, subSurface: BlockId.Stone, treeType: null },
    [Biome.DripstoneCaves]: { surface: BlockId.Stone, treeChance: 0, subDepth: 4, subSurface: BlockId.Stone, treeType: null },
    [Biome.DeepDark]: { surface: BlockId.Sculk, treeChance: 0, subDepth: 4, subSurface: BlockId.Stone, treeType: null },
};
export function biomeData(b) {
    return DATA[b];
}
export function selectBiome(temp, moist, height, seaLevel) {
    if (height <= seaLevel) {
        if (height > seaLevel - 2 && temp > 0.3 && moist > 0.5)
            return Biome.River;
        return Biome.Ocean;
    }
    if (height > seaLevel + 30)
        return Biome.JaggedPeaks;
    if (height > seaLevel + 25)
        return Biome.SnowySlopes;
    if (height > seaLevel + 20)
        return Biome.Mountains;
    if (height > seaLevel + 15)
        return Biome.StonyPeaks;
    if (temp < 0.15)
        return Biome.IceSpikes;
    if (temp < 0.25)
        return Biome.SnowyPlains;
    if (temp < 0.35) {
        if (moist > 0.5)
            return Biome.SnowyTaiga;
        return Biome.Taiga;
    }
    if (temp > 0.7 && moist < 0.3)
        return Biome.Badlands;
    if (temp > 0.65 && moist < 0.35)
        return Biome.WindsweptSavanna;
    if (temp > 0.6 && moist < 0.4)
        return Biome.Savanna;
    if (temp > 0.7 && moist > 0.7)
        return Biome.Jungle;
    if (temp > 0.65 && moist > 0.65)
        return Biome.BambooJungle;
    if (temp > 0.6 && moist > 0.6)
        return Biome.SparseJungle;
    if (temp > 0.5 && moist > 0.8)
        return Biome.MangroveSwamp;
    if (temp > 0.45 && moist > 0.75)
        return Biome.Swamp;
    if (moist > 0.6 && temp > 0.4 && temp < 0.6)
        return Biome.CherryGrove;
    if (moist > 0.55 && temp > 0.35 && temp < 0.55)
        return Biome.Meadow;
    if (height > seaLevel + 5 && moist < 0.3)
        return Biome.WindsweptSavanna;
    if (height > seaLevel + 8)
        return Biome.Mountains;
    if (moist > 0.6) {
        if (moist > 0.75)
            return Biome.DarkForest;
        if (moist > 0.7)
            return Biome.FlowerForest;
        return Biome.Forest;
    }
    if (moist > 0.5)
        return Biome.BirchForest;
    if (moist > 0.4)
        return Biome.OldGrowthTaiga;
    return Biome.Plains;
}
