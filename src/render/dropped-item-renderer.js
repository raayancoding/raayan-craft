import * as THREE from 'three';
import { TILE_PAINTERS } from './texture-atlas.js';
const materialCache = new Map();
function tileMaterial(tile) {
    const cached = materialCache.get(tile);
    if (cached)
        return cached;
    const size = 16;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx)
        throw new Error('2D canvas context unavailable');
    ctx.imageSmoothingEnabled = false;
    TILE_PAINTERS[tile](ctx, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshLambertMaterial({ map: tex, transparent: true });
    materialCache.set(tile, mat);
    return mat;
}
/** Renders dropped items as small spinning, bobbing textured cubes. */
export class DroppedItemRenderer {
    scene;
    registry;
    meshes = new Map();
    geo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    constructor(scene, registry) {
        this.scene = scene;
        this.registry = registry;
    }
    sync(items) {
        const seen = new Set();
        for (const d of items) {
            seen.add(d.id);
            let mesh = this.meshes.get(d.id);
            if (!mesh) {
                mesh = new THREE.Mesh(this.geo, tileMaterial(this.registry.def(d.item).tile));
                this.meshes.set(d.id, mesh);
                this.scene.add(mesh);
            }
            const bob = Math.sin(d.age * 2) * 0.08;
            mesh.position.set(d.x, d.y + 0.18 + bob, d.z);
            mesh.rotation.y = d.age * 1.5;
        }
        for (const [id, mesh] of this.meshes) {
            if (!seen.has(id)) {
                this.scene.remove(mesh);
                this.meshes.delete(id);
            }
        }
    }
}
