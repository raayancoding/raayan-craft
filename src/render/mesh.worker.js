/// <reference lib="webworker" />
import { greedyMeshChunk } from './greedy-mesher.js';
import { registry } from '../world/block.js';
import { AtlasLayout } from './atlas-layout.js';
const ctx = self;
ctx.onmessage = (e) => {
    const { id, cx, cz, cols, rows, dimX, dimY, dimZ, padded } = e.data;
    const layout = new AtlasLayout(cols, rows);
    const W = dimX + 2;
    const D = dimZ + 2;
    const getBlock = (x, y, z) => {
        if (y < 0 || y >= dimY)
            return 0; // air above/below the world
        return padded[x + 1 + (z + 1) * W + y * W * D];
    };
    const m = greedyMeshChunk(getBlock, registry, layout, { x: dimX, y: dimY, z: dimZ });
    const positions = new Float32Array(m.positions);
    const normals = new Float32Array(m.normals);
    const uvs = new Float32Array(m.uvs);
    const tiles = new Float32Array(m.tiles);
    const indices = new Uint32Array(m.indices);
    const result = { id, cx, cz, positions, normals, uvs, tiles, indices };
    ctx.postMessage(result, [positions.buffer, normals.buffer, uvs.buffer, tiles.buffer, indices.buffer]);
};
