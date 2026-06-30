import * as THREE from 'three';

/**
 * First-person tool animation that shows a tool swinging
 * when the player is mining or attacking.
 */
export class ToolAnimation {
    container;
    swingTime = 0;
    isSwinging = false;
    swingSpeed = 8;
    swingAngle = 0.6;

    constructor(camera) {
        this.container = new THREE.Group();
        this.container.position.set(0.45, -0.35, -0.55);
        this.container.rotation.order = 'YXZ';
        camera.add(this.container);

        // Create a simple pickaxe-like tool
        const handleGeo = new THREE.CylinderGeometry(0.015, 0.02, 0.35, 6);
        const handleMat = new THREE.MeshLambertMaterial({ color: 0x6e4a2a });
        const handle = new THREE.Mesh(handleGeo, handleMat);
        handle.rotation.z = -0.3;

        const headGeo = new THREE.BoxGeometry(0.2, 0.025, 0.03);
        const headMat = new THREE.MeshLambertMaterial({ color: 0xaaaaaa });
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.set(0.06, 0.18, 0);

        this.container.add(handle);
        this.container.add(head);
        this.container.rotation.x = -0.3;
    }

    startSwing() {
        if (!this.isSwinging) {
            this.isSwinging = true;
            this.swingTime = 0;
        }
    }

    update(dt) {
        if (this.isSwinging) {
            this.swingTime += dt * this.swingSpeed;
            this.container.rotation.x = -0.3 + Math.sin(this.swingTime) * this.swingAngle;
            if (this.swingTime > Math.PI * 2) {
                this.isSwinging = false;
                this.swingTime = 0;
                this.container.rotation.x = -0.3;
            }
        }
    }

    setVisible(visible) {
        this.container.visible = visible;
    }
}
