import * as THREE from 'three';
import { CONFIG } from '../core/config.js';
/** Owns the Three.js renderer, scene, and camera, plus resize handling. */
export class Renderer {
    scene = new THREE.Scene();
    camera;
    renderer;
    sunMesh;
    sunGlow;
    hemisphereLight;
    dirLight;
    ambientLight;
    constructor(canvas) {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        this.scene.background = new THREE.Color(0x87ceeb);
        this.scene.fog = new THREE.Fog(0x87ceeb, 80, 160);
        this.camera = new THREE.PerspectiveCamera(CONFIG.FOV, window.innerWidth / window.innerHeight, CONFIG.NEAR, CONFIG.FAR);
        this.camera.position.set(8, 20, 24);
        // Directional sunlight (warm golden)
        this.dirLight = new THREE.DirectionalLight(0xffe4b5, 2.0);
        this.dirLight.position.set(50, 80, 30);
        this.scene.add(this.dirLight);
        // Hemisphere light (sky blue top, warm ground bounce)
        this.hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x8b6914, 0.6);
        this.scene.add(this.hemisphereLight);
        // Ambient fill
        this.ambientLight = new THREE.AmbientLight(0x404050, 0.3);
        this.scene.add(this.ambientLight);
        // Sun sprite (visible bright disc)
        this.createSun();
        this.resize();
        window.addEventListener('resize', this.resize);
    }
    createSun() {
        // Sun disc
        const sunGeo = new THREE.PlaneGeometry(8, 8);
        const sunMat = new THREE.MeshBasicMaterial({
            color: 0xfff8e0,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 1.0,
            depthWrite: false,
        });
        this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
        this.sunMesh.renderOrder = 999;
        this.scene.add(this.sunMesh);
        // Sun glow (larger, softer)
        const glowGeo = new THREE.PlaneGeometry(24, 24);
        const glowMat = new THREE.MeshBasicMaterial({
            color: 0xffe8a0,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.25,
            depthWrite: false,
        });
        this.sunGlow = new THREE.Mesh(glowGeo, glowMat);
        this.sunGlow.renderOrder = 998;
        this.scene.add(this.sunGlow);
    }
    updateSun(dayTime) {
        // dayTime 0..1, sun arc: rises at 0.2, highest at 0.5, sets at 0.8
        const angle = (dayTime - 0.25) * Math.PI * 2;
        const sunX = Math.cos(angle) * 200;
        const sunY = Math.sin(angle) * 200;
        const sunZ = 50;
        this.sunMesh.position.set(sunX, sunY, sunZ);
        this.sunGlow.position.set(sunX, sunY, sunZ);
        // Make sun face the camera
        this.sunMesh.lookAt(this.camera.position);
        this.sunGlow.lookAt(this.camera.position);
        // Hide sun below horizon
        const visible = sunY > -20;
        this.sunMesh.visible = visible;
        this.sunGlow.visible = visible;
        // Sun brightness based on height
        const heightFactor = Math.max(0, Math.min(1, (sunY + 20) / 100));
        this.sunMesh.material.opacity = heightFactor;
        this.sunGlow.material.opacity = heightFactor * 0.25;
        // Update directional light position to match sun
        this.dirLight.position.set(sunX * 0.3, Math.max(10, sunY * 0.3), sunZ * 0.3);
    }
    updateSky(dayTime, isNight) {
        // Sky gradient colors
        const dayTopR = 0x3a, dayTopG = 0x7a, dayTopB = 0xc8;
        const dayBotR = 0x87, dayBotG = 0xce, dayBotB = 0xeb;
        const sunsetR = 0xff, sunsetG = 0x77, sunsetB = 0x22;
        const nightR = 0x02, nightG = 0x02, nightB = 0x08;
        let skyR, skyG, skyB;
        if (isNight) {
            skyR = nightR; skyG = nightG; skyB = nightB;
        }
        else if (dayTime > 0.70 && dayTime < 0.85) {
            // Sunset
            const t = (dayTime - 0.70) / 0.15;
            skyR = dayBotR + (sunsetR - dayBotR) * t;
            skyG = dayBotG + (sunsetG - dayBotG) * t;
            skyB = dayBotB + (sunsetB - dayBotB) * t;
        }
        else if (dayTime >= 0.85 || dayTime < 0.05) {
            // Night
            skyR = nightR; skyG = nightG; skyB = nightB;
        }
        else if (dayTime >= 0.05 && dayTime < 0.15) {
            // Sunrise
            const t = (dayTime - 0.05) / 0.10;
            skyR = sunsetR + (dayBotR - sunsetR) * t;
            skyG = sunsetG + (dayBotG - sunsetG) * t;
            skyB = sunsetB + (dayBotB - sunsetB) * t;
        }
        else {
            skyR = dayBotR; skyG = dayBotG; skyB = dayBotB;
        }
        this.scene.background.setRGB(skyR / 255, skyG / 255, skyB / 255);
        this.scene.fog.color.setRGB(skyR / 255, skyG / 255, skyB / 255);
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
