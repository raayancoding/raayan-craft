# Voxelcraft

A Minecraft-inspired voxel game built with vanilla JavaScript, HTML5 Canvas, and Three.js.

## How to Run

1. Start a local HTTP server (required for ES modules):

```
python -m http.server 5173
```

2. Open **http://localhost:5173** in your browser.

> Three.js is loaded from CDN via an import map. Internet connection required.

## Controls

| Key | Action |
|-----|--------|
| WASD / Arrows | Move |
| Mouse | Look around |
| L-Click | Break block / Attack mob |
| R-Click | Place block / Eat food |
| Space | Jump |
| Shift | Sprint |
| 1-9 / Scroll | Select hotbar slot |
| E | Open crafting |
| K | Manual save |

## Features

### Blocks & Items
- **48 block types**: Grass, Dirt, Stone, Sand, ores (Coal, Iron, Gold, Diamond, Lapis, Redstone), Glass, Obsidian, Netherrack, Sandstone, Bricks, and more
- **90+ items**: 5 tool tiers (Wood/Stone/Iron/Diamond/Netherite), 14 food types, weapons, shields, buckets, shears, flint & steel, and more

### World Generation
- **10 biomes**: Plains, Forest, Desert, Mountains, Tundra, Jungle, Swamp, Dark Forest, Ocean, Savanna
- Biome-specific trees (Oak, Dark Oak, small Tundra trees)
- Ore veins at Minecraft-accurate depths

### Mobs
- **Passive**: Pig, Cow, Sheep, Chicken, Horse (drop food/leather when killed)
- **Hostile**: Zombie, Skeleton, Creeper, Spider, Enderman, Witch, Blaze, Ghast, Phantom
- **Boss-tier**: Warden (500 HP, extreme damage)

### Survival
- Health, hunger, saturation, exhaustion
- Fall damage, starvation
- Day/night cycle (hostile mobs spawn at night)

### Crafting
- 2x2 player grid + 3x3 Crafting Table grid
- 25+ recipes: tools, furnace, bow, arrows, bread, shield, bucket, flint & steel, enchanting table, block compression/decompression

### Systems
- IndexedDB save/load with autosave
- Procedural infinite world
- Greedy meshing for performance
