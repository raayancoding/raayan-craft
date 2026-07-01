import { MobType, MobState, MOB_DATA } from './mob.js';
import { moveBody, PLAYER_HALF, PLAYER_HEIGHT } from '../player/physics.js';
const GRAVITY = 28;
const JUMP = 8;
const TERMINAL = 50;
export function updateMob(mob, dt, player, isSolid, rng = Math.random) {
    const data = MOB_DATA[mob.type];
    mob.attackCooldown = Math.max(0, mob.attackCooldown - dt);
    mob.contactCooldown = Math.max(0, (mob.contactCooldown || 0) - dt);
    mob.fleeTimer = Math.max(0, mob.fleeTimer - dt);
    mob.hurtFlash = Math.max(0, mob.hurtFlash - dt);
    mob.stateTimer -= dt;
    const dx = player.x - mob.x;
    const dz = player.z - mob.z;
    const dy = player.y - mob.y;
    const dist = Math.hypot(dx, dz);
    let damage = 0;
    // Enderman: hostile only when looked at (simplified: hostile when close)
    const isHostileNow = data.hostile ||
        (mob.type === MobType.Enderman && dist < 8);
    // Villager: runs from any hostile mob within range
    const isVillagerFleeing = mob.type === MobType.Villager && isHostileNow && dist < 10;
    // Iron golem: attacks any hostile mob within 16 blocks
    const isIronGolemAttacking = mob.type === MobType.IronGolem && isHostileNow && dist <= 16;
    // State selection
    if (isIronGolemAttacking) {
        mob.state = MobState.Chase;
    }
    else if (isVillagerFleeing) {
        mob.state = MobState.Flee;
        mob.fleeTimer = 4;
    }
    else if (isHostileNow && dist <= data.detectRange) {
        mob.state = MobState.Chase;
    }
    else if (!data.hostile && mob.fleeTimer > 0) {
        mob.state = MobState.Flee;
    }
    else if (mob.stateTimer <= 0) {
        if (mob.state === MobState.Idle) {
            mob.state = MobState.Wander;
            mob.wanderYaw = rng() * Math.PI * 2;
            mob.stateTimer = 2 + rng() * 3;
        }
        else {
            mob.state = MobState.Idle;
            mob.stateTimer = 1 + rng() * 2;
        }
    }
    // Steering
    let moveYaw = mob.yaw;
    let speed = 0;
    if (mob.state === MobState.Chase) {
        moveYaw = Math.atan2(dx, dz);
        speed = data.speed;
        // Iron golem: heavy melee attack
        if (mob.type === MobType.IronGolem) {
            if (dist <= data.attackRange && mob.attackCooldown <= 0) {
                damage = data.attackDamage;
                mob.attackCooldown = 1.5;
            }
        }
        // Ranged attack (skeleton, witch, phantom, ghast)
        else if (mob.type === MobType.Skeleton || mob.type === MobType.Witch ||
            mob.type === MobType.Ghast || mob.type === MobType.Phantom) {
            if (dist <= data.attackRange && dist > 2 && mob.attackCooldown <= 0) {
                damage = data.attackDamage;
                mob.attackCooldown = 2.0;
            }
            // Stop moving closer if ranged
            if (dist < 3) {
                speed = 0;
            }
        }
        // Melee attack
        else if (dist <= data.attackRange && mob.attackCooldown <= 0) {
            damage = data.attackDamage;
            mob.attackCooldown = 1.0;
            // Creeper: explodes (high burst damage)
            if (mob.type === MobType.Creeper) {
                mob.health = 0; // creeper dies on attack
            }
        }
    }
    else if (mob.state === MobState.Flee) {
        moveYaw = Math.atan2(-dx, -dz);
        speed = data.speed;
    }
    else if (mob.state === MobState.Wander) {
        moveYaw = mob.wanderYaw;
        speed = data.speed * 0.5;
    }
    if (speed > 0) {
        const sx = Math.sin(moveYaw);
        const sz = Math.cos(moveYaw);
        mob.vx = sx * speed;
        mob.vz = sz * speed;
        mob.yaw = moveYaw;
        if (mob.onGround) {
            const fx = Math.floor(mob.x + sx * (data.half + 0.4));
            const fz = Math.floor(mob.z + sz * (data.half + 0.4));
            const fy = Math.floor(mob.y);
            if (isSolid(fx, fy, fz) && !isSolid(fx, fy + 1, fz))
                mob.vy = JUMP;
            // Spider can climb: jump higher
            if (mob.type === MobType.Spider && isSolid(fx, fy + 1, fz))
                mob.vy = JUMP * 1.2;
        }
    }
    else {
        mob.vx = 0;
        mob.vz = 0;
    }
    mob.vy = Math.max(mob.vy - GRAVITY * dt, -TERMINAL);
    const res = moveBody(mob, dt, isSolid, data.half, data.height);
    mob.onGround = res.onGround;
    // Contact damage: deal damage when mob AABB overlaps player AABB
    if (data.attackDamage > 0 && mob.contactCooldown <= 0) {
        const overlapX = Math.abs(mob.x - player.x) < PLAYER_HALF + data.half;
        const overlapZ = Math.abs(mob.z - player.z) < PLAYER_HALF + data.half;
        const overlapY = mob.y < player.y + PLAYER_HEIGHT && mob.y + data.height > player.y;
        if (overlapX && overlapZ && overlapY) {
            damage = data.attackDamage;
            mob.contactCooldown = 0.5;
        }
    }
    return damage;
}
