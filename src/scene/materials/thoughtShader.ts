
export const thoughtVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDirection;
  varying float vModeStrength;

  uniform float uRadius;
  uniform float uModeHeight;

  void main() {
    vec4 viewPosition =
      modelViewMatrix * vec4(position, 1.0);

    vNormal = normalize(normalMatrix * normal);

    vViewDirection = normalize(-viewPosition.xyz);

    // Measure the local deformation of the sphere.
    vModeStrength = clamp(
      (length(position) - uRadius) / uModeHeight,
      0.0,
      1.0
    );

    gl_Position = projectionMatrix * viewPosition;
  }
`;

export const thoughtFragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDirection;
  varying float vModeStrength;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewDirection);

    // A soft luminous boundary.
    float fresnel = pow(
      1.0 - abs(dot(normal, viewDirection)),
      2.5
    );

    // Concentrations of intensity corresponding
    // to the same modes found in Extension.
    float intensity = pow(vModeStrength, 1.3);

    vec3 baseColour = vec3(0.19, 0.12, 0.42);
    vec3 glowColour = vec3(0.55, 0.38, 0.95);
    vec3 modeColour = vec3(0.87, 0.76, 1.0);

    vec3 colour = mix(
      baseColour,
      glowColour,
      fresnel
    );

    colour = mix(
      colour,
      modeColour,
      intensity
    );

    float opacity =
      0.08 +
      fresnel * 0.42 +
      intensity * 0.65;

    gl_FragColor = vec4(
      colour,
      clamp(opacity, 0.0, 0.9)
    );
  }
`;
