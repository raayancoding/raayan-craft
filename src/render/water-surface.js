import * as THREE from 'three';
import { SEA_LEVEL } from '../worldgen/terrain.js';
import { CHUNK_X, CHUNK_Z } from '../world/constants.js';

/**
 * Renders a semi-transparent water surface plane at sea level.
 * The plane follows the player and has a gentle wave animation.
 */
export class WaterSurface {
    mesh;
    material;

    constructor(scene) {
        const size = 512;
        const geo = new THREE.PlaneGeometry(size, size);
        geo.rotateX(-Math.PI / 2);

        this.material = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            uniforms: {
                uTime: { value: 0 },
                uWaterColor: { value: new THREE.Color(0.22, 0.48, 0.83) },
                uFogColor: { value: new THREE.Color(0.53, 0.81, 0.92) },
                uFogNear: { value: 60 },
                uFogFar: { value: 110 },
            },
            vertexShader: /* glsl */ `
                varying vec2 vWorldXZ;
                varying float vFogDepth;
                void main() {
                    vec4 mv = modelViewMatrix * vec4(position, 1.0);
                    vWorldXZ = (modelMatrix * vec4(position, 1.0)).xz;
                    vFogDepth = -mv.z;
                    gl_Position = projectionMatrix * mv;
                }
            `,
            fragmentShader: /* glsl */ `
                uniform float uTime;
                uniform vec3 uWaterColor;
                uniform vec3 uFogColor;
                uniform float uFogNear;
                uniform float uFogFar;
                varying vec2 vWorldXZ;
                varying float vFogDepth;

                float hash21(vec2 p) {
                    p = fract(p * vec2(123.34, 456.21));
                    p += dot(p, p + 45.32);
                    return fract(p.x * p.y);
                }
                float noise(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    f = f * f * (3.0 - 2.0 * f);
                    float a = hash21(i);
                    float b = hash21(i + vec2(1, 0));
                    float c = hash21(i + vec2(0, 1));
                    float d = hash21(i + vec2(1, 1));
                    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
                }

                void main() {
                    // Gentle wave pattern
                    float wave1 = noise(vWorldXZ * 0.05 + uTime * 0.3) * 0.08;
                    float wave2 = noise(vWorldXZ * 0.1 - uTime * 0.2) * 0.04;
                    float wave = wave1 + wave2;

                    vec3 col = uWaterColor + vec3(wave * 0.5, wave * 0.3, wave * 0.6);
                    float alpha = 0.6 + wave * 0.2;

                    // Fog
                    float fog = smoothstep(uFogNear, uFogFar, vFogDepth);
                    col = mix(col, uFogColor, fog);
                    alpha = mix(alpha, 0.0, fog);

                    gl_FragColor = vec4(col, alpha);
                }
            `,
        });

        this.mesh = new THREE.Mesh(geo, this.material);
        this.mesh.position.y = SEA_LEVEL + 0.4;
        this.mesh.renderOrder = 1;
        scene.add(this.mesh);
    }

    update(dt, playerX, playerZ) {
        this.mesh.position.x = playerX;
        this.mesh.position.z = playerZ;
        this.material.uniforms.uTime.value += dt;
    }
}
