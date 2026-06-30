import { MobType, MOB_DATA, createMob } from './mob.js';
import { updateMob } from './mob-ai.js';
import { BlockId } from '../world/block.js';
const SPAWN_MIN = 14;
const SPAWN_MAX = 30;
const DESPAWN_RADIUS = 44;
const HOSTILE_TYPES = [MobType.Zombie, MobType.Skeleton, MobType.Creeper, MobType.Spider, MobType.Witch];
const PASSIVE_TYPES = [MobType.Pig, MobType.Cow, MobType.Sheep, MobType.Chicken];
const VILLAGER_TYPES = [MobType.Villager];
const IRON_GOLEM_TYPES = [MobType.IronGolem];
const BURN_DAMAGE = 2; // damage per second from sunlight
export class MobManager {
    cap;
    spawnInterval;
    mobs = [];
    spawnTimer;
    isNight = false;
    constructor(cap = 18, spawnInterval = 1.5) {
        this.cap = cap;
        this.spawnInterval = spawnInterval;
        this.spawnTimer = spawnInterval;
    }
    setNight(night) {
        this.isNight = night;
    }
    update(dt, player, isSolid, surface, drop, rng = Math.random) {
        let damage = 0;
        for (let i = this.mobs.length - 1; i >= 0; i--) {
            const m = this.mobs[i];
            // Hostile mobs burn in daylight
            if (!this.isNight && MOB_DATA[m.type].hostile) {
                m.burnTimer = (m.burnTimer || 0) + dt;
                if (m.burnTimer >= 0.5) {
                    m.burnTimer = 0;
                    m.health -= BURN_DAMAGE;
                    m.hurtFlash = 0.15;
                }
            }
            else {
                m.burnTimer = 0;
            }
            damage += updateMob(m, dt, player, isSolid, rng);
            if (m.health <= 0) {
                const d = MOB_DATA[m.type];
                if (d.drop !== null) {
                    const count = Array.isArray(d.dropCount)
                        ? Math.floor(rng() * (d.dropCount[1] - d.dropCount[0] + 1)) + d.dropCount[0]
                        : d.dropCount;
                    if (count > 0) drop(d.drop, count, m.x, m.y + 0.3, m.z);
                }
                this.mobs.splice(i, 1);
                continue;
            }
            const dd = Math.hypot(m.x - player.x, m.z - player.z);
            if (dd > DESPAWN_RADIUS)
                this.mobs.splice(i, 1);
        }
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
            this.spawnTimer = this.spawnInterval;
            if (this.mobs.length < this.cap)
                this.trySpawn(player, surface, rng);
        }
        return damage;
    }
    trySpawn(player, surface, rng) {
        const ang = rng() * Math.PI * 2;
        const dist = SPAWN_MIN + rng() * (SPAWN_MAX - SPAWN_MIN);
        const x = Math.floor(player.x + Math.cos(ang) * dist);
        const z = Math.floor(player.z + Math.sin(ang) * dist);
        const surf = surface(x, z);
        if (!surf)
            return;
        if (this.isNight) {
            // Spawn hostile mobs at night
            const type = HOSTILE_TYPES[Math.floor(rng() * HOSTILE_TYPES.length)];
            this.mobs.push(createMob(type, x + 0.5, surf.y, z + 0.5));
        }
        else {
            // Spawn passive mobs during the day on grass
            if (surf.block !== BlockId.Grass)
                return;
            if (rng() < 0.6) {
                const type = PASSIVE_TYPES[Math.floor(rng() * PASSIVE_TYPES.length)];
                this.mobs.push(createMob(type, x + 0.5, surf.y, z + 0.5));
            }
            else if (rng() < 0.15) {
                // Villagers spawn near structures (always on grass during day)
                const type = VILLAGER_TYPES[Math.floor(rng() * VILLAGER_TYPES.length)];
                this.mobs.push(createMob(type, x + 0.5, surf.y, z + 0.5));
            }
            else if (rng() < 0.05) {
                // Iron golems are rare spawns on grass during day
                const type = IRON_GOLEM_TYPES[Math.floor(rng() * IRON_GOLEM_TYPES.length)];
                this.mobs.push(createMob(type, x + 0.5, surf.y, z + 0.5));
            }
        }
    }
}
