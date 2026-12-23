export const PORTAL_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;

  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    vec2 p = uv * 2.0 - 1.0;
    float pointerDist = length(p - uPointer * 0.45);
    float ripple = exp(-pointerDist * 2.2) * 0.14;

    float wave = sin(p.x * 2.2 + uTime * 0.65) * cos(p.y * 1.9 - uTime * 0.48) * 0.16;
    float swell = sin(length(p) * 3.1 - uTime * 0.8 + uScroll * 2.4) * 0.08;

    float elevation = (wave + swell + ripple) * (1.0 - uScroll * 0.35);
    pos.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const PORTAL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uLight;

  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    vec2 ptrOffset = uPointer * 0.18;
    vec2 q = p + ptrOffset;

    float t = uTime * 0.38;
    float w1 = sin(q.x * 2.4 + t + cos(q.y * 2.0 - t * 0.7) * 1.35);
    float w2 = cos(q.y * 2.9 - t * 0.85 + sin(q.x * 2.6 + t * 0.45) * 1.15);
    float flow = 0.5 + 0.5 * sin((w1 + w2) * 1.08 + length(q) * 1.75 - uScroll * 2.6);

    float ridge = pow(clamp(1.0 - abs(q.y - 0.18 * w1 + 0.06 * uPointer.y), 0.0, 1.0), 3.4);
    float elevGlow = smoothstep(-0.12, 0.24, vElevation);
    float sheen = smoothstep(0.32, 0.96, flow);

    // Dark theme palette: deep midnight obsidian -> cobalt -> crisp ice rim
    vec3 darkDeep = vec3(0.024, 0.055, 0.165);
    vec3 darkMid  = vec3(0.086, 0.305, 0.865);
    vec3 darkHi   = vec3(0.560, 0.785, 1.000);

    // Light theme palette: cobalt -> clear azure -> luminous mist
    vec3 lightDeep = vec3(0.090, 0.265, 0.775);
    vec3 lightMid  = vec3(0.240, 0.520, 0.975);
    vec3 lightHi   = vec3(0.865, 0.935, 1.000);

    vec3 cDeep = mix(darkDeep, lightDeep, uLight);
    vec3 cMid  = mix(darkMid,  lightMid,  uLight);
    vec3 cHi   = mix(darkHi,   lightHi,   uLight);

    vec3 color = mix(cDeep, cMid, sheen);
    color = mix(color, cHi, clamp(ridge * 0.58 + elevGlow * 0.26, 0.0, 0.88));

    float edgeFade = 1.0 - smoothstep(0.55, 1.55, length(vUv - 0.5) * 1.48);
    color *= mix(0.76, 1.0, edgeFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;
