import { ItemId } from '../items/item.js';
const P = ItemId.Plank;
const C = ItemId.Cobblestone;
const I = ItemId.IronIngot;
const D = ItemId.Diamond;
const G = ItemId.GoldIngot;
const S = ItemId.Stick;
const W = ItemId.Wool;
const _ = null;

function toolSet(mat, pick, axe, shovel, sword) {
    return [
        { kind: 'shaped', rows: [[mat, mat, mat], [_, S, _], [_, S, _]], out: { item: pick, count: 1 } },
        { kind: 'shaped', rows: [[mat, mat, _], [mat, S, _], [_, S, _]], out: { item: axe, count: 1 } },
        { kind: 'shaped', rows: [[_, mat, _], [_, S, _], [_, S, _]], out: { item: shovel, count: 1 } },
        { kind: 'shaped', rows: [[_, mat, _], [_, mat, _], [_, S, _]], out: { item: sword, count: 1 } },
    ];
}

export const RECIPES = [
    // === BASICS ===
    { kind: 'shapeless', items: [ItemId.Log], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.DarkOakLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.CherryLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.MangroveLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.AcaciaLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.SpruceLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.BirchLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.WarpedStem], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.CrimsonStem], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shaped', rows: [[P], [P]], out: { item: ItemId.Stick, count: 4 } },
    // Crafting Table
    { kind: 'shaped', rows: [[P, P], [P, P]], out: { item: ItemId.CraftingTable, count: 1 } },

    // === TOOLS & WEAPONS ===
    ...toolSet(P, ItemId.WoodPickaxe, ItemId.WoodAxe, ItemId.WoodShovel, ItemId.WoodSword),
    ...toolSet(C, ItemId.StonePickaxe, ItemId.StoneAxe, ItemId.StoneShovel, ItemId.StoneSword),
    ...toolSet(I, ItemId.IronPickaxe, ItemId.IronAxe, ItemId.IronShovel, ItemId.IronSword),
    ...toolSet(D, ItemId.DiamondPickaxe, ItemId.DiamondAxe, ItemId.DiamondShovel, ItemId.DiamondSword),
    // Bow
    { kind: 'shaped', rows: [[S, ItemId.String, _], [_, S, ItemId.String], [S, _, ItemId.String]], out: { item: ItemId.Bow, count: 1 } },
    // Arrow
    { kind: 'shaped', rows: [[_, ItemId.Flint, _], [_, S, _], [_, ItemId.Feather, _]], out: { item: ItemId.Arrow, count: 4 } },
    // Shield
    { kind: 'shaped', rows: [[P, I, P], [P, P, P], [_, P, _]], out: { item: ItemId.Shield, count: 1 } },
    // Shears
    { kind: 'shaped', rows: [[_, I], [I, _]], out: { item: ItemId.Shears, count: 1 } },

    // === UTILITY BLOCKS ===
    // Water Bucket (bucket + water)
    { kind: 'shapeless', items: [ItemId.Bucket], out: { item: ItemId.WaterBucket, count: 1 } },
    // Furnace
    { kind: 'shaped', rows: [[C, C, C], [C, _, C], [C, C, C]], out: { item: ItemId.Furnace, count: 1 } },
    // Chest
    { kind: 'shaped', rows: [[P, P, P], [P, _, P], [P, P, P]], out: { item: ItemId.CraftingTable, count: 1 } },
    // Bed (uses CraftingTable as placeholder for Bed block)
    { kind: 'shaped', rows: [[W, W, W], [P, P, P], [_, _, _]], out: { item: ItemId.CraftingTable, count: 1 } },
    // Barrel
    { kind: 'shaped', rows: [[P, S, P], [P, _, P], [P, S, P]], out: { item: ItemId.Barrel, count: 1 } },
    // Smoker
    { kind: 'shaped', rows: [[C, P, C], [C, _, C], [C, P, C]], out: { item: ItemId.Smoker, count: 1 } },
    // Blast Furnace
    { kind: 'shaped', rows: [[I, I, I], [C, _, C], [C, C, C]], out: { item: ItemId.BlastFurnace, count: 1 } },
    // Anvil
    { kind: 'shaped', rows: [[I, I, I], [_, I, _], [_, C, _]], out: { item: ItemId.Anvil, count: 1 } },
    // Stonecutter
    { kind: 'shaped', rows: [[_, I, _], [C, C, C]], out: { item: ItemId.Stonecutter, count: 1 } },

    // === SURVIVAL ESSENTIALS ===
    // Torch
    { kind: 'shaped', rows: [[ItemId.Coal, _, _], [S, _, _], [_, _, _]], out: { item: ItemId.Torch, count: 4 } },
    // Bucket
    { kind: 'shaped', rows: [[_, _, _], [I, _, I], [_, I, _]], out: { item: ItemId.Bucket, count: 1 } },
    // Boat
    { kind: 'shaped', rows: [[P, P, P], [_, P, _], [_, _, _]], out: { item: ItemId.Boat, count: 1 } },
    // Campfire
    { kind: 'shaped', rows: [[S, _, S], [_, ItemId.Log, _], [ItemId.Log, ItemId.Log, ItemId.Log]], out: { item: ItemId.Campfire, count: 1 } },

    // === BLOCK COMPRESSION ===
    { kind: 'shaped', rows: [[I, I, I], [I, I, I], [I, I, I]], out: { item: ItemId.IronBlock, count: 1 } },
    { kind: 'shaped', rows: [[G, G, G], [G, G, G], [G, G, G]], out: { item: ItemId.GoldBlock, count: 1 } },
    { kind: 'shaped', rows: [[D, D, D], [D, D, D], [D, D, D]], out: { item: ItemId.DiamondBlock, count: 1 } },
    // Decompression
    { kind: 'shapeless', items: [ItemId.IronBlock], out: { item: ItemId.IronIngot, count: 9 } },
    { kind: 'shapeless', items: [ItemId.GoldBlock], out: { item: ItemId.GoldIngot, count: 9 } },
    { kind: 'shapeless', items: [ItemId.DiamondBlock], out: { item: ItemId.Diamond, count: 9 } },

    // === MAGICAL & BREWING ===
    // Bookshelf
    { kind: 'shaped', rows: [[P, P, P], [S, S, S], [P, P, P]], out: { item: ItemId.Bookshelf, count: 1 } },
    // Enchantment Table
    { kind: 'shaped', rows: [[_, ItemId.Book, _], [D, ItemId.Obsidian, D], [ItemId.Obsidian, ItemId.Obsidian, ItemId.Obsidian]], out: { item: ItemId.EnchantingTable, count: 1 } },
    // Brewing Stand
    { kind: 'shaped', rows: [[_, ItemId.BlazeRod, _], [C, C, C], [_, _, _]], out: { item: ItemId.BrewingStand, count: 1 } },
    // Beacon
    { kind: 'shaped', rows: [[ItemId.Glass, ItemId.Glass, ItemId.Glass], [ItemId.Glass, ItemId.NetherStar, ItemId.Glass], [ItemId.Obsidian, ItemId.Obsidian, ItemId.Obsidian]], out: { item: ItemId.Beacon, count: 1 } },

    // === REDSTONE & MACHINES ===
    // Redstone Torch
    { kind: 'shaped', rows: [[ItemId.Redstone, _, _], [S, _, _], [_, _, _]], out: { item: ItemId.RedstoneTorch, count: 1 } },
    // Piston
    { kind: 'shaped', rows: [[P, P, P], [C, I, C], [C, ItemId.Redstone, C]], out: { item: ItemId.Piston, count: 1 } },
    // Sticky Piston
    { kind: 'shapeless', items: [ItemId.SlimeBall, ItemId.Piston], out: { item: ItemId.StickyPiston, count: 1 } },
    // Observer
    { kind: 'shaped', rows: [[C, ItemId.Redstone, C], [C, ItemId.Quartz, C], [C, ItemId.Redstone, C]], out: { item: ItemId.Observer, count: 1 } },
    // Dispenser
    { kind: 'shaped', rows: [[C, C, C], [C, ItemId.Bow, C], [C, ItemId.Redstone, C]], out: { item: ItemId.Dispenser, count: 1 } },
    // Hopper
    { kind: 'shaped', rows: [[I, _, I], [I, C, I], [_, I, _]], out: { item: ItemId.Hopper, count: 1 } },
    // Redstone Lamp
    { kind: 'shaped', rows: [[_, ItemId.Redstone, _], [ItemId.Redstone, ItemId.GlowstoneBlock, ItemId.Redstone], [_, ItemId.Redstone, _]], out: { item: ItemId.RedstoneLamp, count: 1 } },

    // === FOOD & FARMING ===
    // Bread
    { kind: 'shaped', rows: [[ItemId.Wheat, ItemId.Wheat, ItemId.Wheat], [_, _, _], [_, _, _]], out: { item: ItemId.Bread, count: 1 } },
    // Golden Apple
    { kind: 'shaped', rows: [[G, G, G], [G, ItemId.Apple, G], [G, G, G]], out: { item: ItemId.GoldenApple, count: 1 } },
    // Cake (uses CraftingTable as placeholder)
    { kind: 'shaped', rows: [[_, _, _], [P, ItemId.Egg, P], [ItemId.Wheat, ItemId.Wheat, ItemId.Wheat]], out: { item: ItemId.CraftingTable, count: 1 } },

    // === RARE & LATE-GAME ===
    // End Crystal
    { kind: 'shaped', rows: [[ItemId.Glass, ItemId.Glass, ItemId.Glass], [ItemId.Glass, ItemId.EyeOfEnder, ItemId.Glass], [ItemId.Glass, ItemId.GhastTear, ItemId.Glass]], out: { item: ItemId.EndCrystal, count: 1 } },

    // === DECORATION ===
    // Door
    { kind: 'shaped', rows: [[P, P], [P, P], [P, P]], out: { item: ItemId.Door, count: 3 } },
    // Banner
    { kind: 'shaped', rows: [[W, W, W], [W, W, W], [_, S, _]], out: { item: ItemId.Banner, count: 1 } },
    // Painting
    { kind: 'shaped', rows: [[S, S, S], [S, W, S], [S, S, S]], out: { item: ItemId.Painting, count: 1 } },
    // Item Frame
    { kind: 'shaped', rows: [[S, S, S], [S, ItemId.Leather, S], [S, S, S]], out: { item: ItemId.ItemFrame, count: 1 } },

    // === LECTERN & SMITHING ===
    // Lectern
    { kind: 'shaped', rows: [[P, P, P], [_, ItemId.Bookshelf, _], [_, P, _]], out: { item: ItemId.Lectern, count: 1 } },
    // Smithing Table
    { kind: 'shaped', rows: [[D, D], [P, P]], out: { item: ItemId.SmithingTable, count: 1 } },
];
