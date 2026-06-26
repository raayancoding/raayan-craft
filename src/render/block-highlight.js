import * as THREE from 'three';
/** A thin wireframe box drawn around the currently-targeted block. */
export class BlockHighlight {
    mesh;
    constructor(scene) {
        const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.002, 1.002, 1.002));
        const mat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4 });
        this.mesh = new THREE.LineSegments(geo, mat);
        this.mesh.visible = false;
        this.mesh.renderOrder = 1;
        scene.add(this.mesh);
    }
    update(hit) {
        if (!hit) {
            this.mesh.visible = false;
            return;
        }
        this.mesh.visible = true;
        this.mesh.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
    }
}
