import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
/** Owns the Three.js renderer, scene, and camera, plus resize handling. */
export class Renderer {
    scene = new THREE.Scene();
    camera;
    renderer;
    constructor(canvas) {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.scene.background = new THREE.Color(0x87ceeb);
        // Fog tuned to the render distance so distant chunks fade into the sky.
        this.scene.fog = new THREE.Fog(0x87ceeb, 70, 120);
        this.camera = new THREE.PerspectiveCamera(CONFIG.FOV, window.innerWidth / window.innerHeight, CONFIG.NEAR, CONFIG.FAR);
        this.camera.position.set(8, 20, 24);
        const sun = new THREE.DirectionalLight(0xffffff, 1.6);
        sun.position.set(0.5, 1, 0.3);
        this.scene.add(sun);
        this.scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        this.resize();
        window.addEventListener('resize', this.resize);
    }
    resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        this.renderer.setSize(w, h, false);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
    };
    render() {
        this.renderer.render(this.scene, this.camera);
    }
}
