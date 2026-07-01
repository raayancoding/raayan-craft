import * as THREE from 'three';
/**
 * Enhanced voxel shader with atmospheric scattering, warm sunlight,
 * and distance haze that matches realistic mountain landscapes.
 */
export function createRaayanMaterial(atlas) {
  return new THREE.ShaderMaterial({
    uniforms: {
      atlas: { value: atlas },
      fogColor: { value: new THREE.Color(0x87ceeb) },
      fogNear: { value: 80 },
      fogFar: { value: 160 },
      sunDir: { value: new THREE.Vector3(0.5, 0.8, 0.3).normalize() },
      sunColor: { value: new THREE.Color(0xffe4b5) },
      ambientColor: { value: new THREE.Color(0x90a0b0) },
      dayFactor: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      attribute vec4 tileRect;
      varying vec2 vUv;
      varying vec4 vRect;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying float vFogDepth;
      void main() {
        vUv = uv;
        vRect = tileRect;
        vNormal = normalize(normalMatrix * normal);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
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
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      uniform vec3 ambientColor;
      uniform float dayFactor;
      varying vec2 vUv;
      varying vec4 vRect;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying float vFogDepth;

      void main() {
        // Texture sampling
        vec2 t = fract(vUv);
        vec2 uv = vRect.xy + t * (vRect.zw - vRect.xy);
        vec4 col = texture2D(atlas, uv);
        if (col.a < 0.5) discard;

        // Sunlight diffuse (warm golden light)
        float NdotL = max(dot(vNormal, sunDir), 0.0);
        // Soften the diffuse with a wrap factor for more natural look
        float diffuse = NdotL * 0.7 + 0.3;

        // Ambient occlusion approximation based on face direction
        float ao = 1.0;
        if (vNormal.y < -0.5) ao = 0.6;        // bottom faces darker
        else if (vNormal.y > 0.5) ao = 1.0;     // top faces brightest
        else if (abs(vNormal.x) > 0.5) ao = 0.8; // side X
        else if (abs(vNormal.z) > 0.5) ao = 0.75; // side Z

        // Combine lighting
        vec3 sunlight = sunColor * diffuse * dayFactor;
        vec3 ambient = ambientColor * (0.55 + 0.45 * dayFactor);
        vec3 light = sunlight + ambient;

        // Apply lighting to block color
        vec3 rgb = col.rgb * light * ao;

        // Height-based atmospheric haze (distant mountains get hazier)
        float heightFade = smoothstep(0.0, 80.0, vWorldPos.y);
        float distFade = smoothstep(fogNear * 0.5, fogFar, vFogDepth);

        // Atmospheric scattering: blend more with sky color at distance
        float haze = distFade * 0.85 + (1.0 - heightFade) * distFade * 0.15;
        rgb = mix(rgb, fogColor, haze);

        // Subtle warm tint near the sun (golden hour effect)
        float sunFacing = max(dot(normalize(vWorldPos - vec3(0.0, 50.0, 0.0)), sunDir), 0.0);
        rgb += sunColor * sunFacing * 0.03 * dayFactor;

        gl_FragColor = vec4(rgb, 1.0);
      }
    `,
  });
}
