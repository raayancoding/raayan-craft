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
        // Use very low frequency noise for large biomes (approx 800-1200 blocks across)
        const temp = fbm2(wx * 0.001 + 1000, wz * 0.001, this.seed + 7, 4);
        const moist = fbm2(wx * 0.001, wz * 0.001 + 1000, this.seed + 13, 4);
        return selectBiome(temp, moist, height, SEA_LEVEL);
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
        if (data.treeChance <= 0 || h < SEA_LEVEL)
            return;
        if (lx < 2 || lx > CHUNK_X - 3 || lz < 2 || lz > CHUNK_Z - 3)
            return;
        if (hashFloat(hash2(wx, wz, this.seed ^ 0x7ee)) > data.treeChance)
            return;
        let trunk = 4 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xaa)) * 3);
        let logBlock = BlockId.Log;
        let leafBlock = BlockId.Leaves;
        if (biome === Biome.Tundra) {
            trunk = 2;
            leafBlock = BlockId.Leaves;
        }
        else if (biome === Biome.DarkForest) {
            trunk = 5 + Math.floor(hashFloat(hash2(wx, wz, this.seed ^ 0xbb)) * 3);
            logBlock = BlockId.DarkOakLog;
            leafBlock = BlockId.DarkLeaves;
        }
        const topY = h + trunk;
        if (topY + 2 >= CHUNK_Y)
            return;
        for (let dy = -1; dy <= 1; dy++) {
            const ly = topY - 1 + dy;
            const rad = dy === 1 ? 1 : 2;
            for (let dx = -rad; dx <= rad; dx++) {
                for (let dz = -rad; dz <= rad; dz++) {
                    if (Math.abs(dx) === rad && Math.abs(dz) === rad)
                        continue;
                    if (lx + dx >= 0 && lx + dx < CHUNK_X && lz + dz >= 0 && lz + dz < CHUNK_Z)
                        chunk.set(lx + dx, ly, lz + dz, leafBlock);
                }
            }
        }
        for (let y = h + 1; y <= topY; y++)
            chunk.set(lx, y, lz, logBlock);
    }
}
