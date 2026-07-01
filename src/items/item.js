import { BlockId, Tile } from '../world/block.js';
export var ToolType;
(function (ToolType) {
    ToolType["None"] = "none";
    ToolType["Pickaxe"] = "pickaxe";
    ToolType["Axe"] = "axe";
    ToolType["Shovel"] = "shovel";
    ToolType["Sword"] = "sword";
})(ToolType || (ToolType = {}));
export var ItemId;
(function (ItemId) {
    // Block-items share their BlockId value.
    ItemId[ItemId["Grass"] = 1] = "Grass";
    ItemId[ItemId["Dirt"] = 2] = "Dirt";
    ItemId[ItemId["Stone"] = 3] = "Stone";
    ItemId[ItemId["Sand"] = 4] = "Sand";
    ItemId[ItemId["Log"] = 6] = "Log";
    ItemId[ItemId["Leaves"] = 7] = "Leaves";
    ItemId[ItemId["Cobblestone"] = 11] = "Cobblestone";
    ItemId[ItemId["Plank"] = 12] = "Plank";
    ItemId[ItemId["CraftingTable"] = 13] = "CraftingTable";
    ItemId[ItemId["Gravel"] = 14] = "Gravel";
    ItemId[ItemId["Glass"] = 15] = "Glass";
    ItemId[ItemId["DiamondOre"] = 16] = "DiamondOre";
    ItemId[ItemId["GoldOre"] = 17] = "GoldOre";
    ItemId[ItemId["GlowstoneBlock"] = 18] = "GlowstoneBlock";
    ItemId[ItemId["Obsidian"] = 19] = "Obsidian";
    ItemId[ItemId["Netherrack"] = 20] = "Netherrack";
    ItemId[ItemId["SoulSand"] = 21] = "SoulSand";
    ItemId[ItemId["Snow"] = 22] = "Snow";
    ItemId[ItemId["Ice"] = 23] = "Ice";
    ItemId[ItemId["Clay"] = 24] = "Clay";
    ItemId[ItemId["Sandstone"] = 25] = "Sandstone";
    ItemId[ItemId["StoneBrick"] = 26] = "StoneBrick";
    ItemId[ItemId["Brick"] = 27] = "Brick";
    ItemId[ItemId["Furnace"] = 28] = "Furnace";
    ItemId[ItemId["DarkOakLog"] = 29] = "DarkOakLog";
    ItemId[ItemId["DarkLeaves"] = 30] = "DarkLeaves";
    ItemId[ItemId["LapisOre"] = 34] = "LapisOre";
    ItemId[ItemId["RedstoneOre"] = 35] = "RedstoneOre";
    ItemId[ItemId["Bookshelf"] = 36] = "Bookshelf";
    ItemId[ItemId["GoldBlock"] = 37] = "GoldBlock";
    ItemId[ItemId["DiamondBlock"] = 38] = "DiamondBlock";
    ItemId[ItemId["IronBlock"] = 39] = "IronBlock";
    ItemId[ItemId["Sponge"] = 40] = "Sponge";
    ItemId[ItemId["Prismarine"] = 41] = "Prismarine";
    ItemId[ItemId["Melon"] = 42] = "Melon";
    ItemId[ItemId["Pumpkin"] = 43] = "Pumpkin";
    ItemId[ItemId["Cactus"] = 44] = "Cactus";
    ItemId[ItemId["EnchantingTable"] = 46] = "EnchantingTable";
    ItemId[ItemId["EndStone"] = 47] = "EndStone";
    ItemId[ItemId["EnderChest"] = 48] = "EnderChest";
    // Biome expansion block-items.
    ItemId[ItemId["CherryLog"] = 66] = "CherryLog";
    ItemId[ItemId["CherryLeaves"] = 67] = "CherryLeaves";
    ItemId[ItemId["MangroveLog"] = 68] = "MangroveLog";
    ItemId[ItemId["MangroveLeaves"] = 69] = "MangroveLeaves";
    ItemId[ItemId["AcaciaLog"] = 70] = "AcaciaLog";
    ItemId[ItemId["AcaciaLeaves"] = 71] = "AcaciaLeaves";
    ItemId[ItemId["SpruceLog"] = 72] = "SpruceLog";
    ItemId[ItemId["SpruceLeaves"] = 73] = "SpruceLeaves";
    ItemId[ItemId["BirchLog"] = 74] = "BirchLog";
    ItemId[ItemId["BirchLeaves"] = 75] = "BirchLeaves";
    ItemId[ItemId["BambooBlock"] = 76] = "BambooBlock";
    ItemId[ItemId["CocoaBlock"] = 77] = "CocoaBlock";
    ItemId[ItemId["LilyPad"] = 78] = "LilyPad";
    ItemId[ItemId["Mycelium"] = 79] = "Mycelium";
    ItemId[ItemId["Podzol"] = 80] = "Podzol";
    ItemId[ItemId["RedSand"] = 81] = "RedSand";
    ItemId[ItemId["Terracotta"] = 82] = "Terracotta";
    ItemId[ItemId["Blackstone"] = 83] = "Blackstone";
    ItemId[ItemId["Basalt"] = 84] = "Basalt";
    ItemId[ItemId["WarpedStem"] = 85] = "WarpedStem";
    ItemId[ItemId["CrimsonStem"] = 86] = "CrimsonStem";
    ItemId[ItemId["ChorusPlant"] = 87] = "ChorusPlant";
    ItemId[ItemId["PackedIce"] = 88] = "PackedIce";
    ItemId[ItemId["BlueIce"] = 89] = "BlueIce";
    ItemId[ItemId["Mud"] = 90] = "Mud";
    ItemId[ItemId["Sculk"] = 91] = "Sculk";
    ItemId[ItemId["MossBlock"] = 92] = "MossBlock";
    ItemId[ItemId["DripstoneBlock"] = 93] = "DripstoneBlock";
    ItemId[ItemId["AzaleaLeaves"] = 94] = "AzaleaLeaves";
    ItemId[ItemId["FloweringAzaleaLeaves"] = 95] = "FloweringAzaleaLeaves";
    ItemId[ItemId["Door"] = 96] = "Door";
    ItemId[ItemId["DoorOpen"] = 97] = "DoorOpen";
    // Materials.
    ItemId[ItemId["Coal"] = 100] = "Coal";
    ItemId[ItemId["IronIngot"] = 101] = "IronIngot";
    ItemId[ItemId["Stick"] = 102] = "Stick";
    ItemId[ItemId["Diamond"] = 103] = "Diamond";
    ItemId[ItemId["GoldIngot"] = 104] = "GoldIngot";
    ItemId[ItemId["NetheriteIngot"] = 105] = "NetheriteIngot";
    ItemId[ItemId["Flint"] = 106] = "Flint";
    ItemId[ItemId["Leather"] = 107] = "Leather";
    ItemId[ItemId["String"] = 108] = "String";
    ItemId[ItemId["Bone"] = 109] = "Bone";
    ItemId[ItemId["Gunpowder"] = 110] = "Gunpowder";
    ItemId[ItemId["EnderPearl"] = 111] = "EnderPearl";
    ItemId[ItemId["BlazeRod"] = 112] = "BlazeRod";
    ItemId[ItemId["BlazePowder"] = 113] = "BlazePowder";
    ItemId[ItemId["GhastTear"] = 114] = "GhastTear";
    ItemId[ItemId["NetherWart"] = 115] = "NetherWart";
    ItemId[ItemId["NetherStar"] = 116] = "NetherStar";
    ItemId[ItemId["Feather"] = 117] = "Feather";
    ItemId[ItemId["Wool"] = 118] = "Wool";
    ItemId[ItemId["SlimeBall"] = 119] = "SlimeBall";
    // Wood tools.
    ItemId[ItemId["WoodPickaxe"] = 200] = "WoodPickaxe";
    ItemId[ItemId["StonePickaxe"] = 201] = "StonePickaxe";
    ItemId[ItemId["IronPickaxe"] = 202] = "IronPickaxe";
    ItemId[ItemId["DiamondPickaxe"] = 203] = "DiamondPickaxe";
    ItemId[ItemId["NetheritePickaxe"] = 204] = "NetheritePickaxe";
    ItemId[ItemId["WoodAxe"] = 210] = "WoodAxe";
    ItemId[ItemId["StoneAxe"] = 211] = "StoneAxe";
    ItemId[ItemId["IronAxe"] = 212] = "IronAxe";
    ItemId[ItemId["DiamondAxe"] = 213] = "DiamondAxe";
    ItemId[ItemId["NetheriteAxe"] = 214] = "NetheriteAxe";
    ItemId[ItemId["WoodShovel"] = 220] = "WoodShovel";
    ItemId[ItemId["StoneShovel"] = 221] = "StoneShovel";
    ItemId[ItemId["IronShovel"] = 222] = "IronShovel";
    ItemId[ItemId["DiamondShovel"] = 223] = "DiamondShovel";
    ItemId[ItemId["NetheriteShovel"] = 224] = "NetheriteShovel";
    ItemId[ItemId["WoodSword"] = 230] = "WoodSword";
    ItemId[ItemId["StoneSword"] = 231] = "StoneSword";
    ItemId[ItemId["IronSword"] = 232] = "IronSword";
    ItemId[ItemId["DiamondSword"] = 233] = "DiamondSword";
    ItemId[ItemId["NetheriteSword"] = 234] = "NetheriteSword";
    // Weapons & utility.
    ItemId[ItemId["Bow"] = 250] = "Bow";
    ItemId[ItemId["Arrow"] = 251] = "Arrow";
    ItemId[ItemId["Shield"] = 252] = "Shield";
    ItemId[ItemId["Bucket"] = 253] = "Bucket";
    ItemId[ItemId["FlintSteel"] = 254] = "FlintSteel";
    ItemId[ItemId["Shears"] = 255] = "Shears";
    // New block-items.
    ItemId[ItemId["Beacon"] = 120] = "Beacon";
    ItemId[ItemId["Lectern"] = 121] = "Lectern";
    ItemId[ItemId["SmithingTable"] = 122] = "SmithingTable";
    ItemId[ItemId["BrewingStand"] = 123] = "BrewingStand";
    ItemId[ItemId["Piston"] = 124] = "Piston";
    ItemId[ItemId["StickyPiston"] = 125] = "StickyPiston";
    ItemId[ItemId["Observer"] = 126] = "Observer";
    ItemId[ItemId["Dispenser"] = 127] = "Dispenser";
    ItemId[ItemId["Hopper"] = 128] = "Hopper";
    ItemId[ItemId["RedstoneLamp"] = 129] = "RedstoneLamp";
    ItemId[ItemId["Anvil"] = 130] = "Anvil";
    ItemId[ItemId["Barrel"] = 131] = "Barrel";
    ItemId[ItemId["Smoker"] = 132] = "Smoker";
    ItemId[ItemId["BlastFurnace"] = 133] = "BlastFurnace";
    ItemId[ItemId["Stonecutter"] = 134] = "Stonecutter";
    ItemId[ItemId["Campfire"] = 135] = "Campfire";
    // New materials.
    ItemId[ItemId["Redstone"] = 136] = "Redstone";
    ItemId[ItemId["RedstoneTorch"] = 137] = "RedstoneTorch";
    ItemId[ItemId["TripwireHook"] = 138] = "TripwireHook";
    ItemId[ItemId["Book"] = 139] = "Book";
    ItemId[ItemId["Wheat"] = 140] = "Wheat";
    ItemId[ItemId["Egg"] = 141] = "Egg";
    ItemId[ItemId["Sugar"] = 142] = "Sugar";
    ItemId[ItemId["Quartz"] = 143] = "Quartz";
    ItemId[ItemId["EyeOfEnder"] = 144] = "EyeOfEnder";
    ItemId[ItemId["NautilusShell"] = 145] = "NautilusShell";
    ItemId[ItemId["HeartOfSea"] = 146] = "HeartOfSea";
    // Food.
    ItemId[ItemId["Porkchop"] = 300] = "Porkchop";
    ItemId[ItemId["CookedPorkchop"] = 301] = "CookedPorkchop";
    ItemId[ItemId["BeefRaw"] = 302] = "BeefRaw";
    ItemId[ItemId["Steak"] = 303] = "Steak";
    ItemId[ItemId["ChickenRaw"] = 304] = "ChickenRaw";
    ItemId[ItemId["CookedChicken"] = 305] = "CookedChicken";
    ItemId[ItemId["RawMutton"] = 306] = "RawMutton";
    ItemId[ItemId["CookedMutton"] = 307] = "CookedMutton";
    ItemId[ItemId["Bread"] = 308] = "Bread";
    ItemId[ItemId["Cookie"] = 309] = "Cookie";
    ItemId[ItemId["MelonSlice"] = 310] = "MelonSlice";
    ItemId[ItemId["Carrot"] = 311] = "Carrot";
    ItemId[ItemId["Potato"] = 312] = "Potato";
    ItemId[ItemId["BakedPotato"] = 313] = "BakedPotato";
    ItemId[ItemId["Beetroot"] = 314] = "Beetroot";
    ItemId[ItemId["GoldenApple"] = 315] = "GoldenApple";
    ItemId[ItemId["Apple"] = 316] = "Apple";
    // Spawn eggs & special.
    ItemId[ItemId["TotemOfUndying"] = 400] = "TotemOfUndying";
    ItemId[ItemId["Elytra"] = 401] = "Elytra";
    ItemId[ItemId["Compass"] = 402] = "Compass";
    ItemId[ItemId["EndCrystal"] = 403] = "EndCrystal";
    ItemId[ItemId["Banner"] = 404] = "Banner";
    ItemId[ItemId["Painting"] = 405] = "Painting";
    ItemId[ItemId["ItemFrame"] = 406] = "ItemFrame";
    ItemId[ItemId["Boat"] = 407] = "Boat";
    ItemId[ItemId["Torch"] = 408] = "Torch";
    ItemId[ItemId["WaterBucket"] = 409] = "WaterBucket";
})(ItemId || (ItemId = {}));
function blockItem(id, name, tile, blockId) {
    return { id, name, maxStack: 64, tile, blockId };
}
function material(id, name, tile) {
    return { id, name, maxStack: 64, tile };
}
function tool(id, name, tile, type, tier) {
    return { id, name, maxStack: 1, tile, tool: { type, tier } };
}
function food(id, name, tile, hunger, saturation) {
    return { id, name, maxStack: 64, tile, food: { hunger, saturation } };
}
function weapon(id, name, tile, type, tier) {
    return { id, name, maxStack: 1, tile, tool: { type, tier } };
}
const DEFS = {
    // Block items
    [ItemId.Grass]: blockItem(ItemId.Grass, 'Grass Block', Tile.GrassSide, BlockId.Grass),
    [ItemId.Dirt]: blockItem(ItemId.Dirt, 'Dirt', Tile.Dirt, BlockId.Dirt),
    [ItemId.Stone]: blockItem(ItemId.Stone, 'Stone', Tile.Stone, BlockId.Stone),
    [ItemId.Sand]: blockItem(ItemId.Sand, 'Sand', Tile.Sand, BlockId.Sand),
    [ItemId.Log]: blockItem(ItemId.Log, 'Oak Log', Tile.LogSide, BlockId.Log),
    [ItemId.Leaves]: blockItem(ItemId.Leaves, 'Oak Leaves', Tile.Leaves, BlockId.Leaves),
    [ItemId.Cobblestone]: blockItem(ItemId.Cobblestone, 'Cobblestone', Tile.Cobblestone, BlockId.Cobblestone),
    [ItemId.Plank]: blockItem(ItemId.Plank, 'Oak Planks', Tile.Plank, BlockId.Plank),
    [ItemId.CraftingTable]: blockItem(ItemId.CraftingTable, 'Crafting Table', Tile.CraftingTable, BlockId.CraftingTable),
    [ItemId.Gravel]: blockItem(ItemId.Gravel, 'Gravel', Tile.Gravel, BlockId.Gravel),
    [ItemId.Glass]: blockItem(ItemId.Glass, 'Glass', Tile.Glass, BlockId.Glass),
    [ItemId.DiamondOre]: blockItem(ItemId.DiamondOre, 'Diamond Ore', Tile.DiamondOre, BlockId.DiamondOre),
    [ItemId.GoldOre]: blockItem(ItemId.GoldOre, 'Gold Ore', Tile.GoldOre, BlockId.GoldOre),
    [ItemId.GlowstoneBlock]: blockItem(ItemId.GlowstoneBlock, 'Glowstone', Tile.GlowstoneBlock, BlockId.GlowstoneBlock),
    [ItemId.Obsidian]: blockItem(ItemId.Obsidian, 'Obsidian', Tile.Obsidian, BlockId.Obsidian),
    [ItemId.Netherrack]: blockItem(ItemId.Netherrack, 'Netherrack', Tile.Netherrack, BlockId.Netherrack),
    [ItemId.SoulSand]: blockItem(ItemId.SoulSand, 'Soul Sand', Tile.SoulSand, BlockId.SoulSand),
    [ItemId.Snow]: blockItem(ItemId.Snow, 'Snow Block', Tile.Snow, BlockId.Snow),
    [ItemId.Ice]: blockItem(ItemId.Ice, 'Ice', Tile.Ice, BlockId.Ice),
    [ItemId.Clay]: blockItem(ItemId.Clay, 'Clay', Tile.Clay, BlockId.Clay),
    [ItemId.Sandstone]: blockItem(ItemId.Sandstone, 'Sandstone', Tile.SandstoneSide, BlockId.Sandstone),
    [ItemId.StoneBrick]: blockItem(ItemId.StoneBrick, 'Stone Bricks', Tile.StoneBrick, BlockId.StoneBrick),
    [ItemId.Brick]: blockItem(ItemId.Brick, 'Bricks', Tile.Brick, BlockId.Brick),
    [ItemId.Furnace]: blockItem(ItemId.Furnace, 'Furnace', Tile.FurnaceFront, BlockId.Furnace),
    [ItemId.DarkOakLog]: blockItem(ItemId.DarkOakLog, 'Dark Oak Log', Tile.DarkOakLogSide, BlockId.DarkOakLog),
    [ItemId.DarkLeaves]: blockItem(ItemId.DarkLeaves, 'Dark Oak Leaves', Tile.DarkLeaves, BlockId.DarkLeaves),
    [ItemId.LapisOre]: blockItem(ItemId.LapisOre, 'Lapis Lazuli Ore', Tile.LapisOre, BlockId.LapisOre),
    [ItemId.RedstoneOre]: blockItem(ItemId.RedstoneOre, 'Redstone Ore', Tile.RedstoneOre, BlockId.RedstoneOre),
    [ItemId.Bookshelf]: blockItem(ItemId.Bookshelf, 'Bookshelf', Tile.BookshelfSide, BlockId.Bookshelf),
    [ItemId.GoldBlock]: blockItem(ItemId.GoldBlock, 'Gold Block', Tile.GoldBlock, BlockId.GoldBlock),
    [ItemId.DiamondBlock]: blockItem(ItemId.DiamondBlock, 'Diamond Block', Tile.DiamondBlock, BlockId.DiamondBlock),
    [ItemId.IronBlock]: blockItem(ItemId.IronBlock, 'Iron Block', Tile.IronBlock, BlockId.IronBlock),
    [ItemId.Sponge]: blockItem(ItemId.Sponge, 'Sponge', Tile.Sponge, BlockId.Sponge),
    [ItemId.Prismarine]: blockItem(ItemId.Prismarine, 'Prismarine', Tile.Prismarine, BlockId.Prismarine),
    [ItemId.Melon]: blockItem(ItemId.Melon, 'Melon', Tile.MelonSide, BlockId.Melon),
    [ItemId.Pumpkin]: blockItem(ItemId.Pumpkin, 'Pumpkin', Tile.PumpkinSide, BlockId.Pumpkin),
    [ItemId.Cactus]: blockItem(ItemId.Cactus, 'Cactus', Tile.CactusSide, BlockId.Cactus),
    [ItemId.EnchantingTable]: blockItem(ItemId.EnchantingTable, 'Enchanting Table', Tile.EnchantingTable, BlockId.EnchantingTable),
    [ItemId.EndStone]: blockItem(ItemId.EndStone, 'End Stone', Tile.EndStone, BlockId.EndStone),
    [ItemId.EnderChest]: blockItem(ItemId.EnderChest, 'Ender Chest', Tile.EnderChestFront, BlockId.EnderChest),
    // Biome expansion block-items
    [ItemId.CherryLog]: blockItem(ItemId.CherryLog, 'Cherry Log', Tile.CherryLogSide, BlockId.CherryLog),
    [ItemId.CherryLeaves]: blockItem(ItemId.CherryLeaves, 'Cherry Leaves', Tile.CherryLeaves, BlockId.CherryLeaves),
    [ItemId.MangroveLog]: blockItem(ItemId.MangroveLog, 'Mangrove Log', Tile.MangroveLogSide, BlockId.MangroveLog),
    [ItemId.MangroveLeaves]: blockItem(ItemId.MangroveLeaves, 'Mangrove Leaves', Tile.MangroveLeaves, BlockId.MangroveLeaves),
    [ItemId.AcaciaLog]: blockItem(ItemId.AcaciaLog, 'Acacia Log', Tile.AcaciaLogSide, BlockId.AcaciaLog),
    [ItemId.AcaciaLeaves]: blockItem(ItemId.AcaciaLeaves, 'Acacia Leaves', Tile.AcaciaLeaves, BlockId.AcaciaLeaves),
    [ItemId.SpruceLog]: blockItem(ItemId.SpruceLog, 'Spruce Log', Tile.SpruceLogSide, BlockId.SpruceLog),
    [ItemId.SpruceLeaves]: blockItem(ItemId.SpruceLeaves, 'Spruce Leaves', Tile.SpruceLeaves, BlockId.SpruceLeaves),
    [ItemId.BirchLog]: blockItem(ItemId.BirchLog, 'Birch Log', Tile.BirchLogSide, BlockId.BirchLog),
    [ItemId.BirchLeaves]: blockItem(ItemId.BirchLeaves, 'Birch Leaves', Tile.BirchLeaves, BlockId.BirchLeaves),
    [ItemId.BambooBlock]: blockItem(ItemId.BambooBlock, 'Bamboo Block', Tile.BambooBlockSide, BlockId.BambooBlock),
    [ItemId.CocoaBlock]: blockItem(ItemId.CocoaBlock, 'Cocoa Block', Tile.CocoaBlock, BlockId.CocoaBlock),
    [ItemId.LilyPad]: blockItem(ItemId.LilyPad, 'Lily Pad', Tile.LilyPad, BlockId.LilyPad),
    [ItemId.Mycelium]: blockItem(ItemId.Mycelium, 'Mycelium', Tile.MyceliumTop, BlockId.Mycelium),
    [ItemId.Podzol]: blockItem(ItemId.Podzol, 'Podzol', Tile.PodzolTop, BlockId.Podzol),
    [ItemId.RedSand]: blockItem(ItemId.RedSand, 'Red Sand', Tile.RedSand, BlockId.RedSand),
    [ItemId.Terracotta]: blockItem(ItemId.Terracotta, 'Terracotta', Tile.Terracotta, BlockId.Terracotta),
    [ItemId.Blackstone]: blockItem(ItemId.Blackstone, 'Blackstone', Tile.Blackstone, BlockId.Blackstone),
    [ItemId.Basalt]: blockItem(ItemId.Basalt, 'Basalt', Tile.Basalt, BlockId.Basalt),
    [ItemId.WarpedStem]: blockItem(ItemId.WarpedStem, 'Warped Stem', Tile.WarpedStemSide, BlockId.WarpedStem),
    [ItemId.CrimsonStem]: blockItem(ItemId.CrimsonStem, 'Crimson Stem', Tile.CrimsonStemSide, BlockId.CrimsonStem),
    [ItemId.ChorusPlant]: blockItem(ItemId.ChorusPlant, 'Chorus Plant', Tile.ChorusPlant, BlockId.ChorusPlant),
    [ItemId.PackedIce]: blockItem(ItemId.PackedIce, 'Packed Ice', Tile.PackedIce, BlockId.PackedIce),
    [ItemId.BlueIce]: blockItem(ItemId.BlueIce, 'Blue Ice', Tile.BlueIce, BlockId.BlueIce),
    [ItemId.Mud]: blockItem(ItemId.Mud, 'Mud', Tile.Mud, BlockId.Mud),
    [ItemId.Sculk]: blockItem(ItemId.Sculk, 'Sculk', Tile.Sculk, BlockId.Sculk),
    [ItemId.MossBlock]: blockItem(ItemId.MossBlock, 'Moss Block', Tile.MossBlock, BlockId.MossBlock),
    [ItemId.DripstoneBlock]: blockItem(ItemId.DripstoneBlock, 'Dripstone Block', Tile.DripstoneBlock, BlockId.DripstoneBlock),
    [ItemId.AzaleaLeaves]: blockItem(ItemId.AzaleaLeaves, 'Azalea Leaves', Tile.AzaleaLeaves, BlockId.AzaleaLeaves),
    [ItemId.FloweringAzaleaLeaves]: blockItem(ItemId.FloweringAzaleaLeaves, 'Flowering Azalea Leaves', Tile.FloweringAzaleaLeaves, BlockId.FloweringAzaleaLeaves),
    // Door
    [ItemId.Door]: blockItem(ItemId.Door, 'Door', Tile.Door, BlockId.Door),
    [ItemId.DoorOpen]: blockItem(ItemId.DoorOpen, 'Door', Tile.DoorOpen, BlockId.DoorOpen),
    // New block-items
    [ItemId.Beacon]: blockItem(ItemId.Beacon, 'Beacon', Tile.Beacon, BlockId.Beacon),
    [ItemId.Lectern]: blockItem(ItemId.Lectern, 'Lectern', Tile.Lectern, BlockId.Lectern),
    [ItemId.SmithingTable]: blockItem(ItemId.SmithingTable, 'Smithing Table', Tile.SmithingTable, BlockId.SmithingTable),
    [ItemId.BrewingStand]: blockItem(ItemId.BrewingStand, 'Brewing Stand', Tile.BrewingStand, BlockId.BrewingStand),
    [ItemId.Piston]: blockItem(ItemId.Piston, 'Piston', Tile.PistonFace, BlockId.Piston),
    [ItemId.StickyPiston]: blockItem(ItemId.StickyPiston, 'Sticky Piston', Tile.PistonFace, BlockId.StickyPiston),
    [ItemId.Observer]: blockItem(ItemId.Observer, 'Observer', Tile.ObserverFace, BlockId.Observer),
    [ItemId.Dispenser]: blockItem(ItemId.Dispenser, 'Dispenser', Tile.DispenserFace, BlockId.Dispenser),
    [ItemId.Hopper]: blockItem(ItemId.Hopper, 'Hopper', Tile.Hopper, BlockId.Hopper),
    [ItemId.RedstoneLamp]: blockItem(ItemId.RedstoneLamp, 'Redstone Lamp', Tile.RedstoneLampOff, BlockId.RedstoneLamp),
    [ItemId.Anvil]: blockItem(ItemId.Anvil, 'Anvil', Tile.Anvil, BlockId.Anvil),
    [ItemId.Barrel]: blockItem(ItemId.Barrel, 'Barrel', Tile.BarrelSide, BlockId.Barrel),
    [ItemId.Smoker]: blockItem(ItemId.Smoker, 'Smoker', Tile.SmokerSide, BlockId.Smoker),
    [ItemId.BlastFurnace]: blockItem(ItemId.BlastFurnace, 'Blast Furnace', Tile.BlastFurnaceSide, BlockId.BlastFurnace),
    [ItemId.Stonecutter]: blockItem(ItemId.Stonecutter, 'Stonecutter', Tile.StonecutterTop, BlockId.Stonecutter),
    [ItemId.Campfire]: blockItem(ItemId.Campfire, 'Campfire', Tile.Campfire, BlockId.Campfire),
    // Materials
    [ItemId.Coal]: material(ItemId.Coal, 'Coal', Tile.Coal),
    [ItemId.IronIngot]: material(ItemId.IronIngot, 'Iron Ingot', Tile.IronIngot),
    [ItemId.Stick]: material(ItemId.Stick, 'Stick', Tile.Stick),
    [ItemId.Diamond]: material(ItemId.Diamond, 'Diamond', Tile.Diamond),
    [ItemId.GoldIngot]: material(ItemId.GoldIngot, 'Gold Ingot', Tile.GoldIngot),
    [ItemId.NetheriteIngot]: material(ItemId.NetheriteIngot, 'Netherite Ingot', Tile.GoldIngot),
    [ItemId.Flint]: material(ItemId.Flint, 'Flint', Tile.Flint),
    [ItemId.Leather]: material(ItemId.Leather, 'Leather', Tile.Leather),
    [ItemId.String]: material(ItemId.String, 'String', Tile.String),
    [ItemId.Bone]: material(ItemId.Bone, 'Bone', Tile.Bone),
    [ItemId.Gunpowder]: material(ItemId.Gunpowder, 'Gunpowder', Tile.Gunpowder),
    [ItemId.EnderPearl]: material(ItemId.EnderPearl, 'Ender Pearl', Tile.EnderPearl),
    [ItemId.BlazeRod]: material(ItemId.BlazeRod, 'Blaze Rod', Tile.BlazeRod),
    [ItemId.BlazePowder]: material(ItemId.BlazePowder, 'Blaze Powder', Tile.BlazePowder),
    [ItemId.GhastTear]: material(ItemId.GhastTear, 'Ghast Tear', Tile.GhastTear),
    [ItemId.NetherWart]: material(ItemId.NetherWart, 'Nether Wart', Tile.NetherWart),
    [ItemId.NetherStar]: material(ItemId.NetherStar, 'Nether Star', Tile.NetherStar),
    [ItemId.Feather]: material(ItemId.Feather, 'Feather', Tile.Feather),
    [ItemId.Wool]: material(ItemId.Wool, 'Wool', Tile.Wool),
    [ItemId.SlimeBall]: material(ItemId.SlimeBall, 'Slimeball', Tile.Glass),
    [ItemId.Redstone]: material(ItemId.Redstone, 'Redstone Dust', Tile.RedstoneDust),
    [ItemId.RedstoneTorch]: material(ItemId.RedstoneTorch, 'Redstone Torch', Tile.RedstoneTorch),
    [ItemId.TripwireHook]: material(ItemId.TripwireHook, 'Tripwire Hook', Tile.TripwireHook),
    [ItemId.Book]: material(ItemId.Book, 'Book', Tile.Book),
    [ItemId.Wheat]: material(ItemId.Wheat, 'Wheat', Tile.Wheat),
    [ItemId.Egg]: material(ItemId.Egg, 'Egg', Tile.Egg),
    [ItemId.Sugar]: material(ItemId.Sugar, 'Sugar', Tile.Sugar),
    [ItemId.Quartz]: material(ItemId.Quartz, 'Quartz', Tile.Quartz),
    [ItemId.EyeOfEnder]: material(ItemId.EyeOfEnder, 'Eye of Ender', Tile.EyeOfEnder),
    [ItemId.NautilusShell]: material(ItemId.NautilusShell, 'Nautilus Shell', Tile.NautilusShell),
    [ItemId.HeartOfSea]: material(ItemId.HeartOfSea, 'Heart of the Sea', Tile.HeartOfSea),
    // Wood tools
    [ItemId.WoodPickaxe]: tool(ItemId.WoodPickaxe, 'Wooden Pickaxe', Tile.WoodPickaxe, ToolType.Pickaxe, 1),
    [ItemId.StonePickaxe]: tool(ItemId.StonePickaxe, 'Stone Pickaxe', Tile.StonePickaxe, ToolType.Pickaxe, 2),
    [ItemId.IronPickaxe]: tool(ItemId.IronPickaxe, 'Iron Pickaxe', Tile.IronPickaxe, ToolType.Pickaxe, 3),
    [ItemId.DiamondPickaxe]: tool(ItemId.DiamondPickaxe, 'Diamond Pickaxe', Tile.DiamondPickaxe, ToolType.Pickaxe, 4),
    [ItemId.NetheritePickaxe]: tool(ItemId.NetheritePickaxe, 'Netherite Pickaxe', Tile.DiamondPickaxe, ToolType.Pickaxe, 5),
    [ItemId.WoodAxe]: tool(ItemId.WoodAxe, 'Wooden Axe', Tile.WoodAxe, ToolType.Axe, 1),
    [ItemId.StoneAxe]: tool(ItemId.StoneAxe, 'Stone Axe', Tile.StoneAxe, ToolType.Axe, 2),
    [ItemId.IronAxe]: tool(ItemId.IronAxe, 'Iron Axe', Tile.IronAxe, ToolType.Axe, 3),
    [ItemId.DiamondAxe]: tool(ItemId.DiamondAxe, 'Diamond Axe', Tile.DiamondAxe, ToolType.Axe, 4),
    [ItemId.NetheriteAxe]: tool(ItemId.NetheriteAxe, 'Netherite Axe', Tile.DiamondAxe, ToolType.Axe, 5),
    [ItemId.WoodShovel]: tool(ItemId.WoodShovel, 'Wooden Shovel', Tile.WoodShovel, ToolType.Shovel, 1),
    [ItemId.StoneShovel]: tool(ItemId.StoneShovel, 'Stone Shovel', Tile.StoneShovel, ToolType.Shovel, 2),
    [ItemId.IronShovel]: tool(ItemId.IronShovel, 'Iron Shovel', Tile.IronShovel, ToolType.Shovel, 3),
    [ItemId.DiamondShovel]: tool(ItemId.DiamondShovel, 'Diamond Shovel', Tile.DiamondShovel, ToolType.Shovel, 4),
    [ItemId.NetheriteShovel]: tool(ItemId.NetheriteShovel, 'Netherite Shovel', Tile.DiamondShovel, ToolType.Shovel, 5),
    [ItemId.WoodSword]: tool(ItemId.WoodSword, 'Wooden Sword', Tile.WoodSword, ToolType.Sword, 1),
    [ItemId.StoneSword]: tool(ItemId.StoneSword, 'Stone Sword', Tile.StoneSword, ToolType.Sword, 2),
    [ItemId.IronSword]: tool(ItemId.IronSword, 'Iron Sword', Tile.IronSword, ToolType.Sword, 3),
    [ItemId.DiamondSword]: tool(ItemId.DiamondSword, 'Diamond Sword', Tile.DiamondSword, ToolType.Sword, 4),
    [ItemId.NetheriteSword]: tool(ItemId.NetheriteSword, 'Netherite Sword', Tile.DiamondSword, ToolType.Sword, 5),
    // Weapons & utility
    [ItemId.Bow]: weapon(ItemId.Bow, 'Bow', Tile.Bow, ToolType.None, 0),
    [ItemId.Shield]: { id: ItemId.Shield, name: 'Shield', maxStack: 1, tile: Tile.Shield },
    [ItemId.Bucket]: { id: ItemId.Bucket, name: 'Bucket', maxStack: 1, tile: Tile.Bucket },
    [ItemId.FlintSteel]: { id: ItemId.FlintSteel, name: 'Flint and Steel', maxStack: 1, tile: Tile.FlintSteel },
    [ItemId.Shears]: { id: ItemId.Shears, name: 'Shears', maxStack: 1, tile: Tile.Shears },
    [ItemId.Arrow]: material(ItemId.Arrow, 'Arrow', Tile.Arrow),
    // Food
    [ItemId.Porkchop]: food(ItemId.Porkchop, 'Raw Porkchop', Tile.Porkchop, 3, 1.8),
    [ItemId.CookedPorkchop]: food(ItemId.CookedPorkchop, 'Cooked Porkchop', Tile.CookedPorkchop, 8, 12.8),
    [ItemId.BeefRaw]: food(ItemId.BeefRaw, 'Raw Beef', Tile.BeefRaw, 3, 1.8),
    [ItemId.Steak]: food(ItemId.Steak, 'Steak', Tile.Steak, 8, 12.8),
    [ItemId.ChickenRaw]: food(ItemId.ChickenRaw, 'Raw Chicken', Tile.ChickenRaw, 2, 1.2),
    [ItemId.CookedChicken]: food(ItemId.CookedChicken, 'Cooked Chicken', Tile.CookedChicken, 6, 7.2),
    [ItemId.RawMutton]: food(ItemId.RawMutton, 'Raw Mutton', Tile.RawMutton, 2, 1.2),
    [ItemId.CookedMutton]: food(ItemId.CookedMutton, 'Cooked Mutton', Tile.CookedMutton, 6, 9.6),
    [ItemId.Bread]: food(ItemId.Bread, 'Bread', Tile.Bread, 5, 6),
    [ItemId.Cookie]: food(ItemId.Cookie, 'Cookie', Tile.Cookie, 2, 0.4),
    [ItemId.MelonSlice]: food(ItemId.MelonSlice, 'Melon Slice', Tile.MelonSlice, 2, 1.2),
    [ItemId.Carrot]: food(ItemId.Carrot, 'Carrot', Tile.Carrot, 3, 3.6),
    [ItemId.Potato]: food(ItemId.Potato, 'Raw Potato', Tile.Potato, 1, 0.6),
    [ItemId.BakedPotato]: food(ItemId.BakedPotato, 'Baked Potato', Tile.BakedPotato, 5, 7.2),
    [ItemId.Beetroot]: food(ItemId.Beetroot, 'Beetroot', Tile.Beetroot, 1, 1.2),
    [ItemId.GoldenApple]: food(ItemId.GoldenApple, 'Golden Apple', Tile.GoldenApple, 4, 9.6),
    [ItemId.Apple]: food(ItemId.Apple, 'Apple', Tile.Apple, 4, 2.4),
    // Special
    [ItemId.TotemOfUndying]: { id: ItemId.TotemOfUndying, name: 'Totem of Undying', maxStack: 1, tile: Tile.GoldIngot },
    [ItemId.Elytra]: { id: ItemId.Elytra, name: 'Elytra', maxStack: 1, tile: Tile.Leather },
    [ItemId.Compass]: { id: ItemId.Compass, name: 'Compass', maxStack: 1, tile: Tile.Compass },
    [ItemId.EndCrystal]: { id: ItemId.EndCrystal, name: 'End Crystal', maxStack: 64, tile: Tile.EndCrystal },
    [ItemId.Banner]: { id: ItemId.Banner, name: 'Banner', maxStack: 64, tile: Tile.Banner },
    [ItemId.Painting]: { id: ItemId.Painting, name: 'Painting', maxStack: 64, tile: Tile.Painting },
    [ItemId.ItemFrame]: { id: ItemId.ItemFrame, name: 'Item Frame', maxStack: 64, tile: Tile.ItemFrame },
    [ItemId.Boat]: { id: ItemId.Boat, name: 'Boat', maxStack: 1, tile: Tile.Boat },
    [ItemId.Torch]: material(ItemId.Torch, 'Torch', Tile.Torch),
    // Water Bucket
    [ItemId.WaterBucket]: { id: ItemId.WaterBucket, name: 'Water Bucket', maxStack: 1, tile: Tile.WaterBucket },
};
const BLOCK_TO_ITEM = {
    [BlockId.Grass]: ItemId.Grass,
    [BlockId.Dirt]: ItemId.Dirt,
    [BlockId.Stone]: ItemId.Stone,
    [BlockId.Sand]: ItemId.Sand,
    [BlockId.Log]: ItemId.Log,
    [BlockId.Leaves]: ItemId.Leaves,
    [BlockId.Cobblestone]: ItemId.Cobblestone,
    [BlockId.Plank]: ItemId.Plank,
    [BlockId.CraftingTable]: ItemId.CraftingTable,
    [BlockId.Gravel]: ItemId.Gravel,
    [BlockId.Glass]: ItemId.Glass,
    [BlockId.DiamondOre]: ItemId.DiamondOre,
    [BlockId.GoldOre]: ItemId.GoldOre,
    [BlockId.GlowstoneBlock]: ItemId.GlowstoneBlock,
    [BlockId.Obsidian]: ItemId.Obsidian,
    [BlockId.Netherrack]: ItemId.Netherrack,
    [BlockId.SoulSand]: ItemId.SoulSand,
    [BlockId.Snow]: ItemId.Snow,
    [BlockId.Ice]: ItemId.Ice,
    [BlockId.Clay]: ItemId.Clay,
    [BlockId.Sandstone]: ItemId.Sandstone,
    [BlockId.StoneBrick]: ItemId.StoneBrick,
    [BlockId.Brick]: ItemId.Brick,
    [BlockId.Furnace]: ItemId.Furnace,
    [BlockId.DarkOakLog]: ItemId.DarkOakLog,
    [BlockId.DarkLeaves]: ItemId.DarkLeaves,
    [BlockId.LapisOre]: ItemId.LapisOre,
    [BlockId.RedstoneOre]: ItemId.RedstoneOre,
    [BlockId.Bookshelf]: ItemId.Bookshelf,
    [BlockId.GoldBlock]: ItemId.GoldBlock,
    [BlockId.DiamondBlock]: ItemId.DiamondBlock,
    [BlockId.IronBlock]: ItemId.IronBlock,
    [BlockId.Sponge]: ItemId.Sponge,
    [BlockId.Prismarine]: ItemId.Prismarine,
    [BlockId.Melon]: ItemId.Melon,
    [BlockId.Pumpkin]: ItemId.Pumpkin,
    [BlockId.Cactus]: ItemId.Cactus,
    [BlockId.EnchantingTable]: ItemId.EnchantingTable,
    [BlockId.EndStone]: ItemId.EndStone,
    [BlockId.EnderChest]: ItemId.EnderChest,
    [BlockId.CherryLog]: ItemId.CherryLog,
    [BlockId.CherryLeaves]: ItemId.CherryLeaves,
    [BlockId.MangroveLog]: ItemId.MangroveLog,
    [BlockId.MangroveLeaves]: ItemId.MangroveLeaves,
    [BlockId.AcaciaLog]: ItemId.AcaciaLog,
    [BlockId.AcaciaLeaves]: ItemId.AcaciaLeaves,
    [BlockId.SpruceLog]: ItemId.SpruceLog,
    [BlockId.SpruceLeaves]: ItemId.SpruceLeaves,
    [BlockId.BirchLog]: ItemId.BirchLog,
    [BlockId.BirchLeaves]: ItemId.BirchLeaves,
    [BlockId.BambooBlock]: ItemId.BambooBlock,
    [BlockId.CocoaBlock]: ItemId.CocoaBlock,
    [BlockId.LilyPad]: ItemId.LilyPad,
    [BlockId.Mycelium]: ItemId.Mycelium,
    [BlockId.Podzol]: ItemId.Podzol,
    [BlockId.RedSand]: ItemId.RedSand,
    [BlockId.Terracotta]: ItemId.Terracotta,
    [BlockId.Blackstone]: ItemId.Blackstone,
    [BlockId.Basalt]: ItemId.Basalt,
    [BlockId.WarpedStem]: ItemId.WarpedStem,
    [BlockId.CrimsonStem]: ItemId.CrimsonStem,
    [BlockId.ChorusPlant]: ItemId.ChorusPlant,
    [BlockId.PackedIce]: ItemId.PackedIce,
    [BlockId.BlueIce]: ItemId.BlueIce,
    [BlockId.Mud]: ItemId.Mud,
    [BlockId.Sculk]: ItemId.Sculk,
    [BlockId.MossBlock]: ItemId.MossBlock,
    [BlockId.DripstoneBlock]: ItemId.DripstoneBlock,
    [BlockId.AzaleaLeaves]: ItemId.AzaleaLeaves,
    [BlockId.FloweringAzaleaLeaves]: ItemId.FloweringAzaleaLeaves,
    [BlockId.Door]: ItemId.Door,
    [BlockId.DoorOpen]: ItemId.Door,
    [BlockId.Beacon]: ItemId.Beacon,
    [BlockId.Lectern]: ItemId.Lectern,
    [BlockId.SmithingTable]: ItemId.SmithingTable,
    [BlockId.BrewingStand]: ItemId.BrewingStand,
    [BlockId.Piston]: ItemId.Piston,
    [BlockId.StickyPiston]: ItemId.StickyPiston,
    [BlockId.Observer]: ItemId.Observer,
    [BlockId.Dispenser]: ItemId.Dispenser,
    [BlockId.Hopper]: ItemId.Hopper,
    [BlockId.RedstoneLamp]: ItemId.RedstoneLamp,
    [BlockId.Anvil]: ItemId.Anvil,
    [BlockId.Barrel]: ItemId.Barrel,
    [BlockId.Smoker]: ItemId.Smoker,
    [BlockId.BlastFurnace]: ItemId.BlastFurnace,
    [BlockId.Stonecutter]: ItemId.Stonecutter,
    [BlockId.Campfire]: ItemId.Campfire,
};
export class ItemRegistry {
    def(id) {
        return DEFS[id];
    }
    maxStack(id) {
        const d = DEFS[id];
        return d ? d.maxStack : 64;
    }
    itemForBlock(b) {
        return BLOCK_TO_ITEM[b];
    }
    blockForItem(id) {
        const d = DEFS[id];
        return d ? d.blockId : undefined;
    }
    toolOf(id) {
        const d = DEFS[id];
        return d ? d.tool : undefined;
    }
    foodOf(id) {
        const d = DEFS[id];
        return d ? d.food : undefined;
    }
}
export const items = new ItemRegistry();
