import * as THREE from 'three';
import { MobType } from '../entities/mob.js';
function box(w, h, d, color, x, y, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color }));
    m.position.set(x, y, z);
    return m;
}
function buildModel(type) {
    const g = new THREE.Group();
    switch (type) {
        case MobType.Pig: {
            const body = 0xe89a9a;
            g.add(box(0.9, 0.6, 1.3, body, 0, 0.5, 0));
            g.add(box(0.7, 0.6, 0.5, body, 0, 0.6, 0.8));
            g.add(box(0.25, 0.2, 0.25, 0xd98b8b, 0, 0.55, 1.05));
            for (const [lx, lz] of [[-0.3, 0.45], [0.3, 0.45], [-0.3, -0.45], [0.3, -0.45]])
                g.add(box(0.22, 0.25, 0.22, 0x9a6a6a, lx, 0.12, lz));
            break;
        }
        case MobType.Zombie: {
            g.add(box(0.5, 0.7, 0.3, 0x4a6a8a, 0, 1.1, 0));
            g.add(box(0.5, 0.5, 0.5, 0x4f8a45, 0, 1.7, 0));
            g.add(box(0.18, 0.7, 0.25, 0x4f8a45, 0, 1.15, 0.28));
            g.add(box(0.4, 0.18, 0.28, 0x4f8a45, 0, 1.15, 0.4));
            for (const lx of [-0.13, 0.13])
                g.add(box(0.22, 0.75, 0.25, 0x2f3f6a, lx, 0.4, 0));
            break;
        }
        case MobType.Skeleton: {
            g.add(box(0.5, 0.7, 0.3, 0xd8d8d8, 0, 1.1, 0));
            g.add(box(0.5, 0.5, 0.5, 0xe8e0e0, 0, 1.7, 0));
            g.add(box(0.18, 0.7, 0.25, 0xe8e0e0, 0, 1.15, 0.28));
            for (const lx of [-0.13, 0.13])
                g.add(box(0.12, 0.75, 0.12, 0xc8c8c8, lx, 0.4, 0));
            break;
        }
        case MobType.Creeper: {
            g.add(box(0.4, 0.9, 0.4, 0x2fa040, 0, 0.6, 0));
            g.add(box(0.5, 0.5, 0.5, 0x2fa040, 0, 1.4, 0));
            g.add(box(0.1, 0.1, 0.05, 0x111111, -0.12, 1.5, 0.26));
            g.add(box(0.1, 0.1, 0.05, 0x111111, 0.12, 1.5, 0.26));
            g.add(box(0.08, 0.2, 0.05, 0x111111, 0, 1.3, 0.26));
            for (const [lx, lz] of [[-0.12, 0.12], [0.12, 0.12], [-0.12, -0.12], [0.12, -0.12]])
                g.add(box(0.18, 0.35, 0.18, 0x208030, lx, 0.18, lz));
            break;
        }
        case MobType.Spider: {
            g.add(box(0.9, 0.4, 0.6, 0x3a3a3a, 0, 0.5, 0));
            g.add(box(0.5, 0.35, 0.4, 0x2a2a2a, 0, 0.55, 0.5));
            g.add(box(0.08, 0.08, 0.08, 0xff2020, -0.15, 0.65, 0.72));
            g.add(box(0.08, 0.08, 0.08, 0xff2020, 0.15, 0.65, 0.72));
            for (const lx of [-0.5, -0.2, 0.2, 0.5])
                for (const lz of [-0.15, 0.15])
                    g.add(box(0.06, 0.3, 0.06, 0x2a2a2a, lx, 0.15, lz));
            break;
        }
        case MobType.Enderman: {
            g.add(box(0.4, 0.8, 0.25, 0x1a0a2e, 0, 1.85, 0));
            g.add(box(0.5, 0.5, 0.5, 0x1a0a2e, 0, 2.55, 0));
            g.add(box(0.12, 0.08, 0.05, 0x40e0d0, -0.12, 2.65, 0.26));
            g.add(box(0.12, 0.08, 0.05, 0x40e0d0, 0.12, 2.65, 0.26));
            for (const lx of [-0.1, 0.1])
                g.add(box(0.15, 0.85, 0.15, 0x1a0a2e, lx, 1.1, 0));
            break;
        }
        case MobType.Cow: {
            const body = 0x6a4a2a;
            g.add(box(0.9, 0.7, 1.3, body, 0, 0.6, 0));
            g.add(box(0.6, 0.5, 0.4, body, 0, 0.7, 0.75));
            g.add(box(0.15, 0.1, 0.2, 0x3a2a1a, 0, 0.6, 0.98));
            for (const [lx, lz] of [[-0.3, 0.45], [0.3, 0.45], [-0.3, -0.45], [0.3, -0.45]])
                g.add(box(0.2, 0.3, 0.2, 0x3a2a1a, lx, 0.15, lz));
            break;
        }
        case MobType.Sheep: {
            const wool = 0xe8e0e0;
            g.add(box(0.8, 0.6, 1.1, wool, 0, 0.6, 0));
            g.add(box(0.5, 0.45, 0.4, 0x8a7a6a, 0, 0.65, 0.65));
            for (const [lx, lz] of [[-0.25, 0.35], [0.25, 0.35], [-0.25, -0.35], [0.25, -0.35]])
                g.add(box(0.15, 0.3, 0.15, 0x3a3a3a, lx, 0.15, lz));
            break;
        }
        case MobType.Chicken: {
            g.add(box(0.4, 0.35, 0.5, 0xf0e8e0, 0, 0.4, 0));
            g.add(box(0.3, 0.3, 0.3, 0xf0e8e0, 0, 0.6, 0.3));
            g.add(box(0.12, 0.08, 0.1, 0xe08020, 0, 0.55, 0.46));
            g.add(box(0.15, 0.15, 0.05, 0xe04020, 0, 0.7, 0.3));
            for (const lx of [-0.1, 0.1])
                g.add(box(0.06, 0.2, 0.06, 0xe08020, lx, 0.1, 0));
            break;
        }
        case MobType.Witch: {
            g.add(box(0.5, 0.7, 0.3, 0x3a3a3a, 0, 1.1, 0));
            g.add(box(0.5, 0.5, 0.5, 0x4f8a45, 0, 1.7, 0));
            g.add(box(0.6, 0.3, 0.6, 0x2a2a2a, 0, 2.05, 0));
            g.add(box(0.1, 0.2, 0.1, 0x40e0d0, 0, 1.6, 0.28));
            for (const lx of [-0.13, 0.13])
                g.add(box(0.22, 0.75, 0.25, 0x2a2a2a, lx, 0.4, 0));
            break;
        }
        case MobType.Blaze: {
            g.add(box(0.4, 0.6, 0.4, 0xf0a020, 0, 1.2, 0));
            g.add(box(0.5, 0.5, 0.5, 0xf0c020, 0, 1.7, 0));
            for (let i = 0; i < 4; i++) {
                const a = i * Math.PI / 2;
                g.add(box(0.15, 0.15, 0.6, 0xf08010, Math.sin(a) * 0.4, 1.2, Math.cos(a) * 0.4));
            }
            break;
        }
        case MobType.Ghast: {
            g.add(box(3.0, 3.0, 3.0, 0xf0f0f0, 0, 2.0, 0));
            g.add(box(0.3, 0.3, 0.1, 0x444, -0.5, 2.2, 1.51));
            g.add(box(0.3, 0.3, 0.1, 0x444, 0.5, 2.2, 1.51));
            break;
        }
        case MobType.Phantom: {
            g.add(box(0.5, 0.3, 0.8, 0x5a6a7a, 0, 0.5, 0));
            g.add(box(0.3, 0.25, 0.3, 0x4a5a6a, 0, 0.55, 0.4));
            g.add(box(0.15, 0.06, 0.06, 0x20a0a0, -0.08, 0.6, 0.56));
            g.add(box(0.15, 0.06, 0.06, 0x20a0a0, 0.08, 0.6, 0.56));
            g.add(box(1.5, 0.06, 0.8, 0x4a5a6a, 0, 0.5, 0));
            break;
        }
        case MobType.Warden: {
            g.add(box(0.6, 1.0, 0.4, 0x1a2a3a, 0, 1.7, 0));
            g.add(box(0.7, 0.7, 0.7, 0x0a1a2a, 0, 2.5, 0));
            g.add(box(0.2, 0.1, 0.05, 0x40e0d0, -0.15, 2.55, 0.36));
            g.add(box(0.2, 0.1, 0.05, 0x40e0d0, 0.15, 2.55, 0.36));
            for (const lx of [-0.15, 0.15])
                g.add(box(0.2, 1.0, 0.2, 0x0a1a2a, lx, 1.0, 0));
            break;
        }
        case MobType.Slime: {
            g.add(box(0.8, 0.8, 0.8, 0x40c040, 0, 0.4, 0));
            g.add(box(0.12, 0.12, 0.06, 0x111, -0.15, 0.5, 0.41));
            g.add(box(0.12, 0.12, 0.06, 0x111, 0.15, 0.5, 0.41));
            break;
        }
        case MobType.Horse: {
            const body = 0x8a6a3a;
            g.add(box(0.8, 0.7, 1.4, body, 0, 0.9, 0));
            g.add(box(0.4, 0.5, 0.5, body, 0, 1.2, 0.8));
            for (const [lx, lz] of [[-0.3, 0.4], [0.3, 0.4], [-0.3, -0.4], [0.3, -0.4]])
                g.add(box(0.15, 0.55, 0.15, 0x6a4a2a, lx, 0.3, lz));
            break;
        }
        case MobType.Villager: {
            // Brown robe body
            g.add(box(0.5, 0.7, 0.3, 0x6a4a2a, 0, 1.1, 0));
            // Round head
            g.add(box(0.5, 0.5, 0.5, 0xc8a882, 0, 1.7, 0));
            // Nose
            g.add(box(0.12, 0.15, 0.15, 0xb09070, 0, 1.65, 0.32));
            // Eyes
            g.add(box(0.1, 0.06, 0.04, 0x222222, -0.12, 1.78, 0.26));
            g.add(box(0.1, 0.06, 0.04, 0x222222, 0.12, 1.78, 0.26));
            // Folded arms (crossed in front)
            g.add(box(0.35, 0.15, 0.3, 0x6a4a2a, 0, 0.85, 0.15));
            break;
        }
        case MobType.IronGolem: {
            // Large iron body
            g.add(box(0.7, 1.0, 0.5, 0xa8a8a8, 0, 1.5, 0));
            // Head
            g.add(box(0.5, 0.5, 0.5, 0xb0b0b0, 0, 2.3, 0));
            // White eyes
            g.add(box(0.12, 0.08, 0.04, 0xffffff, -0.13, 2.4, 0.26));
            g.add(box(0.12, 0.08, 0.04, 0xffffff, 0.13, 2.4, 0.26));
            // Long arms
            g.add(box(0.2, 0.8, 0.2, 0x989898, -0.55, 1.2, 0));
            g.add(box(0.2, 0.8, 0.2, 0x989898, 0.55, 1.2, 0));
            // Legs
            g.add(box(0.25, 0.6, 0.25, 0x8a8a8a, -0.2, 0.3, 0));
            g.add(box(0.25, 0.6, 0.25, 0x8a8a8a, 0.2, 0.3, 0));
            break;
        }
    }
    return g;
}
export class MobRenderer {
    scene;
    groups = new Map();
    constructor(scene) {
        this.scene = scene;
    }
    sync(mobs) {
        const seen = new Set();
        for (const mob of mobs) {
            seen.add(mob.id);
            let g = this.groups.get(mob.id);
            if (!g) {
                g = buildModel(mob.type);
                this.groups.set(mob.id, g);
                this.scene.add(g);
            }
            g.position.set(mob.x, mob.y, mob.z);
            g.rotation.y = mob.yaw;
        }
        for (const [id, g] of this.groups) {
            if (!seen.has(id)) {
                this.scene.remove(g);
                g.traverse((o) => {
                    if (o instanceof THREE.Mesh) {
                        o.geometry.dispose();
                        o.material.dispose();
                    }
                });
                this.groups.delete(id);
            }
        }
    }
}
