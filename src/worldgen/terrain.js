import { BlockId } from '../world/block.js';
import { CHUNK_X, CHUNK_Z, CHUNK_Y } from '../world/constants.js';
import { fbm2 } from './noise.js';
import { hash2, hash3, hashFloat } from '../core/math/rng.js';
import { selectBiome, biomeData, Biome } from './biome.js';
export const SEA_LEVEL = 24;
export class TerrainGenerator {
    seed;
    constructor(seed) {
        this.seed = seed;
    }
    heightAt(wx, wz) {
        const e = fbm2(wx * 0.008, wz * 0.008, this.seed, 5);
        const h = Math.floor(SEA_LEVEL - 6 + Math.pow(e, 1.6) * 60);
        return Math.max(1, Math.min(CHUNK_Y - 12, h));
    }
    biomeAt(wx, wz, height) {
        // Large-scale biome regions
        const temp = fbm2(wx * 0.0004 + 1000, wz * 0.0004, this.seed + 7, 4);
        const moist = fbm2(wx * 0.0004, wz * 0.0004 + 1000, this.seed + 13, 4);
        // Small-scale variation (adds biome patches)
        const detail = fbm2(wx * 0.008 + 500, wz * 0.008, this.seed + 19, 3);
        const variation = fbm2(wx * 0.006, wz * 0.006 + 500, this.seed + 23, 3);
        // Blend: large scale dominates, small scale adds patches
        const finalTemp = temp * 0.7 + detail * 0.3;
        const finalMoist = moist * 0.7 + variation * 0.3;
        return selectBiome(finalTemp, finalMoist, height, SEA_LEVEL);
    }
    generate(chunk) {
        const baseX = chunk.cx * CHUNK_X;
        const baseZ = chunk.cz * CHUNK_Z;
        for (let lx = 0; lx < CHUNK_X; lx++) {
            for (let lz = 0; lz < CHUNK_Z; lz++) {
                const wx = baseX + lx;
                const wz = baseZ + lz;
                const h = this.heightAt(wx, wz);
                const biome = this.biomeAt(wx, wz, h);
                const data = biomeData(biome);
                for (let y = 0; y <= h; y++) {
                    let id = BlockId.Stone;
                    if (y === 0)
                        id = BlockId.Bedrock;
                    else if (y === h)
                        id = data.surface;
                    else if (y > h - data.subDepth)
                        id = data.subSurface;
                    else
                        id = this.oreAt(wx, y, wz);
                    chunk.set(lx, y, lz, id);
                }
                if (h < SEA_LEVEL) {
                    for (let y = h + 1; y <= SEA_LEVEL; y++)
                        chunk.set(lx, y, lz, BlockId.Water);
                }
                this.maybeTree(chunk, lx, lz, wx, wz, h, data, biome);
            }
        }
        this.generateStructures(chunk);
        chunk.dirty = true;
    }
    oreAt(wx, y, wz) {
        const r = hashFloat(hash3(wx, y, wz, this.seed ^ 0x515));
        if (y < 16 && r < 0.008)
            return BlockId.DiamondOre;
        if (y < 32 && r < 0.01)
            return BlockId.GoldOre;
        if (y < 48 && r >= 0.01 && r < 0.03)
            return BlockId.IronOre;
        if (y < 64 && r >= 0.03 && r < 0.06)
            return BlockId.CoalOre;
        if (y < 48 && r >= 0.06 && r < 0.07)
            return BlockId.LapisOre;
        if (y < 16 && r >= 0.07 && r < 0.075)
            return BlockId.RedstoneOre;
        return BlockId.Stone;
    }
    maybeTree(chunk, lx, lz, wx, wz, h, data, biome) {
        if (!data.treeType || data.treeChance <= 0 || h < SEA_LEVEL)
            return;
        if (lx < 2 || lx > CHUNK_X - 3 || lz < 2 || lz > CHUNK_Z - 3)
            return;
        if (hashFloat(hash2(wx, wz, this.seed ^ 0x7ee)) > data.treeChance)
            return;
        const treeType = data.treeType;
        let trunk = 4 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xaa)) * 3);
        let logBlock = BlockId.Log;
        let leafBlock = BlockId.Leaves;
        let leafRadius = 2;
        let leafStartOffset = -1;
        let leafEndOffset = 1;
        switch (treeType) {
            case 'oak':
                break;
            case 'birch':
                logBlock = BlockId.BirchLog;
                leafBlock = BlockId.BirchLeaves;
                trunk = 5 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xcc)) * 2);
                break;
            case 'spruce':
                logBlock = BlockId.SpruceLog;
                leafBlock = BlockId.SpruceLeaves;
                trunk = 6 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xdd)) * 3);
                leafRadius = 1;
                leafStartOffset = -2;
                leafEndOffset = 0;
                break;
            case 'tallSpruce':
                logBlock = BlockId.SpruceLog;
                leafBlock = BlockId.SpruceLeaves;
                trunk = 10 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xee)) * 4);
                leafRadius = 1;
                leafStartOffset = -3;
                leafEndOffset = 0;
                break;
            case 'darkOak':
                logBlock = BlockId.DarkOakLog;
                leafBlock = BlockId.DarkLeaves;
                trunk = 5 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xbb)) * 3);
                leafRadius = 2;
                break;
            case 'cherry':
                logBlock = BlockId.CherryLog;
                leafBlock = BlockId.CherryLeaves;
                trunk = 5 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xff)) * 2);
                leafRadius = 3;
                leafStartOffset = -2;
                leafEndOffset = 1;
                break;
            case 'acacia':
                logBlock = BlockId.AcaciaLog;
                leafBlock = BlockId.AcaciaLeaves;
                trunk = 5 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0x11)) * 2);
                leafRadius = 3;
                leafStartOffset = 0;
                leafEndOffset = 1;
                break;
            case 'jungle':
                trunk = 6 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0x22)) * 3);
                leafRadius = 2;
                break;
            case 'mangrove':
                logBlock = BlockId.MangroveLog;
                leafBlock = BlockId.MangroveLeaves;
                trunk = 4 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0x33)) * 2);
                leafRadius = 3;
                break;
            case 'bamboo':
                logBlock = BlockId.BambooBlock;
                leafBlock = null;
                trunk = 8 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0x44)) * 5);
                break;
        }
        const topY = h + trunk;
        if (topY + 2 >= CHUNK_Y)
            return;
        if (leafBlock) {
            for (let dy = leafStartOffset; dy <= leafEndOffset; dy++) {
                const ly = topY - 1 + dy;
                const rad = dy === leafEndOffset ? Math.max(1, leafRadius - 1) : leafRadius;
                for (let dx = -rad; dx <= rad; dx++) {
                    for (let dz = -rad; dz <= rad; dz++) {
                        if (Math.abs(dx) === rad && Math.abs(dz) === rad)
                            continue;
                        if (lx + dx >= 0 && lx + dx < CHUNK_X && lz + dz >= 0 && lz + dz < CHUNK_Z)
                            chunk.set(lx + dx, ly, lz + dz, leafBlock);
                    }
                }
            }
        }
        for (let y = h + 1; y <= topY; y++)
            chunk.set(lx, y, lz, logBlock);
        if (treeType === 'mangrove') {
            for (let dx = -2; dx <= 2; dx++) {
                for (let dz = -2; dz <= 2; dz++) {
                    if (dx === 0 && dz === 0)
                        continue;
                    if (Math.abs(dx) === 2 && Math.abs(dz) === 2)
                        continue;
                    if (lx + dx >= 0 && lx + dx < CHUNK_X && lz + dz >= 0 && lz + dz < CHUNK_Z) {
                        const rootH = 1 + Math.floor(Math.abs(hashFloat(hash3(wx + dx, y, wz + dz, this.seed ^ 0x55))) * 2);
                        for (let ry = 1; ry <= rootH; ry++) {
                            if (h - ry >= 0)
                                chunk.set(lx + dx, h - ry, lz + dz, BlockId.MangroveLog);
                        }
                    }
                }
            }
        }
    }
    generateStructures(chunk) {
        const cx = chunk.cx;
        const cz = chunk.cz;
        const h = hashFloat(hash2(cx, cz, this.seed ^ 0x9a1));
        if (h >= 1 / 64)
            return;
        // Skip if a nearby chunk already has a village (prevent overlap)
        for (let dx = -3; dx <= 3; dx++) {
            for (let dz = -3; dz <= 3; dz++) {
                if (dx === 0 && dz === 0)
                    continue;
                if (hashFloat(hash2(cx + dx, cz + dz, this.seed ^ 0x9a1)) < 1 / 64)
                    return;
            }
        }
        const baseX = cx * CHUNK_X;
        const baseZ = cz * CHUNK_Z;
        const centerWX = baseX + 8;
        const centerWZ = baseZ + 8;
        const centerH = this.heightAt(centerWX, centerWZ);
        if (centerH <= SEA_LEVEL)
            return;
        // Place well at center
        this.placeWell(chunk, 8, centerH, 8);
        const numBuildings = 3 + Math.floor(hashFloat(hash2(cx, cz, this.seed ^ 0x9b2)) * 3);
        const buildings = [];
        for (let i = 0; i < numBuildings; i++) {
            const angle = hashFloat(hash2(cx, cz, this.seed + i * 31)) * Math.PI * 2;
            const dist = 5 + hashFloat(hash2(cx, cz, this.seed + i * 37)) * 4;
            const bw = 6 + Math.floor(hashFloat(hash2(cx, cz, this.seed + i * 41)) * 3);
            const bd = 6 + Math.floor(hashFloat(hash2(cx, cz, this.seed + i * 43)) * 3);
            const bh = 5;
            const bx = Math.round(8 + Math.cos(angle) * dist);
            const bz = Math.round(8 + Math.sin(angle) * dist);
            // Skip if out of chunk or overlaps center well
            if (bx - 1 < 0 || bx + bw + 1 > CHUNK_X || bz - 1 < 0 || bz + bd + 1 > CHUNK_Z)
                continue;
            if (Math.abs(bx + bw / 2 - 8) < 3 && Math.abs(bz + bd / 2 - 8) < 3)
                continue;
            // Skip if overlaps another building
            let overlap = false;
            for (const b of buildings) {
                if (bx < b.x + b.w + 1 && bx + bw + 1 > b.x && bz < b.z + b.d + 1 && bz + bd + 1 > b.z) {
                    overlap = true;
                    break;
                }
            }
            if (overlap)
                continue;
            const surfaceH = this.heightAt(baseX + bx, baseZ + bz);
            if (surfaceH <= SEA_LEVEL)
                continue;
            buildings.push({ x: bx, z: bz, w: bw, d: bd, h: bh, surfaceH });
        }
        for (const b of buildings) {
            this.placeBuilding(chunk, b.x, b.z, b.w, b.d, b.h, b.surfaceH, centerWX, centerWZ);
        }
        for (const b of buildings) {
            this.placePath(chunk, Math.floor(b.x + b.w / 2), Math.floor(b.z + b.d / 2), 8, 8);
        }
    }
    placeBuilding(chunk, lx, lz, w, d, h, surfaceH, centerWX, centerWZ) {
        const baseX = chunk.cx * CHUNK_X;
        const baseZ = chunk.cz * CHUNK_Z;
        // Floor
        for (let x = lx; x < lx + w; x++) {
            for (let z = lz; z < lz + d; z++) {
                chunk.set(x, surfaceH, z, BlockId.Plank);
            }
        }
        // Walls (4 sides, skipping interior)
        for (let y = surfaceH + 1; y < surfaceH + h; y++) {
            for (let x = lx; x < lx + w; x++) {
                for (let z = lz; z < lz + d; z++) {
                    const isEdge = x === lx || x === lx + w - 1 || z === lz || z === lz + d - 1;
                    if (!isEdge)
                        continue;
                    const wallBlock = ((x + z + y) % 2 === 0) ? BlockId.Plank : BlockId.Cobblestone;
                    chunk.set(x, y, z, wallBlock);
                }
            }
        }
        // Flat roof
        for (let x = lx; x < lx + w; x++) {
            for (let z = lz; z < lz + d; z++) {
                chunk.set(x, surfaceH + h, z, BlockId.Plank);
            }
        }
        // Job block inside (pick one per building)
        const jobBlocks = [
            BlockId.Lectern, BlockId.SmithingTable, BlockId.BrewingStand,
            BlockId.Barrel, BlockId.Smoker, BlockId.BlastFurnace, BlockId.CraftingTable,
        ];
        const jobIdx = Math.floor(hashFloat(hash2(lx * 31 + lz * 37, surfaceH, this.seed ^ 0x42)) * jobBlocks.length);
        const ix = lx + Math.floor(w / 2);
        const iz = lz + Math.floor(d / 2);
        chunk.set(ix, surfaceH + 1, iz, jobBlocks[jobIdx]);
        // Doorway (1-wide, 2-tall opening facing center)
        const bCX = lx + w / 2;
        const bCZ = lz + d / 2;
        const dx = centerWX - (baseX + bCX);
        const dz = centerWZ - (baseZ + bCZ);
        let doorX, doorZ;
        if (Math.abs(dx) > Math.abs(dz)) {
            // Door on east or west wall
            doorZ = lz + Math.floor(d / 2);
            if (dx > 0) {
                doorX = lx + w - 1;
            } else {
                doorX = lx;
            }
        } else {
            // Door on north or south wall
            doorX = lx + Math.floor(w / 2);
            if (dz > 0) {
                doorZ = lz + d - 1;
            } else {
                doorZ = lz;
            }
        }
        chunk.set(doorX, surfaceH + 1, doorZ, BlockId.Air);
        chunk.set(doorX, surfaceH + 2, doorZ, BlockId.Air);
    }
    placeWell(chunk, lx, h, lz) {
        for (let x = lx - 1; x <= lx + 1; x++) {
            for (let z = lz - 1; z <= lz + 1; z++) {
                chunk.set(x, h, z, BlockId.Cobblestone);
                chunk.set(x, h + 1, z, BlockId.Cobblestone);
                chunk.set(x, h + 2, z, BlockId.Cobblestone);
            }
        }
        // Water in the center
        chunk.set(lx, h + 1, lz, BlockId.Water);
        // Clear interior so you can see the water
        chunk.set(lx, h + 2, lz, BlockId.Air);
    }
    placePath(chunk, x1, z1, x2, z2) {
        let x = x1;
        let z = z1;
        while (x !== x2) {
            if (x >= 0 && x < CHUNK_X && z >= 0 && z < CHUNK_Z) {
                const h = this.heightAt(chunk.cx * CHUNK_X + x, chunk.cz * CHUNK_Z + z);
                if (h > SEA_LEVEL)
                    chunk.set(x, h, z, BlockId.Cobblestone);
            }
            x += x < x2 ? 1 : -1;
        }
        while (z !== z2) {
            if (x >= 0 && x < CHUNK_X && z >= 0 && z < CHUNK_Z) {
                const h = this.heightAt(chunk.cx * CHUNK_X + x, chunk.cz * CHUNK_Z + z);
                if (h > SEA_LEVEL)
                    chunk.set(x, h, z, BlockId.Cobblestone);
            }
            z += z < z2 ? 1 : -1;
        }
    }
}
