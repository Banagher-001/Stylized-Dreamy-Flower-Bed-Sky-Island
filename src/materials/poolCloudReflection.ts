/** Two banks of reflected sky. The bank axes are fixed to the courtyard, not the camera. */
export const poolCloudReflectionGLSL = /* glsl */`
  uniform vec2 uPoolRearCloud;
  uniform vec2 uPoolNearCloud;
  // Height, drift frequency, displacement and tilt response.
  uniform vec4 uPoolCloudMotion;
  uniform vec3 uPoolCloudBody;
  uniform vec3 uPoolCloudEdge;

  float cloudLobe(vec2 p, vec2 center, vec2 radii, float slope) {
    vec2 q = p - center;
    q.y -= slope * q.x;
    return length(q / radii);
  }

  float rearCloudContour(vec2 p) {
    float d = cloudLobe(p, vec2(-.36, -.09), vec2(.71, .36), .13);
    d = min(d, cloudLobe(p, vec2(.12, .08), vec2(.58, .51), .36));
    d = min(d, cloudLobe(p, vec2(.53, .25), vec2(.38, .38), -.13));
    d = min(d, cloudLobe(p, vec2(-.52, .20), vec2(.22, .19), .07));
    return min(d, cloudLobe(p, vec2(.34, .62), vec2(.17, .10), .42));
  }

  float nearCloudContour(vec2 p) {
    float d = cloudLobe(p, vec2(-1.26, -.56), vec2(.30, .56), .94);
    d = min(d, cloudLobe(p, vec2(-.87, -.04), vec2(.46, .31), .40));
    d = min(d, cloudLobe(p, vec2(-.39, .12), vec2(.39, .25), .03));
    d = min(d, cloudLobe(p, vec2(.26, .09), vec2(.67, .26), -.34));
    d = min(d, cloudLobe(p, vec2(.94, -.26), vec2(.61, .42), -.31));
    d = min(d, cloudLobe(p, vec2(1.39, -.62), vec2(.42, .33), -.83));
    return min(d, cloudLobe(p, vec2(-.12, -.31), vec2(.205, .109), .28));
  }

  // Frayed edges and sky holes move at different scales from the broad cloud mass.
  vec2 cloudOpacityAndBody(vec2 p, float aa, bool rear) {
    if (abs(p.x) > 2.1 || abs(p.y) > 1.45) return vec2(0.);
    vec2 curl = vec2(artNoise(p * 4.3 + vec2(2.4, 7.1)),
                     artNoise(p * 5.2 + vec2(9.2, 1.8))) - .5;
    vec2 shaped = p + curl * .29;
    float contour = rear ? rearCloudContour(shaped) : nearCloudContour(shaped);
    float wisps = artNoise(p * vec2(13.3, 16.4) + vec2(8.4, 3.1));
    float flecks = artNoise(p * vec2(29.7, 34.6) + vec2(1.8, 4.9));
    float cut = contour + (wisps - .5) * .72 + (flecks - .5) * .58;
    float opacity = 1. - smoothstep(.91 - aa, 1.04 + aa, cut);
    float holes = smoothstep(.72, .87, flecks) * smoothstep(.44, .95, contour);
    float body = smoothstep(.08, .58, 1. - cut + (wisps - .4) * .40);
    return vec2(opacity * (1. - holes), .30 + .70 * body);
  }

  vec4 samplePoolClouds(vec2 surface, vec3 incident, vec2 tilt, vec2 wind, float aa) {
    vec2 wave = tilt * uPoolCloudMotion.w;
    vec3 direction = reflect(incident, normalize(vec3(wave.x, 1., wave.y)));
    if (direction.y <= .05) return vec4(0.);
    vec2 sky = surface + direction.xz * (uPoolCloudMotion.x / direction.y);
    float phase = uPoolTime * uPoolCloudMotion.y;
    vec2 drift = wind * uPoolCloudMotion.z * sin(phase);
    vec2 rear = cloudOpacityAndBody(poolSkyAxes(sky - drift) - uPoolRearCloud, aa, true);
    vec2 near = cloudOpacityAndBody(poolSkyAxes(sky - drift * .68) - uPoolNearCloud, aa, false);
    return vec4(rear.x, near.x, rear.y, near.y);
  }
`;
