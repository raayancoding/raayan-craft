import { BlockId } from '../world/block.js';
import { ItemId, ToolType } from './item.js';
const UNBREAKABLE = {
    hardness: Infinity,
    tool: ToolType.None,
    dropTier: 99,
    drop: null,
};
const MINING = {
    [BlockId.Grass]: { hardness: 0.6, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Dirt },
    [BlockId.Dirt]: { hardness: 0.5, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Dirt },
    [BlockId.Sand]: { hardness: 0.5, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Sand },
    [BlockId.Stone]: { hardness: 1.5, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.Cobblestone },
    [BlockId.Cobblestone]: { hardness: 2.0, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.Cobblestone },
    [BlockId.CoalOre]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.Coal },
    [BlockId.IronOre]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 2, drop: ItemId.IronIngot },
    [BlockId.Log]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Log },
    [BlockId.Plank]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Plank },
    [BlockId.Leaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    // New blocks
    [BlockId.Gravel]: { hardness: 0.6, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Gravel },
    [BlockId.Glass]: { hardness: 0.3, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.DiamondOre]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 3, drop: ItemId.Diamond },
    [BlockId.GoldOre]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 2, drop: ItemId.GoldOre },
    [BlockId.GlowstoneBlock]: { hardness: 0.3, tool: ToolType.None, dropTier: 0, drop: ItemId.GlowstoneBlock },
    [BlockId.Obsidian]: { hardness: 50.0, tool: ToolType.Pickaxe, dropTier: 4, drop: ItemId.Obsidian },
    [BlockId.Netherrack]: { hardness: 0.4, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Netherrack },
    [BlockId.SoulSand]: { hardness: 0.5, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.SoulSand },
    [BlockId.Snow]: { hardness: 0.2, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Snow },
    [BlockId.Ice]: { hardness: 0.5, tool: ToolType.Pickaxe, dropTier: 0, drop: null },
    [BlockId.Clay]: { hardness: 0.6, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Clay },
    [BlockId.Sandstone]: { hardness: 0.8, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Sandstone },
    [BlockId.StoneBrick]: { hardness: 1.5, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.StoneBrick },
    [BlockId.Brick]: { hardness: 2.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Brick },
    [BlockId.Furnace]: { hardness: 3.5, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.Furnace },
    [BlockId.DarkOakLog]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.DarkOakLog },
    [BlockId.DarkLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.LapisOre]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.Coal },
    [BlockId.RedstoneOre]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 2, drop: ItemId.RedstoneOre },
    [BlockId.Bookshelf]: { hardness: 1.5, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Bookshelf },
    [BlockId.GoldBlock]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 2, drop: ItemId.GoldBlock },
    [BlockId.DiamondBlock]: { hardness: 5.0, tool: ToolType.Pickaxe, dropTier: 3, drop: ItemId.DiamondBlock },
    [BlockId.IronBlock]: { hardness: 5.0, tool: ToolType.Pickaxe, dropTier: 2, drop: ItemId.IronBlock },
    [BlockId.Sponge]: { hardness: 0.6, tool: ToolType.None, dropTier: 0, drop: ItemId.Sponge },
    [BlockId.Prismarine]: { hardness: 1.5, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.Prismarine },
    [BlockId.Melon]: { hardness: 1.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.MelonSlice },
    [BlockId.Pumpkin]: { hardness: 1.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Pumpkin },
    [BlockId.Cactus]: { hardness: 0.4, tool: ToolType.None, dropTier: 0, drop: ItemId.Cactus },
    [BlockId.CraftingBrewingStand]: { hardness: 3.5, tool: ToolType.Pickaxe, dropTier: 1, drop: ItemId.CraftingBrewingStand },
    [BlockId.EnchantingTable]: { hardness: 5.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.EnchantingTable },
    [BlockId.EndStone]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.EndStone },
    [BlockId.EnderChest]: { hardness: 22.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Obsidian },
    [BlockId.Bedrock]: UNBREAKABLE,
    [BlockId.Water]: UNBREAKABLE,
    [BlockId.Lava]: UNBREAKABLE,
    [BlockId.Air]: UNBREAKABLE,
    [BlockId.TallGrass]: { hardness: 0, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.DeadBush]: { hardness: 0, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.Beacon]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Beacon },
    [BlockId.Lectern]: { hardness: 1.5, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Lectern },
    [BlockId.SmithingTable]: { hardness: 2.5, tool: ToolType.Axe, dropTier: 0, drop: ItemId.SmithingTable },
    [BlockId.BrewingStand]: { hardness: 0.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.BrewingStand },
    [BlockId.Piston]: { hardness: 1.5, tool: ToolType.None, dropTier: 0, drop: ItemId.Piston },
    [BlockId.StickyPiston]: { hardness: 1.5, tool: ToolType.None, dropTier: 0, drop: ItemId.StickyPiston },
    [BlockId.Observer]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Observer },
    [BlockId.Dispenser]: { hardness: 3.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Dispenser },
    [BlockId.Hopper]: { hardness: 3.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Hopper },
    [BlockId.RedstoneLamp]: { hardness: 0.3, tool: ToolType.None, dropTier: 0, drop: ItemId.RedstoneLamp },
    [BlockId.Anvil]: { hardness: 5.0, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Anvil },
    [BlockId.Barrel]: { hardness: 2.5, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Barrel },
    [BlockId.Smoker]: { hardness: 3.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Smoker },
    [BlockId.BlastFurnace]: { hardness: 3.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.BlastFurnace },
    [BlockId.Stonecutter]: { hardness: 3.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Stonecutter },
    [BlockId.Campfire]: { hardness: 0.3, tool: ToolType.None, dropTier: 0, drop: ItemId.Campfire },
    // Biome expansion blocks
    [BlockId.CherryLog]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.CherryLog },
    [BlockId.CherryLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.MangroveLog]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.MangroveLog },
    [BlockId.MangroveLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.AcaciaLog]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.AcaciaLog },
    [BlockId.AcaciaLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.SpruceLog]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.SpruceLog },
    [BlockId.SpruceLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.BirchLog]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.BirchLog },
    [BlockId.BirchLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.BambooBlock]: { hardness: 0.3, tool: ToolType.Axe, dropTier: 0, drop: ItemId.BambooBlock },
    [BlockId.CocoaBlock]: { hardness: 0.3, tool: ToolType.Axe, dropTier: 0, drop: ItemId.CocoaBlock },
    [BlockId.LilyPad]: { hardness: 0.1, tool: ToolType.None, dropTier: 0, drop: ItemId.LilyPad },
    [BlockId.Mycelium]: { hardness: 0.6, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Dirt },
    [BlockId.Podzol]: { hardness: 0.6, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Dirt },
    [BlockId.RedSand]: { hardness: 0.5, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.RedSand },
    [BlockId.Terracotta]: { hardness: 1.25, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Terracotta },
    [BlockId.Blackstone]: { hardness: 1.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Blackstone },
    [BlockId.Basalt]: { hardness: 1.25, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.Basalt },
    [BlockId.WarpedStem]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.WarpedStem },
    [BlockId.CrimsonStem]: { hardness: 2.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.CrimsonStem },
    [BlockId.ChorusPlant]: { hardness: 0.4, tool: ToolType.None, dropTier: 0, drop: ItemId.ChorusPlant },
    [BlockId.PackedIce]: { hardness: 0.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.PackedIce },
    [BlockId.BlueIce]: { hardness: 2.75, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.BlueIce },
    [BlockId.Mud]: { hardness: 0.5, tool: ToolType.Shovel, dropTier: 0, drop: ItemId.Mud },
    [BlockId.Sculk]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: ItemId.Sculk },
    [BlockId.MossBlock]: { hardness: 0.1, tool: ToolType.None, dropTier: 0, drop: ItemId.MossBlock },
    [BlockId.DripstoneBlock]: { hardness: 1.5, tool: ToolType.Pickaxe, dropTier: 0, drop: ItemId.DripstoneBlock },
    [BlockId.AzaleaLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    [BlockId.FloweringAzaleaLeaves]: { hardness: 0.2, tool: ToolType.None, dropTier: 0, drop: null },
    // Door
    [BlockId.Door]: { hardness: 3.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Door },
    [BlockId.DoorOpen]: { hardness: 3.0, tool: ToolType.Axe, dropTier: 0, drop: ItemId.Door },
};
const DEFAULT = { hardness: 1, tool: ToolType.None, dropTier: 0, drop: null };
const TIER_SPEED = [1, 2, 4, 6, 8, 10]; // hand, wood, stone, iron, diamond, netherite
export function blockMining(b) {
    return MINING[b] ?? DEFAULT;
}
export function isBreakable(b) {
    return isFinite(blockMining(b).hardness);
}
/** Seconds to break a block with the given tool (undefined = bare hand). */
export function breakTime(b, tool) {
    const m = blockMining(b);
    if (!isFinite(m.hardness))
        return Infinity;
    let speed = 1;
    if (tool && tool.type === m.tool) {
        speed = TIER_SPEED[Math.min(tool.tier, 5)];
    }
    else if (m.dropTier > 0) {
        speed = 1 / 3;
    }
    return m.hardness / speed;
}
/** Item dropped (or null) when breaking the block with the given tool. */
export function dropFor(b, tool) {
    const m = blockMining(b);
    if (m.drop === null)
        return null;
    if (m.dropTier === 0)
        return m.drop;
    if (tool && tool.type === m.tool && tool.tier >= m.dropTier)
        return m.drop;
    return null;
}
