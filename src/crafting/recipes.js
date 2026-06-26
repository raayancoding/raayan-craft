import { ItemId } from '../items/item.js';
const P = ItemId.Plank;
const C = ItemId.Cobblestone;
const I = ItemId.IronIngot;
const D = ItemId.Diamond;
const G = ItemId.GoldIngot;
const S = ItemId.Stick;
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
    // Basics
    { kind: 'shapeless', items: [ItemId.Log], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shapeless', items: [ItemId.DarkOakLog], out: { item: ItemId.Plank, count: 4 } },
    { kind: 'shaped', rows: [[P], [P]], out: { item: ItemId.Stick, count: 4 } },
    { kind: 'shaped', rows: [[P, P], [P, P]], out: { item: ItemId.CraftingTable, count: 1 } },
    // Tool tiers
    ...toolSet(P, ItemId.WoodPickaxe, ItemId.WoodAxe, ItemId.WoodShovel, ItemId.WoodSword),
    ...toolSet(C, ItemId.StonePickaxe, ItemId.StoneAxe, ItemId.StoneShovel, ItemId.StoneSword),
    ...toolSet(I, ItemId.IronPickaxe, ItemId.IronAxe, ItemId.IronShovel, ItemId.IronSword),
    ...toolSet(D, ItemId.DiamondPickaxe, ItemId.DiamondAxe, ItemId.DiamondShovel, ItemId.DiamondSword),
    // Furnace
    { kind: 'shaped', rows: [[C, C, C], [C, _, C], [C, C, C]], out: { item: ItemId.Furnace, count: 1 } },
    // Bow
    { kind: 'shaped', rows: [[_, S, ItemId.Flint], [S, _, S], [_, S, ItemId.Flint]], out: { item: ItemId.Bow, count: 1 } },
    // Arrow
    { kind: 'shaped', rows: [[_, ItemId.Flint, _], [_, S, _], [_, ItemId.Feather, _]], out: { item: ItemId.Arrow, count: 4 } },
    // Bread
    { kind: 'shaped', rows: [[P, P, P]], out: { item: ItemId.Bread, count: 1 } },
    // Shield
    { kind: 'shaped', rows: [[I, _, I], [I, P, I], [_, P, _]], out: { item: ItemId.Shield, count: 1 } },
    // Bucket
    { kind: 'shaped', rows: [[_, _, _], [I, _, I], [_, I, _]], out: { item: ItemId.Bucket, count: 1 } },
    // Flint and Steel
    { kind: 'shaped', rows: [[_, I, _], [_, ItemId.Flint, _]], out: { item: ItemId.FlintSteel, count: 1 } },
    // Enchanting Table (2 diamonds + 4 obsidian + 1 bookshelf)
    { kind: 'shaped', rows: [[_, D, _], [ItemId.Obsidian, ItemId.Bookshelf, ItemId.Obsidian], [_, ItemId.Obsidian, _]], out: { item: ItemId.EnchantingTable, count: 1 } },
    // Bookshelf (6 planks + 3 sticks)
    { kind: 'shaped', rows: [[P, P, P], [S, S, S], [P, P, P]], out: { item: ItemId.Bookshelf, count: 1 } },
    // Shears
    { kind: 'shaped', rows: [[_, I], [I, _]], out: { item: ItemId.Shears, count: 1 } },
    // Block compression
    { kind: 'shaped', rows: [[I, I, I], [I, I, I], [I, I, I]], out: { item: ItemId.IronBlock, count: 1 } },
    { kind: 'shaped', rows: [[G, G, G], [G, G, G], [G, G, G]], out: { item: ItemId.GoldBlock, count: 1 } },
    { kind: 'shaped', rows: [[D, D, D], [D, D, D], [D, D, D]], out: { item: ItemId.DiamondBlock, count: 1 } },
    // Decompression
    { kind: 'shapeless', items: [ItemId.IronBlock], out: { item: ItemId.IronIngot, count: 9 } },
    { kind: 'shapeless', items: [ItemId.GoldBlock], out: { item: ItemId.GoldIngot, count: 9 } },
    { kind: 'shapeless', items: [ItemId.DiamondBlock], out: { item: ItemId.Diamond, count: 9 } },
];
