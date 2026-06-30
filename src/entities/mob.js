import { ItemId } from '../items/item.js';
export var MobType;
(function (MobType) {
    MobType[MobType["Pig"] = 0] = "Pig";
    MobType[MobType["Zombie"] = 1] = "Zombie";
    MobType[MobType["Skeleton"] = 2] = "Skeleton";
    MobType[MobType["Creeper"] = 3] = "Creeper";
    MobType[MobType["Spider"] = 4] = "Spider";
    MobType[MobType["Enderman"] = 5] = "Enderman";
    MobType[MobType["Cow"] = 6] = "Cow";
    MobType[MobType["Sheep"] = 7] = "Sheep";
    MobType[MobType["Chicken"] = 8] = "Chicken";
    MobType[MobType["Witch"] = 9] = "Witch";
    MobType[MobType["Blaze"] = 10] = "Blaze";
    MobType[MobType["Ghast"] = 11] = "Ghast";
    MobType[MobType["Phantom"] = 12] = "Phantom";
    MobType[MobType["Warden"] = 13] = "Warden";
    MobType[MobType["Slime"] = 14] = "Slime";
    MobType[MobType["Horse"] = 15] = "Horse";
    MobType[MobType["Villager"] = 16] = "Villager";
    MobType[MobType["IronGolem"] = 17] = "IronGolem";
})(MobType || (MobType = {}));
export var MobState;
(function (MobState) {
    MobState[MobState["Idle"] = 0] = "Idle";
    MobState[MobState["Wander"] = 1] = "Wander";
    MobState[MobState["Chase"] = 2] = "Chase";
    MobState[MobState["Flee"] = 3] = "Flee";
})(MobState || (MobState = {}));
export const MOB_DATA = {
    [MobType.Pig]: {
        maxHealth: 10, speed: 2.2, half: 0.45, height: 0.9,
        hostile: false, drop: ItemId.Porkchop, dropCount: 2,
        detectRange: 0, attackRange: 0, attackDamage: 0,
    },
    [MobType.Zombie]: {
        maxHealth: 20, speed: 2.6, half: 0.3, height: 1.8,
        hostile: true, drop: null, dropCount: 0,
        detectRange: 16, attackRange: 1.4, attackDamage: 3,
    },
    [MobType.Skeleton]: {
        maxHealth: 20, speed: 2.4, half: 0.3, height: 1.8,
        hostile: true, drop: ItemId.Bone, dropCount: 2,
        detectRange: 16, attackRange: 12, attackDamage: 2,
    },
    [MobType.Creeper]: {
        maxHealth: 20, speed: 2.4, half: 0.3, height: 1.7,
        hostile: true, drop: ItemId.Gunpowder, dropCount: 2,
        detectRange: 16, attackRange: 1.5, attackDamage: 12,
    },
    [MobType.Spider]: {
        maxHealth: 16, speed: 3.0, half: 0.6, height: 0.8,
        hostile: true, drop: ItemId.String, dropCount: 2,
        detectRange: 16, attackRange: 1.4, attackDamage: 2,
    },
    [MobType.Enderman]: {
        maxHealth: 40, speed: 3.4, half: 0.3, height: 2.9,
        hostile: false, drop: ItemId.EnderPearl, dropCount: 1,
        detectRange: 64, attackRange: 1.4, attackDamage: 5,
    },
    [MobType.Cow]: {
        maxHealth: 10, speed: 2.0, half: 0.45, height: 1.4,
        hostile: false, drop: ItemId.BeefRaw, dropCount: 2,
        detectRange: 0, attackRange: 0, attackDamage: 0,
    },
    [MobType.Sheep]: {
        maxHealth: 8, speed: 2.0, half: 0.45, height: 1.2,
        hostile: false, drop: ItemId.RawMutton, dropCount: 1,
        detectRange: 0, attackRange: 0, attackDamage: 0,
    },
    [MobType.Chicken]: {
        maxHealth: 4, speed: 1.6, half: 0.3, height: 0.7,
        hostile: false, drop: ItemId.ChickenRaw, dropCount: 1,
        detectRange: 0, attackRange: 0, attackDamage: 0,
    },
    [MobType.Witch]: {
        maxHealth: 26, speed: 2.2, half: 0.3, height: 1.8,
        hostile: true, drop: ItemId.Glass, dropCount: 1,
        detectRange: 16, attackRange: 10, attackDamage: 4,
    },
    [MobType.Blaze]: {
        maxHealth: 20, speed: 2.0, half: 0.3, height: 1.8,
        hostile: true, drop: ItemId.BlazeRod, dropCount: 1,
        detectRange: 16, attackRange: 10, attackDamage: 5,
    },
    [MobType.Ghast]: {
        maxHealth: 10, speed: 1.8, half: 2.0, height: 4.0,
        hostile: true, drop: ItemId.GhastTear, dropCount: 1,
        detectRange: 32, attackRange: 20, attackDamage: 8,
    },
    [MobType.Phantom]: {
        maxHealth: 20, speed: 4.0, half: 0.4, height: 0.6,
        hostile: true, drop: ItemId.Feather, dropCount: 1,
        detectRange: 24, attackRange: 1.4, attackDamage: 4,
    },
    [MobType.Warden]: {
        maxHealth: 500, speed: 3.6, half: 0.5, height: 2.9,
        hostile: true, drop: ItemId.NetherStar, dropCount: 1,
        detectRange: 32, attackRange: 1.6, attackDamage: 30,
    },
    [MobType.Slime]: {
        maxHealth: 16, speed: 2.0, half: 0.6, height: 1.2,
        hostile: true, drop: ItemId.SlimeBall, dropCount: 0,
        detectRange: 12, attackRange: 1.4, attackDamage: 2,
    },
    [MobType.Horse]: {
        maxHealth: 15, speed: 5.0, half: 0.5, height: 1.6,
        hostile: false, drop: ItemId.Leather, dropCount: 2,
        detectRange: 0, attackRange: 0, attackDamage: 0,
    },
    [MobType.Villager]: {
        maxHealth: 20, speed: 1.8, half: 0.3, height: 1.8,
        hostile: false, drop: ItemId.GoldIngot, dropCount: [0, 1],
        detectRange: 0, attackRange: 0, attackDamage: 0,
    },
    [MobType.IronGolem]: {
        maxHealth: 100, speed: 2.8, half: 0.6, height: 2.5,
        hostile: false, drop: ItemId.IronIngot, dropCount: [3, 5],
        detectRange: 16, attackRange: 1.8, attackDamage: 15,
    },
};
let nextId = 1;
export function createMob(type, x, y, z) {
    return {
        id: nextId++,
        type,
        x, y, z,
        vx: 0, vy: 0, vz: 0,
        yaw: 0,
        health: MOB_DATA[type].maxHealth,
        state: MobState.Idle,
        stateTimer: 0,
        wanderYaw: 0,
        attackCooldown: 0,
        fleeTimer: 0,
        hurtFlash: 0,
        onGround: false,
        burnTimer: 0,
    };
}
export function hurtMob(mob, amount) {
    mob.health -= amount;
    mob.hurtFlash = 0.25;
    if (!MOB_DATA[mob.type].hostile)
        mob.fleeTimer = 6;
    return mob.health <= 0;
}
