import { Renderer } from './render/renderer.js';
import { InputManager } from './core/input/input-manager.js';
import { PlayerController } from './player/player-controller.js';
import { Interaction } from './player/interaction.js';
import { raycastRaayan } from './player/raycast.js';
import { BlockHighlight } from './render/block-highlight.js';
import { FixedTimestepLoop } from './core/loop/fixed-timestep-loop.js';
import { startRafLoop } from './core/loop/raf-driver.js';
import { CONFIG } from './core/config.js';
import { World } from './world/world.js';
import { registry, BlockId } from './world/block.js';
import { items } from './items/item.js';
import { Inventory } from './inventory/inventory.js';
import { AtlasLayout, buildAtlasTexture } from './render/texture-atlas.js';
import { WorldRenderer } from './render/world-renderer.js';
import { Hotbar } from './render/ui/hotbar.js';
import { CraftingScreen } from './render/ui/crafting-screen.js';
import { RECIPES } from './crafting/recipes.js';
import { TerrainGenerator } from './worldgen/terrain.js';
import { ChunkManager } from './world/chunk-manager.js';
import { MiningController } from './player/mining-controller.js';
import { ItemEntityManager } from './entities/item-entity-manager.js';
import { DroppedItemRenderer } from './render/dropped-item-renderer.js';
import { MiningProgress } from './render/ui/mining-progress.js';
import { SurvivalState, fallDamage } from './survival/survival-state.js';
import { SurvivalHud } from './render/ui/survival-hud.js';
import { DeathScreen } from './render/ui/death-screen.js';
import { MobManager } from './entities/mob-manager.js';
import { MobRenderer } from './render/mob-renderer.js';
import { MOB_DATA, hurtMob } from './entities/mob.js';
import { attackDamage, rayAABB } from './combat/combat.js';
import { CHUNK_Y } from './world/constants.js';
import { EditLog } from './persistence/edit-log.js';
import { IndexedDbStore } from './persistence/kv-store.js';
import { SaveManager } from './persistence/save-manager.js';
import { SaveToast } from './render/ui/save-toast.js';
import { createRaayanMaterial } from './render/raayan-material.js';
import { MainMenu } from './render/ui/main-menu.js';
import { TimeIndicator } from './render/ui/time-indicator.js';
const SEED = 1337;
const RENDER_RADIUS = 6;
const MELEE_REACH = 3.6;
const EAT_TIME = 1.2;
const AUTOSAVE_INTERVAL = 20;
const DAY_LENGTH = 600; // 10 minutes per day
const NIGHT_START = 0.75; // night starts at 75% of day cycle
const NIGHT_END = 0.1; // night ends at 10% of day cycle
async function main() {
    const canvas = document.getElementById('app');
    const renderer = new Renderer(canvas);
    const layout = new AtlasLayout(16, 8);
    const material = createRaayanMaterial(buildAtlasTexture(layout));
    // Show main menu, start game on Play click.
    const menu = new MainMenu(() => startGame());
    async function startGame() {
        // Hide hint text
        const hint = document.getElementById('hint');
        if (hint) hint.style.display = 'none';
        // Load a saved world if one exists.
        const saveManager = new SaveManager(new IndexedDbStore());
        const saved = await saveManager.load();
        const seed = saved?.seed ?? SEED;
        const editLog = saved ? EditLog.fromJSON(saved.edits) : new EditLog();
        const world = new World();
        const generator = new TerrainGenerator(seed);
        const worldRenderer = new WorldRenderer(renderer.scene, world, registry, layout, material);
        const chunks = new ChunkManager(world, generator, worldRenderer, RENDER_RADIUS, editLog);
        const inventory = new Inventory(items);
        const hotbar = new Hotbar(inventory, items);
        const playerCraft = new CraftingScreen(inventory, items, RECIPES, 2, 'Crafting', 'KeyE');
        const tableCraft = new CraftingScreen(inventory, items, RECIPES, 3, 'Crafting Table', null);
        const menuIsOpen = () => playerCraft.isOpen() || tableCraft.isOpen();
        const input = new InputManager(canvas);
        input.attach();
        const defaultSpawn = { x: 0.5, y: generator.heightAt(0, 0) + 3, z: 0.5 };
        const startPos = saved ? { x: saved.player.x, y: saved.player.y, z: saved.player.z } : defaultSpawn;
        const player = new PlayerController(renderer.camera, input, world, registry, startPos);
        if (saved)
            player.restore(saved.player);
        chunks.generateInitial(player.body.x, player.body.z);
        const highlight = new BlockHighlight(renderer.scene);
        // Survival vitals + HUD + death/respawn.
        const survival = new SurvivalState();
        if (saved) {
            survival.health = saved.survival.health;
            survival.hunger = saved.survival.hunger;
            inventory.load(saved.inventory);
            hotbar.update();
        }
        const survivalHud = new SurvivalHud();
        const deathScreen = new DeathScreen(() => {
            survival.respawn();
            player.setPosition(defaultSpawn.x, generator.heightAt(0, 0) + 3, defaultSpawn.z);
            deathScreen.hide();
        });
        // Placement bridge (breaking is handled by the MiningController).
        const bridge = {
            selectedPlaceBlock() {
                const stack = inventory.selectedStack();
                if (!stack)
                    return null;
                return items.blockForItem(stack.item) ?? null;
            },
            onBlockPlaced() {
                inventory.removeFromSlot(inventory.selected, 1);
                hotbar.update();
            },
        };
        // Record every player edit as a delta, then remesh.
        const onEdit = (x, y, z) => {
            editLog.record(x, y, z, world.getBlock(x, y, z));
            worldRenderer.onBlockChanged(x, y, z);
        };
        const interaction = new Interaction(world, bridge, onEdit);
        // Mining + dropped-item resources.
        const itemEntities = new ItemEntityManager();
        const droppedRenderer = new DroppedItemRenderer(renderer.scene, items);
        const miningProgress = new MiningProgress();
        const isSolid = (x, y, z) => registry.isSolid(world.getBlock(x, y, z));
        const currentTool = () => {
            const stack = inventory.selectedStack();
            return stack ? items.toolOf(stack.item) : undefined;
        };
        const mining = new MiningController(world, currentTool, onEdit, (item, x, y, z) => itemEntities.spawn(item, 1, x, y, z));
        // Mobs + combat.
        const mobs = new MobManager();
        const mobRenderer = new MobRenderer(renderer.scene);
        const surfaceFinder = (x, z) => {
            if (!world.hasChunk(World.toChunkCoord(x), World.toChunkCoord(z)))
                return null;
            for (let y = CHUNK_Y - 1; y >= 0; y--) {
                const b = world.getBlock(x, y, z);
                if (b !== 0)
                    return { y: y + 1, block: b };
            }
            return null;
        };
        let eatTimer = 0;
        // Persistence: snapshot + autosave + manual save (K) + save on unload.
        const saveToast = new SaveToast();
        const timeIndicator = new TimeIndicator();
        const snapshot = () => ({
            seed,
            player: player.serialize(),
            survival: { health: survival.health, hunger: survival.hunger },
            inventory: inventory.slots.map((s) => (s ? { item: s.item, count: s.count } : null)),
            edits: editLog.toJSON(),
        });
        let saving = false;
        const saveNow = async (announce) => {
            if (saving)
                return;
            saving = true;
            try {
                await saveManager.save(snapshot());
                if (announce)
                    saveToast.show('Saved');
            }
            finally {
                saving = false;
            }
        };
        let autosaveTimer = AUTOSAVE_INTERVAL;
        window.addEventListener('keydown', (e) => {
            if (e.code === 'KeyK')
                void saveNow(true);
        });
        window.addEventListener('beforeunload', () => void saveNow(false));
        let lastHit = null;
        let dayTime = 0; // 0..1 day cycle
        let wasNight = false;
        const update = (dt) => {
            // Day/night cycle
            dayTime = (dayTime + dt / DAY_LENGTH) % 1;
            const isNight = dayTime > NIGHT_START || dayTime < NIGHT_END;
            if (isNight !== wasNight) {
                mobs.setNight(isNight);
                wasNight = isNight;
            }
            // Sky color transitions
            let nightBlend = 0;
            if (isNight) {
                nightBlend = 0.85;
            }
            else if (dayTime > 0.65 && dayTime < NIGHT_START) {
                // Sunset transition
                nightBlend = (dayTime - 0.65) / (NIGHT_START - 0.65) * 0.8;
            }
            else if (dayTime >= NIGHT_END && dayTime < 0.2) {
                // Sunrise transition
                nightBlend = (0.2 - dayTime) / (0.2 - NIGHT_END) * 0.8;
            }
            // Sky color (day: light blue, sunset: orange, night: dark blue)
            const dayR = 0x87, dayG = 0xce, dayB = 0xeb;
            const sunsetR = 0xff, sunsetG = 0x88, sunsetB = 0x44;
            const nightR = 0x0a, nightG = 0x0a, nightB = 0x2e;
            let skyR, skyG, skyB;
            if (nightBlend < 0.5) {
                const t = nightBlend * 2;
                skyR = dayR + (sunsetR - dayR) * t;
                skyG = dayG + (sunsetG - dayG) * t;
                skyB = dayB + (sunsetB - dayB) * t;
            }
            else {
                const t = (nightBlend - 0.5) * 2;
                skyR = sunsetR + (nightR - sunsetR) * t;
                skyG = sunsetG + (nightG - sunsetG) * t;
                skyB = sunsetB + (nightB - sunsetB) * t;
            }
            renderer.scene.background.setRGB(skyR / 255, skyG / 255, skyB / 255);
            renderer.scene.fog.color.setRGB(skyR / 255, skyG / 255, skyB / 255);
            // Update shader fog color
            if (material.uniforms) {
                material.uniforms.fogColor.value.setRGB(skyR / 255, skyG / 255, skyB / 255);
            }
            // Update lighting for day/night
            const sunLight = renderer.scene.children.find(c => c.isDirectionalLight);
            const ambientLight = renderer.scene.children.find(c => c.isAmbientLight);
            if (sunLight) {
                sunLight.intensity = isNight ? 0.2 : (nightBlend > 0 ? 1.6 - nightBlend * 1.2 : 1.6);
                sunLight.color.setRGB(
                    isNight ? 0.4 : 1,
                    isNight ? 0.4 : 0.95,
                    isNight ? 0.6 : 0.9
                );
            }
            if (ambientLight) {
                ambientLight.intensity = isNight ? 0.15 : (nightBlend > 0 ? 0.6 - nightBlend * 0.3 : 0.6);
            }
            // Update time indicator
            timeIndicator.update(dayTime, isNight);
            autosaveTimer -= dt;
            if (autosaveTimer <= 0) {
                autosaveTimer = AUTOSAVE_INTERVAL;
                void saveNow(true);
            }
            // Death: freeze gameplay until the player respawns.
            if (deathScreen.isShown) {
                input.consumeClicks();
                survivalHud.update(survival);
                return;
            }
            const menuOpen = menuIsOpen();
            if (!menuOpen) {
                for (let i = 0; i < 9; i++)
                    if (input.isDown(`Digit${i + 1}`))
                        inventory.selectHotbar(i);
                const wheel = input.consumeWheel();
                if (wheel !== 0) {
                    inventory.scrollHotbar(wheel);
                    hotbar.update();
                }
            }
            player.update(dt);
            // Survival: hunger/regen/starvation, fall damage, sprint exhaustion, death.
            survival.tick(dt);
            const fall = fallDamage(player.lastLandingSpeed, CONFIG.GRAVITY);
            if (fall > 0)
                survival.damage(fall);
            if (input.isDown('ShiftLeft') && (player.body.vx !== 0 || player.body.vz !== 0)) {
                survival.addExhaustion(0.1 * dt);
            }
            // Mobs: AI/physics, spawn/despawn, and damage they deal to the player.
            chunks.update(player.body.x, player.body.z);
            const mobDamage = mobs.update(dt, player.body, isSolid, surfaceFinder, (item, count, x, y, z) => itemEntities.spawn(item, count, x, y, z));
            if (mobDamage > 0)
                survival.damage(mobDamage);
            mobRenderer.sync(mobs.mobs);
            if (survival.isDead()) {
                deathScreen.show();
                survivalHud.update(survival);
                return;
            }
            const { origin, dir } = player.getRay();
            lastHit = menuOpen
                ? null
                : raycastRaayan(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, CONFIG.REACH, isSolid);
            // Target the nearest mob along the look ray within melee reach.
            let mobTarget = null;
            if (!menuOpen) {
                let bestT = Infinity;
                for (const m of mobs.mobs) {
                    const d = MOB_DATA[m.type];
                    const t = rayAABB(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, {
                        minX: m.x - d.half,
                        minY: m.y,
                        minZ: m.z - d.half,
                        maxX: m.x + d.half,
                        maxY: m.y + d.height,
                        maxZ: m.z + d.half,
                    });
                    if (t !== null && t <= MELEE_REACH && t < bestT) {
                        bestT = t;
                        mobTarget = m;
                    }
                }
            }
            highlight.update(mobTarget ? null : lastHit);
            mining.update(dt, !menuOpen && !mobTarget && input.isMouseDown(0), lastHit);
            miningProgress.update(mining.fraction);
            // Eat held food on right-hold (food items have no block to place).
            const selFood = (() => {
                const s = inventory.selectedStack();
                return s ? items.foodOf(s.item) : undefined;
            })();
            if (!menuOpen && selFood && input.isMouseDown(2) && survival.hunger < survival.maxHunger) {
                eatTimer += dt;
                if (eatTimer >= EAT_TIME) {
                    survival.eat(selFood.hunger, selFood.saturation);
                    inventory.removeFromSlot(inventory.selected, 1);
                    eatTimer = 0;
                }
            }
            else {
                eatTimer = 0;
            }
            const clicks = input.consumeClicks();
            if (!menuOpen) {
                const placeClicks = [];
                for (const click of clicks) {
                    if (click === 'left') {
                        if (mobTarget) {
                            hurtMob(mobTarget, attackDamage(currentTool()));
                            const kx = mobTarget.x - player.body.x;
                            const kz = mobTarget.z - player.body.z;
                            const kl = Math.hypot(kx, kz) || 1;
                            mobTarget.vx += (kx / kl) * 6;
                            mobTarget.vz += (kz / kl) * 6;
                            mobTarget.vy = 5;
                        }
                    }
                    else if (lastHit &&
                        world.getBlock(lastHit.x, lastHit.y, lastHit.z) === BlockId.CraftingTable) {
                        tableCraft.openScreen();
                    }
                    else {
                        placeClicks.push(click);
                    }
                }
                interaction.process(placeClicks, lastHit, player.body);
            }
            itemEntities.update(dt, isSolid, player.body, inventory);
            droppedRenderer.sync(itemEntities.items);
            hotbar.update();
            survivalHud.update(survival);
        };
        const loop = new FixedTimestepLoop(CONFIG.SIM_STEP, CONFIG.MAX_SUB_STEPS, update, () => renderer.render());
        startRafLoop(loop);
        window.Raayancraft = {
            renderer,
            input,
            player,
            world,
            worldRenderer,
            interaction,
            inventory,
            playerCraft,
            tableCraft,
            hotbar,
            chunks,
            generator,
            mining,
            itemEntities,
            survival,
            deathScreen,
            mobs,
            editLog,
            saveManager,
            saveNow,
            currentHit: () => lastHit,
        };
    } // end startGame
} // end main
void main();
