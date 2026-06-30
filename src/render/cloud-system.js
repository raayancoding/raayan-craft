import * as THREE from 'three';
import { CHUNK_X, CHUNK_Z } from '../world/constants.js';
import { SEA_LEVEL } from '../worldgen/terrain.js';
import { fbm2 } from '../worldgen/noise.js';

/**
 * Procedural cloud layer that renders as a semi-transparent plane
 * above the world. Clouds drift slowly and cast shadows.
 */
export class CloudSystem {
    mesh;
    seed;
    cloudHeight = SEA_LEVEL + 35;
    cloudScale = 0.015;
    density = 0.42;
    speed = 0.3; // blocks per second drift
    offset = 0;

    constructor(scene, seed) {
        this.seed = seed;
        const size = 256;
        const segments = 128;
        const geo = new THREE.PlaneGeometry(size, size, segments, segments);
        geo.rotateX(-Math.PI / 2);

        // We'll use a custom shader material for procedural cloud alpha
        const mat = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            uniforms: {
                uTime: { value: 0 },
                uSeed: { value: seed },
                uScale: { value: this.cloudScale },
                uDensity: { value: this.density },
                uCloudColor: { value: new THREE.Color(1, 1, 1) },
            },
            vertexShader: /* glsl */ `
                varying vec2 vWorldXZ;
                void main() {
                    vec4 wp = modelMatrix * vec4(position, 1.0);
                    vWorldXZ = wp.xz;
                    gl_Position = projectionMatrix * viewMatrix * wp;
                }
            `,
            fragmentShader: /* glsl */ `
                uniform float uTime;
                uniform float uSeed;
                uniform float uScale;
                uniform float uDensity;
                uniform vec3 uCloudColor;
                varying vec2 vWorldXZ;

                // Simple hash-based noise (same as game's value noise)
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
                float fbm(vec2 p) {
                    float v = 0.0;
                    float a = 0.5;
                    for (int i = 0; i < 5; i++) {
                        v += a * noise(p);
                        p *= 2.0;
                        a *= 0.5;
                    }
                    return v;
                }

                void main() {
                    vec2 uv = (vWorldXZ + uTime * 8.0) * uScale;
                    float n = fbm(uv + uSeed * 0.1);
                    float cloud = smoothstep(uDensity - 0.1, uDensity + 0.15, n);
                    if (cloud < 0.01) discard;
                    gl_FragColor = vec4(uCloudColor, cloud * 0.75);
                }
            `,
        });

        this.mesh = new THREE.Mesh(geo, mat);
        this.mesh.position.y = this.cloudHeight;
        this.mesh.renderOrder = -1;
        scene.add(this.mesh);
    }

    update(dt) {
        this.offset += this.speed * dt;
        this.mesh.material.uniforms.uTime.value = this.offset;
    }
}
