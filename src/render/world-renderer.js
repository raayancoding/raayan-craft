import * as THREE from 'three';
import { World } from '../world/world.js';
import { CHUNK_X, CHUNK_Y, CHUNK_Z } from '../world/constants.js';
import { ChunkMeshPool } from './chunk-mesh-pool.js';
/**
 * Builds and tracks one Three mesh per chunk. Greedy meshing runs on a Web
 * Worker pool (off the main thread); results are uploaded as BufferGeometry.
 * A per-chunk token discards stale results when a chunk is re-meshed or unloaded.
 */
export class WorldRenderer {
    scene;
    world;
    registry;
    layout;
    material;
    meshes = new Map();
    tokens = new Map();
    pool = new ChunkMeshPool();
    constructor(scene, world, registry, layout, material) {
        this.scene = scene;
        this.world = world;
        this.registry = registry;
        this.layout = layout;
        this.material = material;
        void this.registry; // opacity/tiles are resolved inside the worker
    }
    key(cx, cz) {
        return `${cx},${cz}`;
    }
    syncAll() {
        this.world.forEachChunk((chunk) => {
            if (!chunk.dirty)
                return;
            this.rebuildChunk(chunk.cx, chunk.cz);
            chunk.dirty = false;
        });
    }
    removeChunk(cx, cz) {
        const k = this.key(cx, cz);
        this.tokens.set(k, (this.tokens.get(k) ?? 0) + 1); // invalidate any in-flight mesh
        const mesh = this.meshes.get(k);
        if (!mesh)
            return;
        this.scene.remove(mesh);
        mesh.geometry.dispose();
        this.meshes.delete(k);
    }
    hasMesh(cx, cz) {
        return this.meshes.has(this.key(cx, cz));
    }
    onBlockChanged(wx, _wy, wz) {
        const cx = World.toChunkCoord(wx);
        const cz = World.toChunkCoord(wz);
        this.rebuildChunk(cx, cz);
        const lx = World.toLocalCoord(wx);
        const lz = World.toLocalCoord(wz);
        if (lx === 0)
            this.rebuildChunk(cx - 1, cz);
        if (lx === CHUNK_X - 1)
            this.rebuildChunk(cx + 1, cz);
        if (lz === 0)
            this.rebuildChunk(cx, cz - 1);
        if (lz === CHUNK_Z - 1)
            this.rebuildChunk(cx, cz + 1);
    }
    /** Assemble the chunk's padded block volume and request an off-thread mesh. */
    rebuildChunk(cx, cz) {
        if (!this.world.hasChunk(cx, cz))
            return;
        const k = this.key(cx, cz);
        const token = (this.tokens.get(k) ?? 0) + 1;
        this.tokens.set(k, token);
        const W = CHUNK_X + 2;
        const D = CHUNK_Z + 2;
        const padded = new Uint16Array(W * CHUNK_Y * D);
        const baseX = cx * CHUNK_X;
        const baseZ = cz * CHUNK_Z;
        for (let y = 0; y < CHUNK_Y; y++) {
            for (let z = -1; z <= CHUNK_Z; z++) {
                for (let x = -1; x <= CHUNK_X; x++) {
                    padded[x + 1 + (z + 1) * W + y * W * D] = this.world.getBlock(baseX + x, y, baseZ + z);
                }
            }
        }
        this.pool.request({ cx, cz, cols: this.layout.cols, rows: this.layout.rows, dimX: CHUNK_X, dimY: CHUNK_Y, dimZ: CHUNK_Z, padded }, (r) => this.onMeshed(r, token));
    }
    onMeshed(r, token) {
        const k = this.key(r.cx, r.cz);
        if (this.tokens.get(k) !== token)
            return; // stale (re-meshed or unloaded)
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(r.positions, 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(r.normals, 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(r.uvs, 2));
        geo.setAttribute('tileRect', new THREE.BufferAttribute(r.tiles, 4));
        geo.setIndex(new THREE.BufferAttribute(r.indices, 1));
        geo.computeBoundingSphere(); // enables Three's per-mesh frustum culling
        const existing = this.meshes.get(k);
        if (!existing) {
            const mesh = new THREE.Mesh(geo, this.material);
            mesh.position.set(r.cx * CHUNK_X, 0, r.cz * CHUNK_Z);
            this.meshes.set(k, mesh);
            this.scene.add(mesh);
        }
        else {
            existing.geometry.dispose();
            existing.geometry = geo;
        }
    }
}
