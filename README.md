# Raayancraft

A Minecraft-inspired Raayan game built with vanilla JavaScript, HTML5 Canvas, and Three.js.

## How to Run

## [Play Game](https://raayancoding.github.io/raayan-craft/)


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

#### Mobile touch controls: virtual joystick, action buttons, swipe-to-look, hotbar touch, SAVE button
#### Gamepad/controller support with deadzone 0.15, connect/disconnect notifications

## Features
### Menu
- Main menu with Play, Settings (render distance/FOV/sensitivity/volume), Character customization
- In Game, Time indicator HUD, survival HUD (health/hunger), death screen

### Blocks & Items
- **98+ block types**: Cherry/Mangrove/Acacia/Spruce/Birch logs+leaves, Bamboo, Cocoa, LilyPad, Mycelium, Podzol, RedSand, Terracotta, Blackstone, Basalt, Warped/Crimson Stems, ChorusPlant, PackedIce, BlueIce, Mud, Sculk, Moss, Dripstone, Azalea Leaves, Beacon, Lectern, SmithingTable, BrewingStand, Piston, StickyPiston, Observer, Dispenser, Hopper, RedstoneLamp, Anvil, Barrel, Smoker, BlastFurnace, Stonecutter, Campfire etc
- **90+ items**: 5 tool tiers (Wood/Stone/Iron/Diamond/Netherite), 14 food types, weapons, shields, buckets, shears, flint & steel, and more

### World Generation
- **33 biomes**: Plains, Forest, Desert, Mountains, Tundra, Jungle, Swamp, Dark Forest, Ocean, Savanna, bamboo etc...
- Biome-specific trees (Oak, Dark Oak, small Tundra trees)
- Ore veins at Minecraft-accurate depths
- All biomes are with temperature/moisture/height blending
- **10 tree types:** oak, birch, spruce, tallSpruce, darkOak, cherry, acacia, jungle, mangrove, bamboo
- Village structure generation (buildings, wells, paths, job blocks)

### Mobs
- **Passive**: Pig, Cow, Sheep, Chicken, Horse (drop food/leather when killed)
- **Hostile**: Zombie, Skeleton, Creeper, Spider, Enderman, Witch, Blaze, Ghast, Phantom, Villager
- **Boss-tier**: Warden (500 HP, extreme damage), IronGolem (100HP, attacks hostiles)

### Survival
- Health, hunger, saturation, exhaustion
- Fall damage, starvation
- Day/night cycle (hostile mobs spawn at night)

### Crafting
- 2x2 player grid + 3x3 Crafting Table grid
- 50+ recipes: tools, furnace, bow, arrows, bread, shield, bucket, flint & steel, enchanting table, block compression/decompression
- 195+ tile painters.

### Systems
- IndexedDB save/load with autosave
- Procedural infinite world
- Greedy meshing for performance