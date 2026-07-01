/** Numeric block ids. Keep Air = 0 so a zeroed chunk is empty. */
export var BlockId;
(function (BlockId) {
    BlockId[BlockId["Air"] = 0] = "Air";
    BlockId[BlockId["Grass"] = 1] = "Grass";
    BlockId[BlockId["Dirt"] = 2] = "Dirt";
    BlockId[BlockId["Stone"] = 3] = "Stone";
    BlockId[BlockId["Sand"] = 4] = "Sand";
    BlockId[BlockId["Water"] = 5] = "Water";
    BlockId[BlockId["Log"] = 6] = "Log";
    BlockId[BlockId["Leaves"] = 7] = "Leaves";
    BlockId[BlockId["Bedrock"] = 8] = "Bedrock";
    BlockId[BlockId["CoalOre"] = 9] = "CoalOre";
    BlockId[BlockId["IronOre"] = 10] = "IronOre";
    BlockId[BlockId["Cobblestone"] = 11] = "Cobblestone";
    BlockId[BlockId["Plank"] = 12] = "Plank";
    BlockId[BlockId["CraftingTable"] = 13] = "CraftingTable";
    // --- New blocks ---
    BlockId[BlockId["Gravel"] = 14] = "Gravel";
    BlockId[BlockId["Glass"] = 15] = "Glass";
    BlockId[BlockId["DiamondOre"] = 16] = "DiamondOre";
    BlockId[BlockId["GoldOre"] = 17] = "GoldOre";
    BlockId[BlockId["GlowstoneBlock"] = 18] = "GlowstoneBlock";
    BlockId[BlockId["Obsidian"] = 19] = "Obsidian";
    BlockId[BlockId["Netherrack"] = 20] = "Netherrack";
    BlockId[BlockId["SoulSand"] = 21] = "SoulSand";
    BlockId[BlockId["Snow"] = 22] = "Snow";
    BlockId[BlockId["Ice"] = 23] = "Ice";
    BlockId[BlockId["Clay"] = 24] = "Clay";
    BlockId[BlockId["Sandstone"] = 25] = "Sandstone";
    BlockId[BlockId["StoneBrick"] = 26] = "StoneBrick";
    BlockId[BlockId["Brick"] = 27] = "Brick";
    BlockId[BlockId["Furnace"] = 28] = "Furnace";
    BlockId[BlockId["DarkOakLog"] = 29] = "DarkOakLog";
    BlockId[BlockId["DarkLeaves"] = 30] = "DarkLeaves";
    BlockId[BlockId["Lava"] = 31] = "Lava";
    BlockId[BlockId["TallGrass"] = 32] = "TallGrass";
    BlockId[BlockId["DeadBush"] = 33] = "DeadBush";
    BlockId[BlockId["LapisOre"] = 34] = "LapisOre";
    BlockId[BlockId["RedstoneOre"] = 35] = "RedstoneOre";
    BlockId[BlockId["Bookshelf"] = 36] = "Bookshelf";
    BlockId[BlockId["GoldBlock"] = 37] = "GoldBlock";
    BlockId[BlockId["DiamondBlock"] = 38] = "DiamondBlock";
    BlockId[BlockId["IronBlock"] = 39] = "IronBlock";
    BlockId[BlockId["Sponge"] = 40] = "Sponge";
    BlockId[BlockId["Prismarine"] = 41] = "Prismarine";
    BlockId[BlockId["Melon"] = 42] = "Melon";
    BlockId[BlockId["Pumpkin"] = 43] = "Pumpkin";
    BlockId[BlockId["Cactus"] = 44] = "Cactus";
    BlockId[BlockId["CraftingBrewingStand"] = 45] = "CraftingBrewingStand";
    BlockId[BlockId["EnchantingTable"] = 46] = "EnchantingTable";
    BlockId[BlockId["EndStone"] = 47] = "EndStone";
    BlockId[BlockId["EnderChest"] = 48] = "EnderChest";
    BlockId[BlockId["Beacon"] = 49] = "Beacon";
    BlockId[BlockId["Lectern"] = 50] = "Lectern";
    BlockId[BlockId["SmithingTable"] = 51] = "SmithingTable";
    BlockId[BlockId["BrewingStand"] = 52] = "BrewingStand";
    BlockId[BlockId["Piston"] = 53] = "Piston";
    BlockId[BlockId["StickyPiston"] = 54] = "StickyPiston";
    BlockId[BlockId["Observer"] = 55] = "Observer";
    BlockId[BlockId["Dispenser"] = 56] = "Dispenser";
    BlockId[BlockId["Hopper"] = 57] = "Hopper";
    BlockId[BlockId["RedstoneLamp"] = 58] = "RedstoneLamp";
    BlockId[BlockId["Anvil"] = 59] = "Anvil";
    BlockId[BlockId["Barrel"] = 60] = "Barrel";
    BlockId[BlockId["Smoker"] = 61] = "Smoker";
    BlockId[BlockId["BlastFurnace"] = 62] = "BlastFurnace";
    BlockId[BlockId["Stonecutter"] = 63] = "Stonecutter";
    BlockId[BlockId["Campfire"] = 64] = "Campfire";
    BlockId[BlockId["IronGolemBlock"] = 65] = "IronGolemBlock";
    BlockId[BlockId["CherryLog"] = 66] = "CherryLog";
    BlockId[BlockId["CherryLeaves"] = 67] = "CherryLeaves";
    BlockId[BlockId["MangroveLog"] = 68] = "MangroveLog";
    BlockId[BlockId["MangroveLeaves"] = 69] = "MangroveLeaves";
    BlockId[BlockId["AcaciaLog"] = 70] = "AcaciaLog";
    BlockId[BlockId["AcaciaLeaves"] = 71] = "AcaciaLeaves";
    BlockId[BlockId["SpruceLog"] = 72] = "SpruceLog";
    BlockId[BlockId["SpruceLeaves"] = 73] = "SpruceLeaves";
    BlockId[BlockId["BirchLog"] = 74] = "BirchLog";
    BlockId[BlockId["BirchLeaves"] = 75] = "BirchLeaves";
    BlockId[BlockId["BambooBlock"] = 76] = "BambooBlock";
    BlockId[BlockId["CocoaBlock"] = 77] = "CocoaBlock";
    BlockId[BlockId["LilyPad"] = 78] = "LilyPad";
    BlockId[BlockId["Mycelium"] = 79] = "Mycelium";
    BlockId[BlockId["Podzol"] = 80] = "Podzol";
    BlockId[BlockId["RedSand"] = 81] = "RedSand";
    BlockId[BlockId["Terracotta"] = 82] = "Terracotta";
    BlockId[BlockId["Blackstone"] = 83] = "Blackstone";
    BlockId[BlockId["Basalt"] = 84] = "Basalt";
    BlockId[BlockId["WarpedStem"] = 85] = "WarpedStem";
    BlockId[BlockId["CrimsonStem"] = 86] = "CrimsonStem";
    BlockId[BlockId["ChorusPlant"] = 87] = "ChorusPlant";
    BlockId[BlockId["PackedIce"] = 88] = "PackedIce";
    BlockId[BlockId["BlueIce"] = 89] = "BlueIce";
    BlockId[BlockId["Mud"] = 90] = "Mud";
    BlockId[BlockId["Sculk"] = 91] = "Sculk";
    BlockId[BlockId["MossBlock"] = 92] = "MossBlock";
    BlockId[BlockId["DripstoneBlock"] = 93] = "DripstoneBlock";
    BlockId[BlockId["AzaleaLeaves"] = 94] = "AzaleaLeaves";
    BlockId[BlockId["FloweringAzaleaLeaves"] = 95] = "FloweringAzaleaLeaves";
    BlockId[BlockId["Door"] = 96] = "Door";
    BlockId[BlockId["DoorOpen"] = 97] = "DoorOpen";
})(BlockId || (BlockId = {}));
/** Atlas tile ids (index into the atlas grid). */
export var Tile;
(function (Tile) {
    // 0-30: existing tiles
    Tile[Tile["GrassTop"] = 0] = "GrassTop";
    Tile[Tile["GrassSide"] = 1] = "GrassSide";
    Tile[Tile["Dirt"] = 2] = "Dirt";
    Tile[Tile["Stone"] = 3] = "Stone";
    Tile[Tile["Sand"] = 4] = "Sand";
    Tile[Tile["Water"] = 5] = "Water";
    Tile[Tile["LogTop"] = 6] = "LogTop";
    Tile[Tile["LogSide"] = 7] = "LogSide";
    Tile[Tile["Leaves"] = 8] = "Leaves";
    Tile[Tile["Bedrock"] = 9] = "Bedrock";
    Tile[Tile["CoalOre"] = 10] = "CoalOre";
    Tile[Tile["IronOre"] = 11] = "IronOre";
    Tile[Tile["Cobblestone"] = 12] = "Cobblestone";
    Tile[Tile["Plank"] = 13] = "Plank";
    Tile[Tile["Coal"] = 14] = "Coal";
    Tile[Tile["IronIngot"] = 15] = "IronIngot";
    Tile[Tile["Stick"] = 16] = "Stick";
    Tile[Tile["WoodPickaxe"] = 17] = "WoodPickaxe";
    Tile[Tile["StonePickaxe"] = 18] = "StonePickaxe";
    Tile[Tile["IronPickaxe"] = 19] = "IronPickaxe";
    Tile[Tile["DiamondPickaxe"] = 20] = "DiamondPickaxe";
    Tile[Tile["NetheritePickaxe"] = 21] = "NetheritePickaxe";
    Tile[Tile["WoodAxe"] = 22] = "WoodAxe";
    Tile[Tile["StoneAxe"] = 23] = "StoneAxe";
    Tile[Tile["IronAxe"] = 24] = "IronAxe";
    Tile[Tile["DiamondAxe"] = 25] = "DiamondAxe";
    Tile[Tile["NetheriteAxe"] = 26] = "NetheriteAxe";
    Tile[Tile["WoodShovel"] = 27] = "WoodShovel";
    Tile[Tile["StoneShovel"] = 28] = "StoneShovel";
    Tile[Tile["IronShovel"] = 29] = "IronShovel";
    Tile[Tile["DiamondShovel"] = 30] = "DiamondShovel";
    Tile[Tile["NetheriteShovel"] = 31] = "NetheriteShovel";
    Tile[Tile["WoodSword"] = 32] = "WoodSword";
    Tile[Tile["StoneSword"] = 33] = "StoneSword";
    Tile[Tile["IronSword"] = 34] = "IronSword";
    Tile[Tile["DiamondSword"] = 35] = "DiamondSword";
    Tile[Tile["NetheriteSword"] = 36] = "NetheriteSword";
    Tile[Tile["CraftingTable"] = 37] = "CraftingTable";
    Tile[Tile["Porkchop"] = 38] = "Porkchop";
    // 31+: new block tiles
    Tile[Tile["Gravel"] = 39] = "Gravel";
    Tile[Tile["Glass"] = 40] = "Glass";
    Tile[Tile["DiamondOre"] = 41] = "DiamondOre";
    Tile[Tile["GoldOre"] = 42] = "GoldOre";
    Tile[Tile["GlowstoneBlock"] = 43] = "GlowstoneBlock";
    Tile[Tile["Obsidian"] = 44] = "Obsidian";
    Tile[Tile["Netherrack"] = 45] = "Netherrack";
    Tile[Tile["SoulSand"] = 46] = "SoulSand";
    Tile[Tile["Snow"] = 47] = "Snow";
    Tile[Tile["Ice"] = 48] = "Ice";
    Tile[Tile["Clay"] = 49] = "Clay";
    Tile[Tile["SandstoneTop"] = 50] = "SandstoneTop";
    Tile[Tile["SandstoneSide"] = 51] = "SandstoneSide";
    Tile[Tile["StoneBrick"] = 52] = "StoneBrick";
    Tile[Tile["Brick"] = 53] = "Brick";
    Tile[Tile["FurnaceFront"] = 54] = "FurnaceFront";
    Tile[Tile["FurnaceSide"] = 55] = "FurnaceSide";
    Tile[Tile["FurnaceTop"] = 56] = "FurnaceTop";
    Tile[Tile["DarkOakLogTop"] = 57] = "DarkOakLogTop";
    Tile[Tile["DarkOakLogSide"] = 58] = "DarkOakLogSide";
    Tile[Tile["DarkLeaves"] = 59] = "DarkLeaves";
    Tile[Tile["Lava"] = 60] = "Lava";
    Tile[Tile["TallGrass"] = 61] = "TallGrass";
    Tile[Tile["DeadBush"] = 62] = "DeadBush";
    Tile[Tile["LapisOre"] = 63] = "LapisOre";
    Tile[Tile["RedstoneOre"] = 64] = "RedstoneOre";
    Tile[Tile["BookshelfSide"] = 65] = "BookshelfSide";
    Tile[Tile["BookshelfTop"] = 66] = "BookshelfTop";
    Tile[Tile["GoldBlock"] = 67] = "GoldBlock";
    Tile[Tile["DiamondBlock"] = 68] = "DiamondBlock";
    Tile[Tile["IronBlock"] = 69] = "IronBlock";
    Tile[Tile["Sponge"] = 70] = "Sponge";
    Tile[Tile["Prismarine"] = 71] = "Prismarine";
    Tile[Tile["MelonSide"] = 72] = "MelonSide";
    Tile[Tile["MelonTop"] = 73] = "MelonTop";
    Tile[Tile["PumpkinSide"] = 74] = "PumpkinSide";
    Tile[Tile["PumpkinTop"] = 75] = "PumpkinTop";
    Tile[Tile["CactusSide"] = 76] = "CactusSide";
    Tile[Tile["CactusTop"] = 77] = "CactusTop";
    Tile[Tile["EnchantingTable"] = 78] = "EnchantingTable";
    Tile[Tile["EndStone"] = 79] = "EndStone";
    Tile[Tile["EnderChestFront"] = 80] = "EnderChestFront";
    Tile[Tile["EnderChestSide"] = 81] = "EnderChestSide";
    // 82+: new item tiles
    Tile[Tile["Diamond"] = 82] = "Diamond";
    Tile[Tile["GoldIngot"] = 83] = "GoldIngot";
    Tile[Tile["NetheriteIngot"] = 84] = "NetheriteIngot";
    Tile[Tile["Bow"] = 85] = "Bow";
    Tile[Tile["Arrow"] = 86] = "Arrow";
    Tile[Tile["Flint"] = 87] = "Flint";
    Tile[Tile["Leather"] = 88] = "Leather";
    Tile[Tile["String"] = 89] = "String";
    Tile[Tile["Bone"] = 90] = "Bone";
    Tile[Tile["Gunpowder"] = 91] = "Gunpowder";
    Tile[Tile["Bread"] = 92] = "Bread";
    Tile[Tile["Steak"] = 93] = "Steak";
    Tile[Tile["BeefRaw"] = 94] = "BeefRaw";
    Tile[Tile["ChickenRaw"] = 95] = "ChickenRaw";
    Tile[Tile["CookedChicken"] = 96] = "CookedChicken";
    Tile[Tile["Shield"] = 97] = "Shield";
    Tile[Tile["Bucket"] = 98] = "Bucket";
    Tile[Tile["FlintSteel"] = 99] = "FlintSteel";
    Tile[Tile["GoldenApple"] = 100] = "GoldenApple";
    Tile[Tile["EnderPearl"] = 101] = "EnderPearl";
    Tile[Tile["BlazeRod"] = 102] = "BlazeRod";
    Tile[Tile["NetherStar"] = 103] = "NetherStar";
    Tile[Tile["Compass"] = 104] = "Compass";
    Tile[Tile["Wool"] = 105] = "Wool";
    Tile[Tile["Feather"] = 106] = "Feather";
    Tile[Tile["RawMutton"] = 107] = "RawMutton";
    Tile[Tile["CookedMutton"] = 108] = "CookedMutton";
    Tile[Tile["CookedPorkchop"] = 109] = "CookedPorkchop";
    Tile[Tile["Cookie"] = 110] = "Cookie";
    Tile[Tile["MelonSlice"] = 111] = "MelonSlice";
    Tile[Tile["Carrot"] = 112] = "Carrot";
    Tile[Tile["Potato"] = 113] = "Potato";
    Tile[Tile["BakedPotato"] = 114] = "BakedPotato";
    Tile[Tile["Beetroot"] = 115] = "Beetroot";
    Tile[Tile["NetherWart"] = 116] = "NetherWart";
    Tile[Tile["GhastTear"] = 117] = "GhastTear";
    Tile[Tile["BlazePowder"] = 118] = "BlazePowder";
    Tile[Tile["Shears"] = 119] = "Shears";
    Tile[Tile["Beacon"] = 120] = "Beacon";
    Tile[Tile["Lectern"] = 121] = "Lectern";
    Tile[Tile["SmithingTable"] = 122] = "SmithingTable";
    Tile[Tile["BrewingStand"] = 123] = "BrewingStand";
    Tile[Tile["PistonFace"] = 124] = "PistonFace";
    Tile[Tile["PistonSide"] = 125] = "PistonSide";
    Tile[Tile["ObserverFace"] = 126] = "ObserverFace";
    Tile[Tile["DispenserFace"] = 127] = "DispenserFace";
    Tile[Tile["Hopper"] = 128] = "Hopper";
    Tile[Tile["RedstoneLampOff"] = 129] = "RedstoneLampOff";
    Tile[Tile["RedstoneLampOn"] = 130] = "RedstoneLampOn";
    Tile[Tile["Anvil"] = 131] = "Anvil";
    Tile[Tile["BarrelSide"] = 132] = "BarrelSide";
    Tile[Tile["BarrelTop"] = 133] = "BarrelTop";
    Tile[Tile["SmokerSide"] = 134] = "SmokerSide";
    Tile[Tile["BlastFurnaceSide"] = 135] = "BlastFurnaceSide";
    Tile[Tile["StonecutterTop"] = 136] = "StonecutterTop";
    Tile[Tile["Campfire"] = 137] = "Campfire";
    Tile[Tile["RedstoneDust"] = 138] = "RedstoneDust";
    Tile[Tile["RedstoneTorch"] = 139] = "RedstoneTorch";
    Tile[Tile["TripwireHook"] = 140] = "TripwireHook";
    Tile[Tile["Torch"] = 155] = "Torch";
    Tile[Tile["Book"] = 141] = "Book";
    Tile[Tile["Apple"] = 142] = "Apple";
    Tile[Tile["Wheat"] = 143] = "Wheat";
    Tile[Tile["Egg"] = 144] = "Egg";
    Tile[Tile["Sugar"] = 145] = "Sugar";
    Tile[Tile["Quartz"] = 146] = "Quartz";
    Tile[Tile["EyeOfEnder"] = 147] = "EyeOfEnder";
    Tile[Tile["NautilusShell"] = 148] = "NautilusShell";
    Tile[Tile["HeartOfSea"] = 149] = "HeartOfSea";
    Tile[Tile["EndCrystal"] = 150] = "EndCrystal";
    Tile[Tile["Banner"] = 151] = "Banner";
    Tile[Tile["Painting"] = 152] = "Painting";
    Tile[Tile["ItemFrame"] = 153] = "ItemFrame";
    Tile[Tile["Boat"] = 154] = "Boat";
    // --- Biome expansion tiles ---
    Tile[Tile["CherryLogSide"] = 156] = "CherryLogSide";
    Tile[Tile["CherryLogTop"] = 157] = "CherryLogTop";
    Tile[Tile["CherryLeaves"] = 158] = "CherryLeaves";
    Tile[Tile["MangroveLogSide"] = 159] = "MangroveLogSide";
    Tile[Tile["MangroveLogTop"] = 160] = "MangroveLogTop";
    Tile[Tile["MangroveLeaves"] = 161] = "MangroveLeaves";
    Tile[Tile["AcaciaLogSide"] = 162] = "AcaciaLogSide";
    Tile[Tile["AcaciaLogTop"] = 163] = "AcaciaLogTop";
    Tile[Tile["AcaciaLeaves"] = 164] = "AcaciaLeaves";
    Tile[Tile["SpruceLogSide"] = 165] = "SpruceLogSide";
    Tile[Tile["SpruceLogTop"] = 166] = "SpruceLogTop";
    Tile[Tile["SpruceLeaves"] = 167] = "SpruceLeaves";
    Tile[Tile["BirchLogSide"] = 168] = "BirchLogSide";
    Tile[Tile["BirchLogTop"] = 169] = "BirchLogTop";
    Tile[Tile["BirchLeaves"] = 170] = "BirchLeaves";
    Tile[Tile["BambooBlockSide"] = 171] = "BambooBlockSide";
    Tile[Tile["BambooBlockTop"] = 172] = "BambooBlockTop";
    Tile[Tile["CocoaBlock"] = 173] = "CocoaBlock";
    Tile[Tile["LilyPad"] = 174] = "LilyPad";
    Tile[Tile["MyceliumSide"] = 175] = "MyceliumSide";
    Tile[Tile["MyceliumTop"] = 176] = "MyceliumTop";
    Tile[Tile["PodzolSide"] = 177] = "PodzolSide";
    Tile[Tile["PodzolTop"] = 178] = "PodzolTop";
    Tile[Tile["RedSand"] = 179] = "RedSand";
    Tile[Tile["Terracotta"] = 180] = "Terracotta";
    Tile[Tile["Blackstone"] = 181] = "Blackstone";
    Tile[Tile["Basalt"] = 182] = "Basalt";
    Tile[Tile["WarpedStemSide"] = 183] = "WarpedStemSide";
    Tile[Tile["WarpedStemTop"] = 184] = "WarpedStemTop";
    Tile[Tile["CrimsonStemSide"] = 185] = "CrimsonStemSide";
    Tile[Tile["CrimsonStemTop"] = 186] = "CrimsonStemTop";
    Tile[Tile["ChorusPlant"] = 187] = "ChorusPlant";
    Tile[Tile["PackedIce"] = 188] = "PackedIce";
    Tile[Tile["BlueIce"] = 189] = "BlueIce";
    Tile[Tile["Mud"] = 190] = "Mud";
    Tile[Tile["Sculk"] = 191] = "Sculk";
    Tile[Tile["MossBlock"] = 192] = "MossBlock";
    Tile[Tile["DripstoneBlock"] = 193] = "DripstoneBlock";
    Tile[Tile["AzaleaLeaves"] = 194] = "AzaleaLeaves";
    Tile[Tile["FloweringAzaleaLeaves"] = 195] = "FloweringAzaleaLeaves";
    Tile[Tile["Door"] = 196] = "Door";
    Tile[Tile["WaterBucket"] = 197] = "WaterBucket";
    Tile[Tile["DoorOpen"] = 198] = "DoorOpen";
})(Tile || (Tile = {}));
function uniform(id, solid, opaque, tile) {
    return { id, solid, opaque, tiles: [tile, tile, tile, tile, tile, tile] };
}
const DEFS = {
    [BlockId.Air]: { id: BlockId.Air, solid: false, opaque: false, tiles: [0, 0, 0, 0, 0, 0] },
    [BlockId.Grass]: {
        id: BlockId.Grass, solid: true, opaque: true,
        tiles: [Tile.GrassSide, Tile.GrassSide, Tile.Dirt, Tile.GrassTop, Tile.GrassSide, Tile.GrassSide],
    },
    [BlockId.Dirt]: uniform(BlockId.Dirt, true, true, Tile.Dirt),
    [BlockId.Stone]: uniform(BlockId.Stone, true, true, Tile.Stone),
    [BlockId.Sand]: uniform(BlockId.Sand, true, true, Tile.Sand),
    [BlockId.Water]: uniform(BlockId.Water, false, false, Tile.Water),
    [BlockId.Log]: {
        id: BlockId.Log, solid: true, opaque: true,
        tiles: [Tile.LogSide, Tile.LogSide, Tile.LogTop, Tile.LogTop, Tile.LogSide, Tile.LogSide],
    },
    [BlockId.Leaves]: uniform(BlockId.Leaves, true, false, Tile.Leaves),
    [BlockId.Bedrock]: uniform(BlockId.Bedrock, true, true, Tile.Bedrock),
    [BlockId.CoalOre]: uniform(BlockId.CoalOre, true, true, Tile.CoalOre),
    [BlockId.IronOre]: uniform(BlockId.IronOre, true, true, Tile.IronOre),
    [BlockId.Cobblestone]: uniform(BlockId.Cobblestone, true, true, Tile.Cobblestone),
    [BlockId.Plank]: uniform(BlockId.Plank, true, true, Tile.Plank),
    [BlockId.CraftingTable]: {
        id: BlockId.CraftingTable, solid: true, opaque: true,
        tiles: [Tile.CraftingTable, Tile.CraftingTable, Tile.Plank, Tile.CraftingTable, Tile.CraftingTable, Tile.CraftingTable],
    },
    // --- New blocks ---
    [BlockId.Gravel]: uniform(BlockId.Gravel, true, true, Tile.Gravel),
    [BlockId.Glass]: uniform(BlockId.Glass, true, false, Tile.Glass),
    [BlockId.DiamondOre]: uniform(BlockId.DiamondOre, true, true, Tile.DiamondOre),
    [BlockId.GoldOre]: uniform(BlockId.GoldOre, true, true, Tile.GoldOre),
    [BlockId.GlowstoneBlock]: uniform(BlockId.GlowstoneBlock, true, false, Tile.GlowstoneBlock),
    [BlockId.Obsidian]: uniform(BlockId.Obsidian, true, true, Tile.Obsidian),
    [BlockId.Netherrack]: uniform(BlockId.Netherrack, true, true, Tile.Netherrack),
    [BlockId.SoulSand]: uniform(BlockId.SoulSand, true, true, Tile.SoulSand),
    [BlockId.Snow]: uniform(BlockId.Snow, true, true, Tile.Snow),
    [BlockId.Ice]: uniform(BlockId.Ice, true, false, Tile.Ice),
    [BlockId.Clay]: uniform(BlockId.Clay, true, true, Tile.Clay),
    [BlockId.Sandstone]: {
        id: BlockId.Sandstone, solid: true, opaque: true,
        tiles: [Tile.SandstoneSide, Tile.SandstoneSide, Tile.SandstoneTop, Tile.SandstoneTop, Tile.SandstoneSide, Tile.SandstoneSide],
    },
    [BlockId.StoneBrick]: uniform(BlockId.StoneBrick, true, true, Tile.StoneBrick),
    [BlockId.Brick]: uniform(BlockId.Brick, true, true, Tile.Brick),
    [BlockId.Furnace]: {
        id: BlockId.Furnace, solid: true, opaque: true,
        tiles: [Tile.FurnaceSide, Tile.FurnaceSide, Tile.FurnaceTop, Tile.FurnaceTop, Tile.FurnaceFront, Tile.FurnaceSide],
    },
    [BlockId.DarkOakLog]: {
        id: BlockId.DarkOakLog, solid: true, opaque: true,
        tiles: [Tile.DarkOakLogSide, Tile.DarkOakLogSide, Tile.DarkOakLogTop, Tile.DarkOakLogTop, Tile.DarkOakLogSide, Tile.DarkOakLogSide],
    },
    [BlockId.DarkLeaves]: uniform(BlockId.DarkLeaves, true, false, Tile.DarkLeaves),
    [BlockId.Lava]: uniform(BlockId.Lava, false, false, Tile.Lava),
    [BlockId.TallGrass]: { id: BlockId.TallGrass, solid: false, opaque: false, tiles: [0, 0, 0, 0, 0, 0] },
    [BlockId.DeadBush]: { id: BlockId.DeadBush, solid: false, opaque: false, tiles: [0, 0, 0, 0, 0, 0] },
    [BlockId.LapisOre]: uniform(BlockId.LapisOre, true, true, Tile.LapisOre),
    [BlockId.RedstoneOre]: uniform(BlockId.RedstoneOre, true, true, Tile.RedstoneOre),
    [BlockId.Bookshelf]: {
        id: BlockId.Bookshelf, solid: true, opaque: true,
        tiles: [Tile.BookshelfSide, Tile.BookshelfSide, Tile.Plank, Tile.BookshelfTop, Tile.BookshelfSide, Tile.BookshelfSide],
    },
    [BlockId.GoldBlock]: uniform(BlockId.GoldBlock, true, true, Tile.GoldBlock),
    [BlockId.DiamondBlock]: uniform(BlockId.DiamondBlock, true, true, Tile.DiamondBlock),
    [BlockId.IronBlock]: uniform(BlockId.IronBlock, true, true, Tile.IronBlock),
    [BlockId.Sponge]: uniform(BlockId.Sponge, true, true, Tile.Sponge),
    [BlockId.Prismarine]: uniform(BlockId.Prismarine, true, true, Tile.Prismarine),
    [BlockId.Melon]: {
        id: BlockId.Melon, solid: true, opaque: true,
        tiles: [Tile.MelonSide, Tile.MelonSide, Tile.MelonTop, Tile.MelonTop, Tile.MelonSide, Tile.MelonSide],
    },
    [BlockId.Pumpkin]: {
        id: BlockId.Pumpkin, solid: true, opaque: true,
        tiles: [Tile.PumpkinSide, Tile.PumpkinSide, Tile.PumpkinTop, Tile.PumpkinTop, Tile.PumpkinSide, Tile.PumpkinSide],
    },
    [BlockId.Cactus]: {
        id: BlockId.Cactus, solid: true, opaque: true,
        tiles: [Tile.CactusSide, Tile.CactusSide, Tile.CactusTop, Tile.CactusTop, Tile.CactusSide, Tile.CactusSide],
    },
    [BlockId.CraftingBrewingStand]: uniform(BlockId.CraftingBrewingStand, true, true, Tile.StoneBrick),
    [BlockId.EnchantingTable]: uniform(BlockId.EnchantingTable, true, true, Tile.EnchantingTable),
    [BlockId.EndStone]: uniform(BlockId.EndStone, true, true, Tile.EndStone),
    [BlockId.EnderChest]: {
        id: BlockId.EnderChest, solid: true, opaque: true,
        tiles: [Tile.EnderChestSide, Tile.EnderChestSide, Tile.Obsidian, Tile.Obsidian, Tile.EnderChestFront, Tile.EnderChestSide],
    },
    [BlockId.Beacon]: uniform(BlockId.Beacon, true, true, Tile.Beacon),
    [BlockId.Lectern]: {
        id: BlockId.Lectern, solid: true, opaque: true,
        tiles: [Tile.Plank, Tile.Plank, Tile.Plank, Tile.Lectern, Tile.Plank, Tile.Plank],
    },
    [BlockId.SmithingTable]: {
        id: BlockId.SmithingTable, solid: true, opaque: true,
        tiles: [Tile.Plank, Tile.Plank, Tile.Plank, Tile.SmithingTable, Tile.Plank, Tile.Plank],
    },
    [BlockId.BrewingStand]: uniform(BlockId.BrewingStand, true, true, Tile.BrewingStand),
    [BlockId.Piston]: {
        id: BlockId.Piston, solid: true, opaque: true,
        tiles: [Tile.PistonSide, Tile.PistonSide, Tile.PistonSide, Tile.PistonFace, Tile.PistonSide, Tile.PistonSide],
    },
    [BlockId.StickyPiston]: {
        id: BlockId.StickyPiston, solid: true, opaque: true,
        tiles: [Tile.PistonSide, Tile.PistonSide, Tile.PistonSide, Tile.PistonFace, Tile.PistonSide, Tile.PistonSide],
    },
    [BlockId.Observer]: {
        id: BlockId.Observer, solid: true, opaque: true,
        tiles: [Tile.Stone, Tile.Stone, Tile.Stone, Tile.Stone, Tile.ObserverFace, Tile.ObserverFace],
    },
    [BlockId.Dispenser]: {
        id: BlockId.Dispenser, solid: true, opaque: true,
        tiles: [Tile.Cobblestone, Tile.Cobblestone, Tile.Cobblestone, Tile.Cobblestone, Tile.DispenserFace, Tile.Cobblestone],
    },
    [BlockId.Hopper]: uniform(BlockId.Hopper, true, true, Tile.Hopper),
    [BlockId.RedstoneLamp]: uniform(BlockId.RedstoneLamp, true, true, Tile.RedstoneLampOff),
    [BlockId.Anvil]: uniform(BlockId.Anvil, true, true, Tile.Anvil),
    [BlockId.Barrel]: {
        id: BlockId.Barrel, solid: true, opaque: true,
        tiles: [Tile.BarrelSide, Tile.BarrelSide, Tile.BarrelSide, Tile.BarrelTop, Tile.BarrelSide, Tile.BarrelSide],
    },
    [BlockId.Smoker]: uniform(BlockId.Smoker, true, true, Tile.SmokerSide),
    [BlockId.BlastFurnace]: uniform(BlockId.BlastFurnace, true, true, Tile.BlastFurnaceSide),
    [BlockId.Stonecutter]: {
        id: BlockId.Stonecutter, solid: true, opaque: true,
        tiles: [Tile.Stone, Tile.Stone, Tile.Stone, Tile.StonecutterTop, Tile.Stone, Tile.Stone],
    },
    [BlockId.Campfire]: uniform(BlockId.Campfire, true, true, Tile.Campfire),
    [BlockId.IronGolemBlock]: uniform(BlockId.IronGolemBlock, true, true, Tile.IronBlock),
    // --- Biome expansion blocks ---
    [BlockId.CherryLog]: {
        id: BlockId.CherryLog, solid: true, opaque: true,
        tiles: [Tile.CherryLogSide, Tile.CherryLogSide, Tile.CherryLogTop, Tile.CherryLogTop, Tile.CherryLogSide, Tile.CherryLogSide],
    },
    [BlockId.CherryLeaves]: uniform(BlockId.CherryLeaves, true, false, Tile.CherryLeaves),
    [BlockId.MangroveLog]: {
        id: BlockId.MangroveLog, solid: true, opaque: true,
        tiles: [Tile.MangroveLogSide, Tile.MangroveLogSide, Tile.MangroveLogTop, Tile.MangroveLogTop, Tile.MangroveLogSide, Tile.MangroveLogSide],
    },
    [BlockId.MangroveLeaves]: uniform(BlockId.MangroveLeaves, true, false, Tile.MangroveLeaves),
    [BlockId.AcaciaLog]: {
        id: BlockId.AcaciaLog, solid: true, opaque: true,
        tiles: [Tile.AcaciaLogSide, Tile.AcaciaLogSide, Tile.AcaciaLogTop, Tile.AcaciaLogTop, Tile.AcaciaLogSide, Tile.AcaciaLogSide],
    },
    [BlockId.AcaciaLeaves]: uniform(BlockId.AcaciaLeaves, true, false, Tile.AcaciaLeaves),
    [BlockId.SpruceLog]: {
        id: BlockId.SpruceLog, solid: true, opaque: true,
        tiles: [Tile.SpruceLogSide, Tile.SpruceLogSide, Tile.SpruceLogTop, Tile.SpruceLogTop, Tile.SpruceLogSide, Tile.SpruceLogSide],
    },
    [BlockId.SpruceLeaves]: uniform(BlockId.SpruceLeaves, true, false, Tile.SpruceLeaves),
    [BlockId.BirchLog]: {
        id: BlockId.BirchLog, solid: true, opaque: true,
        tiles: [Tile.BirchLogSide, Tile.BirchLogSide, Tile.BirchLogTop, Tile.BirchLogTop, Tile.BirchLogSide, Tile.BirchLogSide],
    },
    [BlockId.BirchLeaves]: uniform(BlockId.BirchLeaves, true, false, Tile.BirchLeaves),
    [BlockId.BambooBlock]: {
        id: BlockId.BambooBlock, solid: true, opaque: true,
        tiles: [Tile.BambooBlockSide, Tile.BambooBlockSide, Tile.BambooBlockTop, Tile.BambooBlockTop, Tile.BambooBlockSide, Tile.BambooBlockSide],
    },
    [BlockId.CocoaBlock]: uniform(BlockId.CocoaBlock, true, true, Tile.CocoaBlock),
    [BlockId.LilyPad]: uniform(BlockId.LilyPad, false, false, Tile.LilyPad),
    [BlockId.Mycelium]: {
        id: BlockId.Mycelium, solid: true, opaque: true,
        tiles: [Tile.MyceliumSide, Tile.MyceliumSide, Tile.Dirt, Tile.MyceliumTop, Tile.MyceliumSide, Tile.MyceliumSide],
    },
    [BlockId.Podzol]: {
        id: BlockId.Podzol, solid: true, opaque: true,
        tiles: [Tile.PodzolSide, Tile.PodzolSide, Tile.Dirt, Tile.PodzolTop, Tile.PodzolSide, Tile.PodzolSide],
    },
    [BlockId.RedSand]: uniform(BlockId.RedSand, true, true, Tile.RedSand),
    [BlockId.Terracotta]: uniform(BlockId.Terracotta, true, true, Tile.Terracotta),
    [BlockId.Blackstone]: uniform(BlockId.Blackstone, true, true, Tile.Blackstone),
    [BlockId.Basalt]: uniform(BlockId.Basalt, true, true, Tile.Basalt),
    [BlockId.WarpedStem]: {
        id: BlockId.WarpedStem, solid: true, opaque: true,
        tiles: [Tile.WarpedStemSide, Tile.WarpedStemSide, Tile.WarpedStemTop, Tile.WarpedStemTop, Tile.WarpedStemSide, Tile.WarpedStemSide],
    },
    [BlockId.CrimsonStem]: {
        id: BlockId.CrimsonStem, solid: true, opaque: true,
        tiles: [Tile.CrimsonStemSide, Tile.CrimsonStemSide, Tile.CrimsonStemTop, Tile.CrimsonStemTop, Tile.CrimsonStemSide, Tile.CrimsonStemSide],
    },
    [BlockId.ChorusPlant]: uniform(BlockId.ChorusPlant, true, true, Tile.ChorusPlant),
    [BlockId.PackedIce]: uniform(BlockId.PackedIce, true, true, Tile.PackedIce),
    [BlockId.BlueIce]: uniform(BlockId.BlueIce, true, false, Tile.BlueIce),
    [BlockId.Mud]: uniform(BlockId.Mud, true, true, Tile.Mud),
    [BlockId.Sculk]: uniform(BlockId.Sculk, true, true, Tile.Sculk),
    [BlockId.MossBlock]: uniform(BlockId.MossBlock, true, true, Tile.MossBlock),
    [BlockId.DripstoneBlock]: uniform(BlockId.DripstoneBlock, true, true, Tile.DripstoneBlock),
    [BlockId.AzaleaLeaves]: uniform(BlockId.AzaleaLeaves, true, false, Tile.AzaleaLeaves),
    [BlockId.FloweringAzaleaLeaves]: uniform(BlockId.FloweringAzaleaLeaves, true, false, Tile.FloweringAzaleaLeaves),
    [BlockId.Door]: uniform(BlockId.Door, true, false, Tile.Door),
    [BlockId.DoorOpen]: uniform(BlockId.DoorOpen, false, false, Tile.DoorOpen),
};
export class BlockRegistry {
    get(id) {
        return DEFS[id];
    }
    isSolid(id) {
        return DEFS[id].solid;
    }
    isOpaque(id) {
        return DEFS[id].opaque;
    }
    faceTile(id, faceIndex) {
        return DEFS[id].tiles[faceIndex];
    }
}
export const registry = new BlockRegistry();
