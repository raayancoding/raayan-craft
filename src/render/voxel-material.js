import * as THREE from 'three';
/**
 * Material for greedy-meshed chunks. Each vertex carries a `tileRect` (atlas
 * sub-rect) and a tile-unit UV; the shader fract-tiles the atlas tile across
 * merged quads, applies classic per-face voxel shading, and linear fog.
 */
export function createVoxelMaterial(atlas) {
    return new THREE.ShaderMaterial({
        uniforms: {
            atlas: { value: atlas },
            fogColor: { value: new THREE.Color(0x87ceeb) },
            fogNear: { value: 70 },
            fogFar: { value: 120 },
        },
        vertexShader: /* glsl */ `
      attribute vec4 tileRect;
      varying vec2 vUv;
      varying vec4 vRect;
      varying vec3 vNormal;
      varying float vFogDepth;
      void main() {
        vUv = uv;
        vRect = tileRect;
        vNormal = normal;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
        fragmentShader: /* glsl */ `
      uniform sampler2D atlas;
      uniform vec3 fogColor;
      uniform float fogNear;
      uniform float fogFar;
      varying vec2 vUv;
      varying vec4 vRect;
      varying vec3 vNormal;
      varying float vFogDepth;
      void main() {
        vec2 t = fract(vUv);
        vec2 uv = vRect.xy + t * (vRect.zw - vRect.xy);
        vec4 col = texture2D(atlas, uv);
        if (col.a < 0.5) discard;
        float shade = 0.65;
        if (vNormal.y > 0.5) shade = 1.0;
        else if (vNormal.y < -0.5) shade = 0.5;
        else if (abs(vNormal.x) > 0.5) shade = 0.82;
        vec3 rgb = col.rgb * shade;
        float fog = smoothstep(fogNear, fogFar, vFogDepth);
        gl_FragColor = vec4(mix(rgb, fogColor, fog), 1.0);
      }
    `,
    });
}
