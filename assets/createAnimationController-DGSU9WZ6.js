import{A as e,An as t,E as n,F as r,G as i,H as a,I as o,J as s,L as c,Mn as l,Pn as u,Qt as d,R as f,Sn as p,T as m,X as h,Y as g,Z as _,_ as v,_n as y,a as b,at as x,b as S,cn as C,dn as w,dt as T,en as E,et as D,f as O,fn as k,ft as A,gn as j,hn as M,i as ee,jn as N,k as te,mn as ne,nt as re,o as P,ot as ie,q as ae,r as oe,st as se,u as ce,un as le,ut as ue,w as de,z as fe}from"./three-core-DkJsz2fd.js";import{t as pe}from"./three-renderer-DxSVbYM0.js";var F={grassBase:`#C9E16B`,grassLight:`#DBED87`,grassDark:`#A4C556`,stoneLight:`#FFF1CB`,stoneSide:`#E7D6B9`,stoneShade:`#42687A`,treeShadow:`#107A55`,waterBase:`#B8D7E5`,waterShade:`#86AFC8`,waterDeep:`#356A91`,highlight:`#F8FCED`,flower:`#DDA2F1`,flowerLight:`#FFE2F8`,flowerShade:`#BC86BF`,flowerCenter:`#F2E4B0`,grassBlade:`#96B852`,grassBladeLight:`#C7DB79`,plantStem:`#7DA35B`,plantShade:`#266E53`},me={paper:`#F7F7EF`,ink:`#2E4336`,muted:`#58664F`,rule:`#DDE2D1`,surface:`#FFFFFF`};F.grassBase,F.stoneLight,F.stoneShade,F.treeShadow,F.waterBase,F.flower;var he=new URL(`courtyard-motion-7fR7fsF8.mp4`,import.meta.url).href,ge=new URL(`courtyard-keyframe-00-Dnvt_afN.png`,import.meta.url).href,_e=new URL(`courtyard-keyframe-03-BpIvPl5V.png`,import.meta.url).href,ve=new URL(`signal-garden-CbiDrnMk.webp`,import.meta.url).href,ye=new URL(`liquid-form-Yl5oqdSL.webp`,import.meta.url).href,I={camera:{position:[4.5,23,16],target:[0,.45,0],viewHeight:11.3,near:.1,far:100},ground:{size:40}},be={defaultMode:`pixel`,maxDevicePixelRatio:2},L={sun:{position:[10.7,11,-3.35],intensity:1},fill:{intensity:.75},shadows:{enabled:!0,mapSize:2048,extent:8,near:.5,far:32,bias:-1e-4,normalBias:.012,radius:1},treeShadows:{enabled:!0,edgeNoiseScale:3.6,edgeNoiseAmount:.56,edgeSoftness:.018,patches:[{center:[-4.04,-6.57],radius:[1.77,.93],rotation:.01},{center:[-2.41,-5.86],radius:[1.73,.44],rotation:-.2},{center:[-4.93,-5.06],radius:[.67,.37],rotation:-.71},{center:[-6.29,-3.27],radius:[.17,.36],rotation:-.59},{center:[-1.87,-7.98],radius:[1.85,1.31],rotation:-.27},{center:[.91,-7.19],radius:[.4,1.41],rotation:.14},{center:[1.54,-6.02],radius:[.22,.52],rotation:.49},{center:[.1,-5.65],radius:[.15,.43],rotation:-.73},{center:[.48,-6.2],radius:[.54,.13],rotation:.25},{center:[1.65,-6.76],radius:[.29,.74],rotation:-.62},{center:[-2.4,-5.21],radius:[.34,.72],rotation:-.81},{center:[-4.09,-5.06],radius:[.68,.23],rotation:.16},{center:[-5.61,-.12],radius:[.99,1.81],rotation:-.73},{center:[-4.98,.9],radius:[1.22,.9],rotation:.32},{center:[-4.49,-.6],radius:[.75,.41],rotation:-.82},{center:[-4.51,2.72],radius:[1.54,2.13],rotation:.23},{center:[-6.72,2.88],radius:[2.5,4.35],rotation:-.85},{center:[-3.7,5.52],radius:[1.19,2.34],rotation:-.01},{center:[-1.96,4.4],radius:[1.3,.94],rotation:-.71},{center:[-.2,3.7],radius:[1.65,.74],rotation:.18},{center:[1.59,3.16],radius:[.93,.41],rotation:-.54},{center:[-.44,5.49],radius:[1.79,.64],rotation:-.59},{center:[-.13,7.15],radius:[2.23,1.4],rotation:-.01},{center:[-2.04,7.18],radius:[.82,1.79],rotation:.14},{center:[2.12,-3.15],radius:[1.29,.82],rotation:-.38},{center:[3.15,-1.56],radius:[1.09,1.18],rotation:.09},{center:[2.5,-4.24],radius:[.19,1],rotation:.09},{center:[6.14,.27],radius:[.55,.37],rotation:.02},{center:[2.09,-4.77],radius:[.21,.47],rotation:-.92},{center:[2.56,-2.34],radius:[.37,1.03],rotation:.34},{center:[6.77,.48],radius:[.57,.38],rotation:-.67},{center:[6.52,-.26],radius:[.22,.36],rotation:.11},{center:[3.76,-.52],radius:[.46,.28],rotation:.22},{center:[3.48,-.25],radius:[.35,.21],rotation:-.88},{center:[1.72,3.32],radius:[.59,.25],rotation:.11},{center:[-2.94,6.1],radius:[.41,.89],rotation:-.24},{center:[-.2,4.54],radius:[.82,.25],rotation:.95},{center:[-10.59,-3.95],radius:[2.42,2.42],rotation:.46},{center:[-8.88,-.54],radius:[1.71,.86],rotation:-.48},{center:[-8.44,8.37],radius:[2.45,1.66],rotation:.14},{center:[6.39,-7.9],radius:[2.26,1.38],rotation:-.78},{center:[5.6,-6.36],radius:[.71,.6],rotation:.3},{center:[10.46,2.32],radius:[2.76,2.18],rotation:-.05},{center:[8.58,5.57],radius:[1.95,1.33],rotation:.58}]}};function xe(){let e=new Uint8Array(262144).fill(255),t=32/512;for(let{center:[n,r],radius:[i,a],rotation:o}of L.treeShadows.patches){let s=Math.cos(o),c=Math.sin(o),l=2*Math.max(i,a),u=e=>Math.max(0,Math.min(512,Math.round(e/t+256))),d=u(n+l),f=u(r+l);for(let o=u(r-l);o<f;o++){let f=(o+.5-256)*t-r;for(let r=u(n-l);r<d;r++){let l=(r+.5-256)*t-n,u=(s*l+c*f)/i,d=(s*f-c*l)/a,p=o*512+r;e[p]=Math.min(e[p],Math.round(Math.sqrt(u*u+d*d)*127.5))}}}let n=new S(e,512,512,E);return n.name=`courtyard-canopy-distance`,n.minFilter=n.magFilter=a,n.needsUpdate=!0,n}var R={seed:82026,enabled:!0,wind:{direction:[1,.32],grassAngle:8*Math.PI/180,flowerAngle:6*Math.PI/180,gapAngle:2.5*Math.PI/180,periods:[5.8,4.4],gustPeriod:16},canopy:{period:10.5,secondaryPeriod:12,displacement:.045,holeShade:.025},petals:{enabled:!1,capacity:8,period:11,lifetime:6,drift:.16,minHeight:.07,maxHeight:.65}};function Se(e){return{enabled:e.get(`env`)!==`off`&&R.enabled,wind:e.get(`wind`)!==`off`,canopy:e.get(`canopy`)!==`off`,petals:e.get(`petals`)===`on`||R.petals.enabled}}var Ce={bevel:.028,cornerCut:.042,colorVariation:.045,joints:{width:.038,recess:.045},wall:{bodyBlocks:3,capBlocks:2}},z={seed:52026,enabled:!0,rootHeight:.003,ground:{enabled:!0,macroScale:.48,macroStrength:.39,detailScale:17,detailStrength:.012,detailDensity:.16,quietCenter:[0,-5.4],quietRadius:[.54,.51],pavingReserve:{x:[3.905,6.755],z:[.805,1.955]}},grass:{count:210,pavingTufts:[{center:[-.773,-.078],height:.076},{center:[-.745075,.004656],height:.064},{center:[-.375382,.001139],height:.07},{center:[-.002447,-.311354],height:.061},{center:[.734412,-.003957],height:.068}],minHeight:.065,maxHeight:.14,clearance:.06,gapWidthScale:.6},flowers:{count:117,minHeight:.1,maxHeight:.15,minDiameter:.084,maxDiameter:.16,clusters:[{center:[-4.2,-1.2],radius:.62},{center:[-1,-4.66],radius:.58},{center:[.86,-3.1],radius:.55},{center:[-.12,-4.82],radius:.58},{center:[-.5,3.5],radius:.6},{center:[5.31,3.77],radius:.62},{center:[1.55,4],radius:.58},{center:[-3.1,.2],radius:.48},{center:[-6.39,-4.22],radius:.55},{center:[-2.9,-2.12],radius:.52},{center:[-3.45,.32],radius:.48},{center:[4.15,2.3],radius:.5}]},treeDetail:{enabled:!0,branchScale:1.86,leafScale:25,edgeBreakup:.43,gapStrength:1}},B={enabled:!0,seed:62026,initialTime:2,maxFrameDelta:.05,colors:{base:`#BED4DF`,deep:`#245B80`,shade:`#7FA3BF`,highlight:`#F2FAFC`,jet:`#82B0D1`},surface:{flowSpeed:.055,reflectionThreshold:.65,waveSpeed:.45,waveStrength:.24},jet:{emitterHeight:1.18,radius:.18,stemRadius:.055,pulse:.025},drops:{capacity:32,period:2,gravity:3,minVerticalSpeed:.7,maxVerticalSpeed:.9,minHorizontalSpeed:.95,maxHorizontalSpeed:1.1,minRadius:.014,maxRadius:.024},ripples:{capacity:8,lifetime:.65,speed:.3,strength:.58}};function we(e={}){let t={...Se(new URLSearchParams),...e};return{options:t,canopyField:xe(),time:{value:B.initialTime},wind:{value:t.enabled&&t.wind?1:0},canopy:{value:t.enabled&&t.canopy?1:0}}}function Te(e,t){let n=Math.sin(e*12.9898+t*78.233+R.seed)*43758.5453;return e*.42+t*.29+(n-Math.floor(n)-.5)*.42}var Ee=Math.hypot(...R.wind.direction),De=[R.wind.direction[0]/Ee,R.wind.direction[1]/Ee],Oe=e=>e.toFixed(10),ke=`
  uniform float uEnvironmentTime;
  uniform float uEnvironmentWind;
  attribute vec3 windRoot;
  attribute vec4 windShape; // height, maximum angle, position phase, rigid head
  const vec2 windDirection = vec2(${De.map(Oe).join(`,`)});
  float plantWindAngle(vec4 shape) {
    float gust = 0.68 + 0.32 * sin(6.28318530718 * uEnvironmentTime / ${Oe(R.wind.gustPeriod)} + shape.z * 0.23);
    return shape.y * gust * (0.78 * sin(6.28318530718 * uEnvironmentTime / ${Oe(R.wind.periods[0])} + shape.z)
      + 0.22 * sin(6.28318530718 * uEnvironmentTime / ${Oe(R.wind.periods[1])} + shape.z * 1.3));
  }
  vec3 rotatePlantWind(vec3 v, float angle) {
    float along = dot(v.xz, windDirection);
    float a2 = angle * angle;
    float c = 1.0 - a2 * (0.5 - a2 / 24.0 + a2 * a2 / 720.0);
    float s = angle * (1.0 - a2 / 6.0 + a2 * a2 / 120.0);
    vec2 horizontal = v.xz + windDirection * (along * (c - 1.0) + v.y * s);
    return vec3(horizontal.x, v.y * c - along * s, horizontal.y);
  }
  vec3 bendPlantWind(vec3 rest, vec3 root, vec4 shape) {
    float height = shape.x;
    float y = shape.w > 0.5 ? height : clamp(rest.y - root.y, 0.0, height);
    float turn = plantWindAngle(shape) * y / height;
    float t2 = turn * turn;
    // Angles are bounded to 8 degrees. These forms remain precise near still poses.
    float sinc = 1.0 - t2 / 6.0 + t2 * t2 / 120.0;
    float cosc = turn * (0.5 - t2 / 24.0 + t2 * t2 / 720.0);
    vec3 center = root + vec3(windDirection.x * y * cosc, y * sinc, windDirection.y * y * cosc);
    return center + rotatePlantWind(rest - root - vec3(0.0, y, 0.0), turn);
  }
  vec3 bendPlantWindNormal(vec3 rest, vec3 root, vec4 shape, vec3 normal) {
    float angle = plantWindAngle(shape);
    float y = shape.w > 0.5 ? shape.x : clamp(rest.y - root.y, 0.0, shape.x);
    // Inverse-transpose of the arc deformation, then rotate into its tangent.
    if (shape.w < 0.5) normal.y /= 1.0 - angle / shape.x * dot((rest - root).xz, windDirection);
    return rotatePlantWind(normal, angle * y / shape.x);
  }
`,Ae=`
  uniform float uEnvironmentTime;
  uniform float uEnvironmentCanopy;
  float environmentCanopyWave(vec2 p) {
    float gust = 0.68 + 0.32 * sin(6.28318530718 * uEnvironmentTime / ${Oe(R.wind.gustPeriod)} + dot(p, vec2(0.06, 0.04)));
    return uEnvironmentCanopy * gust * (
      0.76 * sin(6.28318530718 * uEnvironmentTime / ${Oe(R.canopy.period)} + dot(p, vec2(0.35, 0.11)))
      + 0.24 * sin(6.28318530718 * uEnvironmentTime / ${Oe(R.canopy.secondaryPeriod)} + dot(p, vec2(-0.12, 0.42))));
  }
`;function je(e,t,n){e.uniforms.uEnvironmentTime=n.time,e.uniforms.uEnvironmentWind=n.wind,e.uniforms.uEnvironmentCanopy=n.canopy,t&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${ke}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        #ifdef USE_INSTANCING
          if (uEnvironmentWind > 0.5) {
            mat3 windMatrix = mat3(instanceMatrix);
            vec3 windNormal = windMatrix * (objectNormal / vec3(dot(windMatrix[0], windMatrix[0]), dot(windMatrix[1], windMatrix[1]), dot(windMatrix[2], windMatrix[2])));
            windNormal = bendPlantWindNormal((instanceMatrix * vec4(position, 1.0)).xyz, windRoot, windShape, windNormal);
            objectNormal = vec3(dot(windMatrix[0], windNormal), dot(windMatrix[1], windNormal), dot(windMatrix[2], windNormal));
          }
        #endif
      `).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          if (uEnvironmentWind > 0.5) {
            mat3 windMatrix = mat3(instanceMatrix);
            vec3 windRest = (instanceMatrix * vec4(transformed, 1.0)).xyz;
            vec3 windDelta = bendPlantWind(windRest, windRoot, windShape) - windRest;
            transformed += vec3(dot(windMatrix[0], windDelta) / dot(windMatrix[0], windMatrix[0]),
              dot(windMatrix[1], windDelta) / dot(windMatrix[1], windMatrix[1]),
              dot(windMatrix[2], windDelta) / dot(windMatrix[2], windMatrix[2]));
          }
        #endif
      `)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Ae}`)}function Me(e,t,n={}){let r=new D,i=e===`foliage`||e===`flower`;r.name=`courtyard-${e}`,r.userData.artSurface=e;let a=t?.options.enabled;return r.customProgramCacheKey=()=>`courtyard-art-${e}-v4${t?`-canopy`:``}${a?`-wind`:``}`,r.onBeforeCompile=r=>{let o=L.treeShadows,s=z.ground,c=z.treeDetail;Object.assign(r.uniforms,{uArtSunAmount:{value:L.sun.intensity},uArtFillAmount:{value:L.fill.intensity},uArtStoneVariation:{value:Ce.colorVariation},uArtGrass:{value:new O(F.grassBase)},uArtGrassLight:{value:new O(F.grassLight)},uArtGrassDark:{value:new O(F.grassDark)},uArtGrassShadow:{value:new O(F.treeShadow)},uArtStoneTop:{value:new O(n.top??F.stoneLight)},uArtStoneSide:{value:new O(n.side??F.stoneSide)},uArtStoneShade:{value:new O(n.shade??F.stoneShade)},uArtWater:{value:new O(F.waterBase)},uArtWaterShade:{value:new O(F.waterShade)},uArtPlantShade:{value:new O(F.plantShade)},uArtFlowerShade:{value:new O(F.flowerShade)},uArtFlowerCenter:{value:new O(F.flowerCenter)},uArtGroundEnabled:{value:+!!s.enabled},uArtGroundScales:{value:new l(s.macroScale,s.macroStrength,s.detailScale,s.detailStrength)},uArtGroundDensity:{value:s.detailDensity},uArtQuietRegion:{value:new l(s.quietCenter[0],s.quietCenter[1],s.quietRadius[0],s.quietRadius[1])},uArtTreeDetailEnabled:{value:+!!c.enabled},uArtTreeDetail:{value:new l(c.branchScale,c.leafScale,c.edgeBreakup,c.gapStrength)},uArtTreesEnabled:{value:t&&o.enabled?1:0},uArtTreeNoiseScale:{value:o.edgeNoiseScale},uArtTreeNoiseAmount:{value:o.edgeNoiseAmount},uArtTreeSoftness:{value:o.edgeSoftness},uArtCanopy:{value:t?.canopyField??null}}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vArtWorldPosition;
        ${e===`stone`?`attribute float stoneTint; varying float vArtStoneTint;`:``}
        ${i?`attribute float plantPart; attribute float plantHeight; varying float vArtPlantPart; varying float vArtPlantHeight;`:``}
      `).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        vec4 artPosition = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          artPosition = batchingMatrix * artPosition;
        #endif
        #ifdef USE_INSTANCING
          artPosition = instanceMatrix * artPosition;
        #endif
        vArtWorldPosition = (modelMatrix * artPosition).xyz;
        ${e===`stone`?`vArtStoneTint = stoneTint;`:``}
        ${i?`vArtPlantPart = plantPart; vArtPlantHeight = plantHeight;`:``}
      `);let u=`
      varying vec3 vArtWorldPosition;
      ${e===`stone`?`varying float vArtStoneTint; uniform float uArtStoneVariation;`:``}
      ${i?`varying float vArtPlantPart; varying float vArtPlantHeight;`:``}
      uniform float uArtSunAmount;
      uniform float uArtFillAmount;
      uniform vec3 uArtGrass;
      uniform vec3 uArtGrassLight;
      uniform vec3 uArtGrassDark;
      uniform vec3 uArtGrassShadow;
      uniform vec3 uArtStoneTop;
      uniform vec3 uArtStoneSide;
      uniform vec3 uArtStoneShade;
      uniform vec3 uArtWater;
      uniform vec3 uArtWaterShade;
      uniform vec3 uArtPlantShade;
      uniform vec3 uArtFlowerShade;
      uniform vec3 uArtFlowerCenter;
      uniform float uArtGroundEnabled;
      uniform vec4 uArtGroundScales;
      uniform float uArtGroundDensity;
      uniform vec4 uArtQuietRegion;
      uniform float uArtTreeDetailEnabled;
      uniform vec4 uArtTreeDetail;
      uniform float uArtTreesEnabled;
      uniform float uArtTreeNoiseScale;
      uniform float uArtTreeNoiseAmount;
      uniform float uArtTreeSoftness;
      uniform sampler2D uArtCanopy;

      float artHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float artNoise(vec2 p) {
        vec2 cell = floor(p);
        vec2 f = fract(p);
        vec2 t = f * f * (3.0 - 2.0 * f);
        return mix(mix(artHash(cell), artHash(cell + vec2(1.0, 0.0)), t.x),
                   mix(artHash(cell + vec2(0.0, 1.0)), artHash(cell + vec2(1.0)), t.x), t.y);
      }
      float artCanopy(vec2 position) {
        if (uArtTreesEnabled < .5) return 0.;
        float wave = ${a?`environmentCanopyWave(position)`:`0.0`};
        vec2 p = position + vec2(1., .32) * wave * ${R.canopy.displacement};
        vec2 bend = vec2(artNoise(p * 2.65), artNoise(p * 2.32 + vec2(8.2, 2.1))) - .5;
        vec2 canopyUV = p + bend * .43;
        float d = texture2D(uArtCanopy, canopyUV / ${32 .toFixed(1)} + .5).r * 2.;
        if (d > 1.75) return 0.;
        float branches = artNoise(p * uArtTreeDetail.x + vec2(8.3, 3.7));
        float twigs = artNoise(p * uArtTreeNoiseScale);
        float leaves = artNoise(p * 9.7 + vec2(3.2, 2.4));
        float tips = artNoise(p * uArtTreeDetail.y + vec2(5.3, 4.1));
        float split = (branches - .5) * uArtTreeDetail.z + (twigs - .5) * uArtTreeNoiseAmount;
        float fine = artNoise(p * 43. + vec2(6., 8.));
        float fringe = (leaves - .5) * .415 + (tips - .5) * .41 + (fine - .5) * .19;
        float edge = d + (split + fringe) * uArtTreeDetailEnabled;
        float body = 1. - smoothstep(1. - uArtTreeSoftness, 1. + uArtTreeSoftness, edge);
        float shafts = smoothstep(.70, .78, branches * .5 + twigs * .25 + leaves * .25);
        float glints = smoothstep(.72, .81, tips * .66 + leaves * .34) * smoothstep(.47, .92, edge);
        float sunspots = smoothstep(.80, .86, fine * .61 + leaves * .39) * smoothstep(.26, .81, edge);
        float holes = max(max(shafts, glints), sunspots) * uArtTreeDetail.w * uArtTreeDetailEnabled;
        return body * (1. - holes * (1. - ${R.canopy.holeShade} * (.5 + .5 * wave)));
      }
    `,d={ground:`
        float daylight = clamp(uArtSunAmount * 0.8 + uArtFillAmount * 0.2, 0.0, 1.0);
        vec3 sunlitGrass = mix(uArtGrassDark, uArtGrass, daylight);
        vec2 groundPosition = vArtWorldPosition.xz;
        float quiet = 1.0 - smoothstep(0.7, 1.2, length((groundPosition - uArtQuietRegion.xy) / uArtQuietRegion.zw));
        float macro = artNoise(groundPosition * uArtGroundScales.x + vec2(4.2, 7.3));
        vec3 groundVariation = mix(uArtGrassDark, uArtGrassLight, smoothstep(0.18, 0.86, macro));
        sunlitGrass = mix(sunlitGrass, groundVariation, uArtGroundScales.y * (1.0 - quiet * 0.65) * uArtGroundEnabled);
        vec2 detailCell = floor(groundPosition * uArtGroundScales.z);
        float speckle = step(1.0 - uArtGroundDensity, artHash(detailCell)) * (artHash(detailCell + vec2(3.2, 9.1)) * 2.0 - 1.0);
        sunlitGrass *= 1.0 + speckle * uArtGroundScales.w * (1.0 - quiet * 0.85) * uArtGroundEnabled;
        float fringeLight = artNoise(groundPosition * 1.42 + vec2(19.1, 3.2));
        float leafShade = artCanopy(groundPosition);
        float occlusion = max(1.0 - getShadowMask(), leafShade);
        outgoingLight = mix(sunlitGrass, uArtGrassShadow * (.83 + .34 * fringeLight), occlusion);
      `,stone:`
        vec3 worldNormal = inverseTransformDirection(normal, viewMatrix);
        float sunFacing = 0.0;
        #if NUM_DIR_LIGHTS > 0
          sunFacing = max(dot(normal, directionalLights[0].direction), 0.0);
        #endif
        float sunAmount = clamp(uArtSunAmount, 0.0, 1.0);
        float fillAmount = clamp(uArtFillAmount, 0.0, 1.0);
        vec3 coolFace = uArtStoneShade * mix(0.72, 1.0, fillAmount);
        vec3 sideFace = mix(coolFace, uArtStoneSide, smoothstep(0.02, 0.56, sunFacing) * sunAmount);
        vec3 topFace = mix(uArtStoneSide, uArtStoneTop, sunAmount);
        vec3 litStone = mix(sideFace, topFace, smoothstep(0.65, 0.95, worldNormal.y));
        vec3 shadedStone = mix(coolFace, litStone, 0.038 * fillAmount);
        float exposure = getShadowMask();
        ${t?`// Project the same canopy onto the wall and low paving, leaving the tall caps sunlit.
        if (vArtWorldPosition.y < .9) {
          vec2 ground = vArtWorldPosition.xz - vArtWorldPosition.y * vec2(${L.sun.position[0]}, ${L.sun.position[2]}) / ${L.sun.position[1].toFixed(1)};
          exposure *= 1. - artCanopy(ground);
        }`:``}
        outgoingLight = mix(shadedStone, litStone, exposure);
        // Subtle mineral planes on the uprights break up the large shaded faces.
        if (vArtWorldPosition.y > .78) {
          vec2 rock = vec2(vArtWorldPosition.x + vArtWorldPosition.z * .61, vArtWorldPosition.y);
          float facet = artNoise(rock * 3.1 + vec2(5., 2.));
          float fleck = artNoise(rock * 19.);
          float face = smoothstep(.53, .56, facet + (fleck - .5) * .055);
          float chip = smoothstep(.86, .91, fleck) * smoothstep(.45, .72, facet);
          float side = 1. - smoothstep(.52, .93, worldNormal.y);
          outgoingLight *= 1. + ((face - .47) * .15 + chip * .14) * side;
        }
        outgoingLight *= 1.0 + vArtStoneTint * uArtStoneVariation;
        #ifdef USE_COLOR
          outgoingLight *= diffuseColor.rgb;
        #endif
      `,water:`
        outgoingLight = mix(uArtWaterShade, uArtWater, getShadowMask());
      `,foliage:`
        float plantOcclusion = max(1.0 - getShadowMask(), artCanopy(vArtWorldPosition.xz));
        vec3 litPlant = diffuseColor.rgb * mix(0.93, 1.0, clamp(vArtPlantHeight, 0.0, 1.0));
        outgoingLight = mix(litPlant, uArtPlantShade, plantOcclusion);
      `,flower:`
        float flowerOcclusion = max(1.0 - getShadowMask(), artCanopy(vArtWorldPosition.xz));
        vec3 litFlower = mix(diffuseColor.rgb, uArtFlowerCenter, vArtPlantPart);
        vec3 shadedFlower = mix(uArtFlowerShade, uArtFlowerCenter * 0.65, vArtPlantPart);
        outgoingLight = mix(litFlower, shadedFlower, flowerOcclusion);
      `};r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>\n${u}`).replace(`#include <shadowmap_pars_fragment>`,`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace(`#include <opaque_fragment>`,`${d[e]}\n#include <opaque_fragment>`),a&&je(r,i,t)},r}function Ne(e){return Me(`ground`,e)}var V={fountain:{position:[.12,0,0],rotationY:-.29,baseRadius:2.76,baseHeight:.12,outerRadius:2.65,innerRadius:2.28,rimHeight:.46,waterHeight:.32,pedestalFootSize:.9,pedestalFootHeight:.12,pedestalSize:.64,pedestalHeight:.62,pedestalCapSize:.82,pedestalCapHeight:.1},columnShape:{baseWidth:1.04,baseDepth:1.08},columns:[{name:`columnUpperLeft`,position:[-2.34,0,-2.9],rotationY:0},{name:`columnRight`,position:[4.41,0,-1],rotationY:0},{name:`columnLower`,position:[2.96,0,5.09],rotationY:0}],wall:{position:[-4.25,0,2.25],rotationY:-.5,length:4.1,depth:.38,height:.55,baseHeight:.12,baseDepth:.62,capHeight:.1,capDepth:.48,endSize:.64,endHeight:.25},path:{position:[5.33,0,1.38],rotationY:-.16,stones:[{id:`A`,center:[-1.055,-.355],width:.34,depth:.33,rotationDegrees:12,cuts:[.073,.019,.053,.025],profile:{exposedHeight:.085,embeddedDepth:.014,bevel:.011,chipVertex:7,chipSize:.062}},{id:`B`,center:[-1.111,.205],width:.66,depth:.44,rotationDegrees:-7,cuts:[.025,.064,.036,.049],profile:{exposedHeight:.093,embeddedDepth:.016,bevel:.014,chipVertex:5,chipSize:.079}},{id:`C`,center:[-.465,-.275],width:.45,depth:.33,rotationDegrees:-9,cuts:[.058,.021,.047,.032],profile:{exposedHeight:.078,embeddedDepth:.017,bevel:.009,chipVertex:0,chipSize:.035}},{id:`D`,center:[-.381,.305],width:.59,depth:.43,rotationDegrees:6,cuts:[.033,.055,.023,.071],profile:{exposedHeight:.096,embeddedDepth:.015,bevel:.013,chipVertex:5,chipSize:.044}},{id:`E`,center:[.207,-.014],width:.31,depth:.69,rotationDegrees:-16,cuts:[.028,.068,.015,.053],profile:{exposedHeight:.088,embeddedDepth:.014,bevel:.01,chipVertex:1,chipSize:.061}},{id:`F`,center:[.765,-.259],width:.51,depth:.32,rotationDegrees:10,cuts:[.066,.022,.055,.031],profile:{exposedHeight:.076,embeddedDepth:.018,bevel:.008,chipVertex:2,chipSize:.027}},{id:`G`,center:[.659,.279],width:.53,depth:.4,rotationDegrees:-9,cuts:[.019,.059,.041,.072],profile:{exposedHeight:.09,embeddedDepth:.015,bevel:.012,chipVertex:4,chipSize:.049}},{id:`H`,center:[1.237,.17],width:.43,depth:.41,rotationDegrees:8,cuts:[.053,.028,.073,.021],profile:{exposedHeight:.084,embeddedDepth:.015,bevel:.011,chipVertex:3,chipSize:.075}}]}},Pe={base:`#94AE55`,light:`#B4CD6A`,edge:`#5C7746`},Fe={A:{anchor:[-.044,-.053],lobes:[{outline:[[-.061,.025],[-.053,-.015],[-.039,-.039],[-.018,-.034],[-.006,-.056],[.045,-.062],[.078,-.048],[.072,-.023],[.096,-.003],[.084,.025],[.048,.034],[.033,.059],[.003,.052],[-.012,.071],[-.046,.056]],peak:[.018,.008],rise:.016,rim:.0045},{outline:[[.074,.034],[.091,.008],[.114,.013],[.132,.023],[.126,.049],[.104,.054],[.08,.049]],peak:[.102,.031],rise:.011,rim:.004},{outline:[[.042,.066],[.057,.052],[.076,.054],[.081,.069],[.068,.075],[.048,.074]],peak:[.061,.064],rise:.009,rim:.003}]},C:{anchor:[-.024,-.051],lobes:[{outline:[[-.156,-.024],[-.122,-.065],[-.056,-.076],[-.012,-.049],[.047,-.086],[.109,-.068],[.137,-.024],[.122,.005],[.156,.032],[.109,.086],[.037,.073],[-.009,.046],[-.075,.084],[-.128,.062]],peak:[-.019,-.008],rise:.011,rim:.004},{outline:[[.084,-.062],[.122,-.081],[.156,-.065],[.184,-.035],[.178,-.005],[.137,.008],[.097,-.014]],peak:[.134,-.038],rise:.008,rim:.003}]},E:{anchor:[.016,-.205],lobes:[{outline:[[-.085,-.081],[-.047,-.094],[-.025,-.073],[.036,-.086],[.057,-.061],[.045,-.012],[.081,.017],[.061,.061],[.032,.083],[.036,.119],[0,.148],[-.038,.152],[-.064,.115],[-.055,.092],[-.066,.056],[-.104,.015],[-.102,-.025]],peak:[-.013,.027],rise:.015,rim:.0045},{outline:[[-.042,.161],[-.032,.127],[.017,.142],[.055,.171],[.066,.209],[.049,.234],[.008,.242],[-.03,.213],[-.034,.196]],peak:[.013,.194],rise:.01,rim:.0035},{outline:[[-.093,.042],[-.083,.023],[-.061,.021],[-.045,.04],[-.066,.073],[-.089,.067]],peak:[-.07,.046],rise:.009,rim:.003}]},F:{anchor:[.066,-.043],lobes:[{outline:[[-.147,-.039],[-.121,-.072],[-.046,-.081],[.013,-.051],[.072,-.084],[.127,-.048],[.156,-.012],[.127,.018],[.143,.057],[.085,.084],[.023,.063],[-.052,.075],[-.098,.042],[-.14,.024]],peak:[.003,-.003],rise:.0095,rim:.0035}]}},H=1e-7;function Ie(e){let t=[];for(let n of e)t.some(e=>e.distanceToSquared(n)<H*H)||t.push(n);return t}function Le(e,t,n){let r=[],i=[];for(let a of e){let e=[];for(let r=0;r<a.length;r++){let o=a[r],s=a[(r+1)%a.length],c=t.dot(o)-n,l=t.dot(s)-n;if(c<=H&&e.push(o),c<-1e-7&&l>H||c>H&&l<-1e-7){let t=o.clone().lerp(s,c/(c-l));e.push(t),i.push(t)}else Math.abs(c)<=H&&i.push(o)}let o=Ie(e);o.length>=3&&r.push(o)}let a=Ie(i);if(a.length>=3){let e=a.reduce((e,t)=>e.add(t),new N).divideScalar(a.length),n=Math.abs(t.y)<.9?new N(0,1,0):new N(1,0,0),i=t.clone().cross(n).normalize(),o=t.clone().cross(i).normalize();a.sort((t,n)=>{let r=t.clone().sub(e),a=n.clone().sub(e);return Math.atan2(r.dot(o),r.dot(i))-Math.atan2(a.dot(o),a.dot(i))}),r.push(a)}return r}function Re(t,n,r=1){let i=t.getAttribute(`position`),a=Math.sin(n*12.9898+.73)*.65,o=new Float32Array(i.count);for(let e=0;e<i.count;e++)o[e]=(a+Math.sin(i.getX(e)*1.6+i.getZ(e)*2.3+n)*.25)*r;return t.setAttribute(`stoneTint`,new e(o,1)),t}function U(t,n,r){if(t.length<3||n<=0)throw Error(`Stone prism needs a polygon and positive height.`);let i=t.map(([e,t])=>[e,t]);i.reduce((e,t,n)=>{let r=i[(n+1)%i.length];return e+t[0]*r[1]-r[0]*t[1]},0)>0&&(i=i.reverse());let a=n/2,o=i.map(([e,t])=>new N(e,a,t)),s=i.map(([e,t])=>new N(e,-a,t)),c=[o,[...s].reverse()],l=[];for(let e=0;e<i.length;e++){let t=(e+1)%i.length,n=s[e],r=s[t];c.push([n,r,o[t],o[e]]);let a=r.clone().sub(n).cross(new N(0,1,0)).normalize();l.push({normal:a,distance:a.dot(n)})}let u=Math.min(r.bevel,n*.2);for(let e=0;e<l.length;e++){let t=l[e];for(let e of[-1,1]){let n=t.normal.clone().add(new N(0,e,0)),r=(t.distance+a-u)/n.length();c=Le(c,n.normalize(),r)}let n=l[(e+l.length-1)%l.length],i=n.normal.clone().add(t.normal),o=(n.distance+t.distance-r.cornerCut)/i.length();c=Le(c,i.normalize(),o)}if(r.chipSize&&r.chipSize>0){let e=(r.chipCorner??0)%l.length,t=l[(e+l.length-1)%l.length],n=l[e],i=t.normal.clone().add(n.normal).add(new N(0,1,0)),o=(t.distance+n.distance+a-r.chipSize)/i.length();c=Le(c,i.normalize(),o)}let d=[],f=[];for(let e of c){let t=e.reduce((e,t)=>e.add(t),new N).divideScalar(e.length),n=new N;for(let r=0;r<e.length;r++)n.add(e[r].clone().sub(t).cross(e[(r+1)%e.length].clone().sub(t)));if(!(n.lengthSq()<H*H)){n.normalize();for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length];if(!(i.clone().sub(t).cross(a.clone().sub(t)).lengthSq()<H*H))for(let e of[t,i,a])d.push(e.x,e.y,e.z),f.push(n.x,n.y,n.z)}}}let p=new P;return p.setAttribute(`position`,new e(d,3)),p.setAttribute(`normal`,new e(f,3)),Re(p,r.seed,r.tintStrength),p.computeBoundingBox(),p.computeBoundingSphere(),p.userData.stoneSolid=!0,p}function ze(e,t,n,r){let i=e/2,a=n/2;return U([[-i,-a],[-i,a],[i,a],[i,-a]],t,r)}var Be=new O(Pe.base),Ve=new O(Pe.light),He=new O(Pe.edge);function Ue(t,n,r=`top`,i){let a=t.getAttribute(`position`),o=t.getAttribute(`normal`),[s,c]=n.anchor,l=new g;r===`front`&&l.makeRotationX(Math.PI/2),r===`right`&&l.makeRotationZ(-Math.PI/2);let u=new N(0,-1,0).transformDirection(l),f=r===`front`?`z`:r===`right`?`x`:`y`,p=i??(t.boundingBox?.max[f]??0)+1,m=new d(new N,u),h=new N,_=new N,v=new N,y=new N;function b([e,t]){m.origin.set(s+e,p,c+t).applyMatrix4(l);let n,r=0,i=1/0;for(let e=0;e<a.count;e+=3)h.fromBufferAttribute(a,e),_.fromBufferAttribute(a,e+1),v.fromBufferAttribute(a,e+2),m.intersectTriangle(h,_,v,!0,y)&&y.distanceToSquared(m.origin)<i&&(i=y.distanceToSquared(m.origin),(n??=new N).copy(y),r=e);return n?{point:n,normal:new N().fromBufferAttribute(o,r)}:void 0}let x=[],S=[];function C(e,t,n,r,i,a){x.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z),S.push(r.r,r.g,r.b,i.r,i.g,i.b,a.r,a.g,a.b)}for(let e of n.lobes){let t=b(e.peak),n=[...e.outline].reverse().map(b);if(!t||n.some(e=>!e))continue;let r=n.map(e=>e.point),{normal:i}=t,a=i.dot(t.point);if(r.some(e=>Math.abs(i.dot(e)-a)>1e-5))continue;let o=t.point.clone().addScaledVector(i,-.002),s=t.point.clone().addScaledVector(i,e.rise),c=r.map(e=>e.clone().addScaledVector(i,-.002)),l=r.map((t,n)=>t.clone().addScaledVector(i,e.rim+n%3*.001)),u=r.map((e,t)=>Be.clone().lerp(Ve,t%4*.1));for(let e=0;e<r.length;e++){let t=(e+1)%r.length;C(s,l[e],l[t],Ve,u[e],u[t]),C(o,c[t],c[e],He,He,He),C(c[e],c[t],l[t],He,He,u[t]),C(c[e],l[t],l[e],He,u[t],u[e])}}if(!x.length)return;let w=new P;return w.setAttribute(`position`,new e(x,3)),w.setAttribute(`color`,new e(S,3)),w.computeVertexNormals(),w.computeBoundingSphere(),Re(w,19)}function We(e,t){return Me(`stone`,t,e)}function Ge(){return{time:{value:B.initialTime},impacts:{value:Array.from({length:B.ripples.capacity},()=>new l(0,0,0,0))}}}function Ke(e=Ge(),t=`surface`){let n=Me(`water`);n.name=`courtyard-water-${t}`,n.flatShading=t===`jet`,n.userData.waterKind=t,n.customProgramCacheKey=()=>`courtyard-water-${t}-v2`;let r=n.onBeforeCompile.bind(n);return n.onBeforeCompile=(n,i)=>{r(n,i);let a=V.fountain;Object.assign(n.uniforms,{uWaterTime:e.time,uWaterImpacts:e.impacts,uWaterEnabled:{value:+!!B.enabled},uWaterBase:{value:new O(B.colors.base)},uWaterDeep:{value:new O(B.colors.deep)},uWaterShade:{value:new O(B.colors.shade)},uWaterWhite:{value:new O(B.colors.highlight)},uWaterJet:{value:new O(B.colors.jet)},uWaterOrigin:{value:new l(a.position[0],a.position[2],Math.cos(a.rotationY),Math.sin(a.rotationY))},uWaterSurface:{value:new l(B.surface.flowSpeed,B.surface.reflectionThreshold,B.surface.waveSpeed,B.surface.waveStrength)},uWaterRipple:{value:new l(B.ripples.lifetime,B.ripples.speed,B.ripples.strength,a.innerRadius*Math.cos(Math.PI/8))}});let o=`
      uniform float uWaterTime;
      uniform float uWaterEnabled;
      uniform vec4 uWaterImpacts[${B.ripples.capacity}];
      uniform vec3 uWaterBase;
      uniform vec3 uWaterDeep;
      uniform vec3 uWaterShade;
      uniform vec3 uWaterWhite;
      uniform vec3 uWaterJet;
      uniform vec4 uWaterOrigin;
      uniform vec4 uWaterSurface;
      uniform vec4 uWaterRipple;
    `,s=`
      vec2 delta = vArtWorldPosition.xz - uWaterOrigin.xy;
      vec2 p = vec2(uWaterOrigin.z * delta.x - uWaterOrigin.w * delta.y,
                    uWaterOrigin.w * delta.x + uWaterOrigin.z * delta.y);
      float t = uWaterTime;
      vec2 drift = vec2(t * uWaterSurface.x, -t * uWaterSurface.x * 0.5);
      float warp = artNoise(p * 4.7 + vec2(-t * 0.022, t * 0.04));
      float field = artNoise(p * 1.8 + vec2(3.1, 6.4) + drift * 0.6);
      float leftBias = 1.0 - smoothstep(-1.6, 0.8, p.x);
      float brokenEdge = (artNoise(p * 22.0 + drift * 2.0) - 0.5) * 0.07;
      float reflection = smoothstep(uWaterSurface.y, uWaterSurface.y + 0.045, field * 0.88 + warp * 0.12 + leftBias * 0.12 + brokenEdge);
      float distanceFromCenter = length(p);
      float wave = smoothstep(0.94, 0.995, sin(distanceFromCenter * 14.0 - t * uWaterSurface.z * 14.0 + warp * 0.5));
      wave *= smoothstep(0.25, 0.5, distanceFromCenter) * (1.0 - smoothstep(1.2, 1.85, distanceFromCenter)) * uWaterSurface.w;
      wave *= smoothstep(0.24, 0.75, artNoise(p * 8.5 + drift));
      float glint = smoothstep(0.80, 0.94, artNoise(p * 9.0 + drift * 1.2))
        * smoothstep(0.72, 0.96, sin((p.x + p.y * 0.7) * 18.0 - t * 1.3 + warp * 7.0)) * 0.8;
      float impactRings = 0.0;
      for (int i = 0; i < ${B.ripples.capacity}; i++) {
        vec4 impact = uWaterImpacts[i];
        float age = impact.z;
        float radius = 0.025 + age * uWaterRipple.y;
        float ring = 1.0 - smoothstep(0.012, 0.022, abs(length(p - impact.xy) - radius));
        float fade = pow(clamp(1.0 - age / uWaterRipple.x, 0.0, 1.0), 2.0);
        impactRings = max(impactRings, ring * fade * impact.w * uWaterRipple.z);
      }
      float wallDistance = 10.0;
      for (int i = 0; i < 8; i++) {
        float angle = (float(i) + 0.5) * PI / 4.0;
        wallDistance = min(wallDistance, uWaterRipple.w - dot(p, vec2(cos(angle), -sin(angle))));
      }
      float edgeFoam = (1.0 - smoothstep(0.025, 0.07, wallDistance))
        * smoothstep(0.48, 0.72, artNoise(p * 14.0 + drift)) * 0.4;
      float whiteAmount = clamp(max(max(glint, wave), max(impactRings, edgeFoam)), 0.0, 0.85);
      vec3 litWater = mix(uWaterBase, uWaterDeep, reflection);
      litWater = mix(litWater, uWaterWhite, whiteAmount);
      vec3 shadedWater = mix(uWaterShade, uWaterDeep * 0.8, reflection * 0.8);
      shadedWater = mix(shadedWater, uWaterWhite, whiteAmount * 0.18);
      vec3 dynamicWater = mix(shadedWater, litWater, getShadowMask());
      outgoingLight = mix(mix(uArtWaterShade, uArtWater, getShadowMask()), dynamicWater, uWaterEnabled);
    `,c=`outgoingLight = mix(uArtWaterShade, uArtWater, getShadowMask());`;if(!n.fragmentShader.includes(c))throw Error(`Water shader extension anchor changed.`);n.fragmentShader=n.fragmentShader.replace(`void main() {`,`${o}\nvoid main() {`).replace(c,t===`surface`?s:`
      vec3 waterNormal = inverseTransformDirection(normal, viewMatrix);
      float lightFace = smoothstep(-0.2, 0.8, waterNormal.y);
      float crownSparkle = pow(max(waterNormal.y, 0.0), 14.0) * 0.25;
      vec3 litJet = mix(uWaterJet, uWaterWhite, lightFace * 0.4 + crownSparkle);
      if (length(vArtWorldPosition.xz - uWaterOrigin.xy) > .20) {
        // The instanced beads pick up the same silver silhouette as the particle shell.
        float edge = 1. - smoothstep(.34, .76, abs(normal.z));
        vec3 core = mix(uWaterDeep, litJet, .16 + .48 * lightFace);
        litJet = mix(core, uWaterWhite, max(edge, smoothstep(.72, .96, waterNormal.y)));
      }
      outgoingLight = mix(uWaterShade, litJet, getShadowMask());
    `)},n}var qe=V.path,Je=Math.cos(qe.rotationY),Ye=Math.sin(qe.rotationY);function Xe(e,t){return[qe.position[0]+Je*e+Ye*t,qe.position[2]-Ye*e+Je*t]}var Ze=qe.stones.map(e=>{let t=e.width/2,n=e.depth/2,[r,i,a,o]=e.cuts,s=[[-t+r,-n],[t-i,-n],[t,-n+i],[t,n-a],[t-a,n],[-t+o,n],[-t,n-o],[-t,-n+r]],c=e.rotationDegrees*Math.PI/180,l=Math.cos(c),u=Math.sin(c),[d,f]=e.center,p=s.map(([e,t])=>Xe(d+l*e+u*t,f-u*e+l*t)),m=p.map(([e])=>e),h=p.map(([,e])=>e),g={minX:Math.min(...m),maxX:Math.max(...m),minZ:Math.min(...h),maxZ:Math.max(...h)};return{id:e.id,center:e.center,profile:e.profile,rotationY:c,outline:s,worldOutline:p,bounds:g}});function Qe(e,t,n){let r=n**2;for(let{worldOutline:i,bounds:a}of Ze){if(e<a.minX-n||e>a.maxX+n||t<a.minZ-n||t>a.maxZ+n)continue;let o=!0;for(let n=0;n<i.length;n++){let[a,s]=i[n],[c,l]=i[(n+1)%i.length],u=c-a,d=l-s,f=e-a,p=t-s;u*p-d*f<0&&(o=!1);let m=(f*u+p*d)/(u*u+d*d),h=Math.max(0,Math.min(1,m));if((f-u*h)**2+(p-d*h)**2<=r)return!1}if(o)return!1}return!0}var $e={columnUpperLeft:{colors:{top:`#E9DDBF`,side:`#EFD9BC`,shade:`#3C6174`},base:[{range:[-.012,.125],size:[1.03,1.07],cuts:[.077,.054,.103,.046],chip:.058},{range:[.117,.227],size:[.91,.92],offset:[-.016,.01],cuts:[.068,.03,.049,.08],seam:[1,.36,-.11,.021]}],shaft:[{range:[.216,.63],size:[.721,.766],offset:[-.014,-.009],cuts:[.061,.045,.073,.061],seam:[-.4,.91,.052,.025],lean:.037},{range:[.663,1.376],size:[.741,.775],offset:[-.012,.008],cuts:[.047,.063,.062,.052],seam:[1,.29,-.126,.032],lean:-.035,chip:.055},{range:[1.41,2.34],size:[.686,.749],offset:[-.041,-.016],cuts:[.058,.047,.104,.087],seam:[-.23,1,.082,.023],lean:.061,chip:.109},{range:[2.363,3.224],size:[.744,.782],offset:[0,.008],cuts:[.086,.039,.066,.051],seam:[1,-.26,.154,.032],lean:-.041,chip:.054}],cap:[{range:[3.205,3.295],size:[.866,.838],offset:[-.036,.017],cuts:[.094,.055,.061,.042],bevel:.014},{range:[3.287,3.485],size:[1.035,.982],offset:[-.024,.018],cuts:[.145,.047,.076,.112],seam:[.28,-1,.085,.026],chip:.114,bevel:.026}],moss:[{band:`cap`,course:1,piece:0,face:`top`,shape:`cluster`,anchor:[-.249,.176],size:[.465,.398],rise:.026,angle:-.51},{band:`cap`,course:1,piece:1,face:`top`,shape:`flecks`,anchor:[.213,-.241],size:[.288,.242],rise:.017,angle:.26},{band:`cap`,course:1,piece:1,face:`top`,shape:`cluster`,anchor:[-.156,-.316],size:[.345,.207],rise:.032,angle:.09},{band:`cap`,course:1,piece:0,face:`top`,shape:`flecks`,anchor:[.107,.282],size:[.182,.14],rise:.013},{band:`base`,course:1,piece:0,face:`top`,shape:`strip`,anchor:[-.409,.025],size:[.055,.193],rise:.019,angle:-.12}]},columnRight:{colors:{top:`#F6E2C1`,side:`#F3DDBE`,shade:`#43677A`},base:[{range:[-.016,.148],size:[1.015,1.072],offset:[.009,0],cuts:[.053,.111,.062,.034],seam:[1,-.22,.29,.028],chip:.045},{range:[.141,.208],size:[.878,.86],offset:[.03,-.021],cuts:[.075,.048,.054,.09],bevel:.012}],shaft:[{range:[.195,.569],size:[.776,.796],offset:[.011,-.014],cuts:[.071,.043,.093,.048],seam:[1,-.12,-.124,.031],lean:.035,chip:.058},{range:[.606,1.339],size:[.707,.778],offset:[.018,.007],cuts:[.056,.052,.063,.067],seam:[1,-.2,.156,.031],lean:-.021,chip:.055},{range:[1.374,1.989],size:[.756,.794],offset:[.021,-.024],cuts:[.04,.091,.074,.046],seam:[.24,1,-.013,.035],lean:.018,chip:.062},{range:[2.024,2.644],size:[.698,.746],offset:[-.043,-.004],cuts:[.084,.035,.075,.043],seam:[1,.31,-.129,.029],lean:-.037},{range:[2.684,3.215],size:[.831,.817],offset:[.05,-.02],cuts:[.071,.082,.103,.042],seam:[-.17,1,.021,.03],lean:.043,chip:.096}],cap:[{range:[3.199,3.284],size:[.947,.865],offset:[.044,-.008],cuts:[.059,.107,.055,.07],bevel:.013},{range:[3.277,3.475],size:[1.105,1.045],offset:[.028,-.025],cuts:[.067,.203,.054,.106],seam:[.84,-.78,.15,.047],step:-.091,exposedBed:!0,chip:.106,bevel:.026}],moss:[{band:`cap`,course:1,piece:1,face:`top`,shape:`cluster`,anchor:[.271,-.208],size:[.285,.303],rise:.03,angle:.52},{band:`cap`,course:1,piece:0,face:`top`,shape:`strip`,anchor:[-.134,.286],size:[.31,.166],rise:.019,angle:-.63},{band:`cap`,course:1,piece:1,face:`top`,shape:`strip`,anchor:[.081,-.376],size:[.284,.151],rise:.018,angle:.19},{band:`shaft`,course:2,piece:1,face:`right`,shape:`strip`,anchor:[.035,.158],size:[.134,.236],rise:.016,angle:-.48}]},columnLower:{colors:{top:`#EEE4C4`,side:`#E9D0AD`,shade:`#365B70`},base:[{range:[-.017,.121],size:[1.026,1.073],offset:[-.005,-.002],cuts:[.11,.067,.091,.053],seam:[.76,.65,-.16,.027],chip:.065},{range:[.115,.238],size:[.859,.896],offset:[-.036,.027],cuts:[.102,.05,.068,.084],chip:.086}],shaft:[{range:[.225,.604],size:[.771,.819],offset:[-.018,.014],cuts:[.079,.052,.109,.062],seam:[.89,-.42,.023,.033],lean:-.051},{range:[.642,1.31],size:[.721,.776],offset:[.027,.015],cuts:[.062,.08,.038,.117],seam:[1,.29,-.116,.035],lean:.054,chip:.075},{range:[1.346,1.621],size:[.821,.865],offset:[.034,-.012],cuts:[.082,.065,.131,.101],seam:[.2,1,.001,.034],lean:-.077,chip:.06,bevel:.024},{range:[1.656,2.419],size:[.673,.735],offset:[-.041,.008],cuts:[.05,.089,.091,.043],seam:[1,-.19,.177,.035],lean:.038,chip:.083},{range:[2.453,3.247],size:[.755,.815],offset:[.006,.02],cuts:[.105,.056,.062,.096],seam:[-.4,1,-.039,.034],lean:-.079,chip:.096}],cap:[{range:[3.214,3.295],size:[.89,.878],offset:[-.039,.025],cuts:[.092,.056,.105,.07],bevel:.013},{range:[3.282,3.506],size:[1.092,1.025],offset:[-.058,.035],cuts:[.13,.161,.222,.059],seam:[1,-.55,-.03,.047],step:-.091,chip:.146,bevel:.028}],moss:[{band:`cap`,course:1,piece:0,face:`top`,shape:`strip`,anchor:[-.327,.187],size:[.311,.449],rise:.027,angle:-.4},{band:`cap`,course:1,piece:1,face:`top`,shape:`cluster`,anchor:[.218,-.061],size:[.245,.325],rise:.028,angle:.49},{band:`cap`,course:1,piece:0,face:`top`,shape:`cluster`,anchor:[-.425,-.287],size:[.233,.262],rise:.032,angle:-.42},{band:`cap`,course:1,piece:1,face:`top`,shape:`strip`,anchor:[.137,-.293],size:[.408,.231],rise:.031,angle:.37},{band:`shaft`,course:0,piece:0,face:`front`,shape:`flecks`,anchor:[-.221,-.015],size:[.135,.122],rise:.018,angle:.3}]}},et={cluster:[{outline:[[-.47,-.15],[-.36,-.38],[-.08,-.42],[.08,-.28],[.36,-.24],[.48,.03],[.24,.18],[.12,.42],[-.18,.38],[-.26,.22],[-.46,.2]],peak:[-.035,.018],rise:1,rim:.29},{outline:[[.03,.19],[.19,.16],[.39,.24],[.46,.38],[.28,.49],[.12,.42]],peak:[.23,.31],rise:.62,rim:.19}],strip:[{outline:[[-.43,-.28],[-.15,-.44],[.12,-.38],[.38,-.47],[.47,-.18],[.31,.05],[.42,.28],[.19,.44],[-.08,.37],[-.29,.28],[-.48,.11]],peak:[.03,-.05],rise:1,rim:.23}],flecks:[{outline:[[-.47,-.24],[-.27,-.41],[-.11,-.31],[-.035,-.08],[-.22,.15],[-.42,.04]],peak:[-.25,-.13],rise:1,rim:.26},{outline:[[.015,.085],[.21,-.02],[.42,.07],[.45,.32],[.28,.46],[.075,.34]],peak:[.23,.19],rise:.69,rim:.2}]},tt={base:61,shaft:0,cap:133};function nt(e){let t=Math.cos(e.angle??0),n=Math.sin(e.angle??0);function r([r,i]){let a=r*e.size[0],o=i*e.size[1];return[t*a-n*o,n*a+t*o]}return{anchor:e.anchor,lobes:et[e.shape].map(t=>({outline:t.outline.map(r),peak:r(t.peak),rise:e.rise*t.rise,rim:e.rise*t.rim}))}}function rt(e){let t=e.size[0]/2,n=e.size[1]/2,[r,i,a,o]=e.cuts,[s,c]=e.offset??[0,0];return[[-t+r,-n],[t-i,-n],[t,-n+i],[t,n-a],[t-a,n],[-t+o,n],[-t,n-o],[-t,-n+r]].map(([e,t])=>[e+s,t+c])}function it(e,t,n){let[r,i,a,o]=t,s=Math.hypot(r,i)*o/2,c=([e,t])=>n*(r*e+i*t-a)+s,l=[];for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],i=c(n),a=c(r);if(i<=0&&l.push(n),i*a<0){let e=i/(i-a);l.push([n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e])}}return l}function at(e,t,n,i){let a=$e[e.name],o=new r;o.name=e.name;let[s,c,l]=e.position;o.position.set(s,c,l),o.rotation.y=e.rotationY;let u=new r;u.name=`${o.name}-shaft`,o.add(u);let d=0;function f(e,t,n,r,a=0){let o=new h(i(n),r);return o.name=t,o.position.y=a,o.castShadow=o.receiveShadow=!0,e.add(o),o}let p=a.shaft[0].range[0],m=a.shaft.at(-1).range[1];f(u,`${o.name}-joint-0`,ze(.43,m-p,.46,{bevel:0,cornerCut:.027,seed:47}),n.stone,(p+m)/2);for(let e of[`base`,`shaft`,`cap`])for(let[r,i]of a[e].entries()){let s=rt(i),c=i.seam?[it(s,i.seam,1),it(s,i.seam,-1)]:[s];for(let[s,l]of c.entries()){let[c,p]=i.range,m=p-c+(s===1?i.step??0:0),h=31+t*79+tt[e]+r*11+s*17,_=U(l,m,{bevel:i.bevel??(e===`shaft`?.019:.022),cornerCut:0,seed:h,chipCorner:(t+r+s*3)%l.length,chipSize:i.chip});i.lean&&_.applyMatrix4(new g().set(1,i.lean/m,0,0,0,1,0,0,0,0,1,0,0,0,0,1));let v=e===`shaft`?`block-${d++}`:`${e}-${r}-${s}`,y=s===1&&i.exposedBed?n.exposedStone:n.stone,b=f(e===`shaft`?u:o,`${o.name}-${v}`,_,y,c+m/2);for(let[t,i]of a.moss.entries()){if(i.band!==e||i.course!==r||i.piece!==s)continue;let a=Ue(_,nt(i),i.face);a&&f(b,`${o.name}-moss-${t}`,a,n.moss)}}}return o}var W={side:0,origin:[V.fountain.innerRadius,0],tangent:[-Math.sin(Math.PI/8),-Math.cos(Math.PI/8)],edgeLength:V.fountain.innerRadius*2*Math.sin(Math.PI/8),bedInset:.015,thickness:.078,stones:[{span:[.17,.494],reach:.195,bankY:.342,lipY:.3,fall:-.006,cut:[.086,.117,.05,.096]},{span:[.507,.74],reach:.162,bankY:.338,lipY:.299,fall:.006,cut:[.044,.083,.081,.105]}]},G={flowSpeed:.035,windRipples:{wavelength:.36,speed:.17,halfWidth:.016,strength:.61,light:`#F4FCFF`},waterOptics:{refractiveIndex:1.333,normalTilt:.018,absorption:3.8},cloudReflection:{heightAboveWater:2.8,driftSpeed:.12,driftRadius:.3,waveInfluence:.37,rearCenter:[.78,-3.91],nearCenter:[-.1,-.28],body:`#DEE1E7`,edge:`#A7B9CD`},shoreFoam:{white:`#FCFFFF`,shade:`#E1F3FF`,patches:[{edge:1,span:[-.82,.72],contact:.1,reach:.23,opacity:1,seed:9.3,fragments:.78},{edge:2,span:[-.78,.38],contact:.002,reach:.125,opacity:1,seed:1.4,fragments:.82},{edge:3,span:[-.87,-.38],contact:.001,reach:.084,opacity:.84,seed:7.1,fragments:.72},{edge:4,span:[-.89,.21],contact:.002,reach:.158,opacity:1,seed:2.4,fragments:.82},{edge:4,span:[.19,.49],contact:.002,reach:.1,opacity:.96,seed:8.1,fragments:0},{edge:5,span:[-.33,-.02],contact:.004,reach:.13,opacity:.84,seed:3.6,fragments:0},{edge:5,span:[.31,.6],contact:.003,reach:.15,opacity:.76,seed:8.8,fragments:0},{edge:7,span:[-.74,-.33],contact:.077,reach:.246,opacity:.94,seed:5.3,fragments:.64},{edge:7,span:[.02,.47],contact:.078,reach:.24,opacity:.89,seed:4.4,fragments:.46},{edge:8,span:[-.76,-.31],contact:.147,reach:.293,opacity:.94,seed:2.7,fragments:.54},{edge:8,span:[-.19,.29],contact:.148,reach:.312,opacity:1,seed:6.4,fragments:.66},{edge:8,span:[.48,.83],contact:.148,reach:.298,opacity:.88,seed:7.8,fragments:.46}]},dropFocus:[-.72,.53],impact:{contactDuration:.082,contactRadius:.032,startRadius:.025,primaryHalfWidth:.013,secondaryHalfWidth:.008,secondaryDelay:.15,strength:{contact:.62,primary:.42,secondary:.22}},edgeGlintWidth:[.022,.049],clearWaterRadius:[.96,1.22],colors:{shallow:`#B7DFF9`,base:`#79B9F6`,middle:`#5898E5`,deep:`#093568`,shade:`#0D396A`,white:`#F2FAFC`,impactLight:`#E9F9F8`,shelfWater:`#B3D4B6`,submergedLip:`#66A6AF`,shelfTop:`#C5D0B7`,shelfSide:`#9CB2A4`,shelfShade:`#85A5A1`,stoneTop:`#FFF1CC`,stoneSide:`#E6D4B4`,stoneShade:`#395F74`,wetStone:`#23465C`,weathering:`#A3B592`}},ot=[{side:5,bed:.218,foot:{spread:-.003,joint:.56,rise:.006},lower:{spread:.016,joint:.4,skew:.015,wear:.068},upper:{spread:-.015,joint:.67,skew:-.027},crown:{spread:.008,joint:.27,skew:.025,rise:.004,bevel:.025,smallStone:{end:`start`,name:`repair`,rise:-.019}}},{side:4,bed:.243,foot:{spread:-.009,joint:.68,rise:-.004},lower:{spread:.009,joint:.27},upper:{spread:-.024,joint:.57,skew:.023,wear:.053},crown:{spread:-.012,joint:.77,skew:-.023,rise:-.002,bevel:.023,smallStone:{end:`finish`,name:`step`,rise:-.054}}},{side:3,bed:.232,foot:{spread:-.023,rise:.003},lower:{spread:.005,joint:.28},upper:{spread:-.009,joint:.69},innerJoint:[.49,.642,.79],crown:{spread:-.018,rise:-.009,bevel:.021,chip:.043}},{side:2,bed:.251,foot:{spread:-.028,rise:-.009},lower:{spread:-.006,joint:.58},upper:{spread:-.022,joint:.37,skew:.017},crown:{spread:.011,joint:.81,skew:-.012,rise:.005,bevel:.024,smallStone:{end:`finish`,name:`end`,rise:-.006}}},{side:1,bed:.233,foot:{spread:-.015,rise:.005},lower:{spread:.003},upper:{spread:-.012,joint:.55},crown:{spread:.003,rise:.003,bevel:.024,cut:{corner:0,along:.082,inward:.048}}},{side:0,bed:.241,foot:{spread:-.012,rise:-.006},lower:{spread:.004,joint:.54,skew:-.02},upper:{spread:-.021,joint:.25},crown:{spread:-.006,rise:-.005,bevel:.021}},{side:7,bed:.22,foot:{spread:0,joint:.67,rise:.008},lower:{spread:.012,joint:.47,skew:-.023},upper:{spread:-.017,joint:.29,skew:.018,wear:.047},crown:{spread:.017,rise:.009,bevel:.024,chip:.112,cut:{corner:0,along:.163,inward:.116}}},{side:6,bed:.252,foot:{spread:-.007,joint:.43,rise:-.004},lower:{spread:.016,joint:.3,skew:.018},upper:{spread:-.006,joint:.66,skew:-.021},crown:{spread:.004,rise:-.004,bevel:.025,chip:.042}}],st=Math.PI/4,K=V.fountain;function ct(e,t){return[e*Math.cos(t*st),-e*Math.sin(t*st)]}function lt(e,t,n){let r=ct(e,t),i=ct(e,t+1);return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n]}function ut(e){return e===void 0?[[0,1]]:[[0,e],[e,1]]}function dt(e,t,n,[r,i],a,o=0){let s=e=>a/(4*e*Math.sin(st/2)),c=s(t),l=s(n);return[lt(t,e,r+c),lt(t,e,i-c),lt(n,e,i-l+(i<1?o:0)),lt(n,e,r+l+(r>0?o:0))]}function ft(e,t){let{corner:n,inward:r,along:i}=t,a=e[n],o=e[(n+e.length-1)%e.length],s=e[(n+1)%e.length];function c(e,t){let n=e[0]-a[0],r=e[1]-a[1],i=t/Math.hypot(n,r);return[a[0]+n*i,a[1]+r*i]}return[...e.slice(0,n),c(o,n===0?r:i),c(s,n===0?i:r),...e.slice(n+1)]}function pt(e,t,n){e.moveTo(t,0);for(let r=1;r<8;r++){let[i,a]=ct(t,r*n);e.lineTo(i,-a)}e.closePath()}function mt(e,t,n){let i=new r;i.name=`fountain-rim`,e.add(i);function a(e,r,i,a){let o=new h(n(i),t);return o.name=r,o.position.y=a,o.castShadow=o.receiveShadow=!0,e.add(o),o}a(e,`fountain-base`,U(Array.from({length:8},(e,t)=>ct(K.baseRadius-.083,t)),K.baseHeight,{bevel:.015,cornerCut:.022,seed:11}),K.baseHeight/2);let o=K.baseHeight+K.rimHeight,s=o-.148,c=K.baseHeight-.006,l=new k,u=new se;pt(l,K.outerRadius-.131,1),pt(u,K.innerRadius,-1),l.holes.push(u);let d=s+.01-c,f=a(i,`fountain-rim-wall`,Re(new te(l,{depth:d,bevelEnabled:!1,steps:1,curveSegments:1}),17),c);f.rotation.x=-Math.PI/2,ot.forEach((e,t)=>{let n=new r;n.name=`fountain-edge-${t+1}`,i.add(n);function c(e,r,i,o){let s=a(n,e,i,o);s.userData.poolEdge=t+1,s.userData.poolBand=r}let l=[{kind:`foot`,profile:e.foot,outer:K.baseRadius,inner:K.innerRadius+.26,bottom:-.016,top:K.baseHeight+e.foot.rise,gap:.025,bevel:.015},{kind:`lower`,profile:e.lower,outer:K.outerRadius,inner:K.innerRadius+.13,bottom:K.baseHeight-.005,top:e.bed,gap:.028,bevel:.017},{kind:`upper`,profile:e.upper,outer:K.outerRadius,inner:K.innerRadius+.13,bottom:e.bed+.011,top:s+.005,gap:.03,bevel:.022}];for(let r of l){let{profile:i,kind:a,bottom:o,top:s}=r;ut(i.joint).forEach((l,u)=>{let d=U(dt(e.side,r.outer+i.spread,r.inner,l,r.gap,i.skew),s-o,{bevel:r.bevel,cornerCut:.013,chipSize:u===0?i.wear:void 0,chipCorner:1,seed:37+t*19+u*13+(a===`foot`?1:Math.round(o*100)),tintStrength:a===`foot`?1.5:2.65});c(`${n.name}-${a}-${u+1}`,a,d,(o+s)/2)})}if(e.innerJoint){let[t,r,i]=e.innerJoint,a=[[t,r],[r,i]],o=K.waterHeight+.003,l=s+.004;a.forEach((t,r)=>{let i=U(dt(e.side,K.innerRadius+.025,K.innerRadius-.031,t,.03),l-o,{bevel:.007,cornerCut:.005,seed:79+r*13,tintStrength:1.4});c(`${n.name}-lining-${r+1}`,`lining`,i,(o+l)/2)})}if(e.side===W.side){let{origin:e,tangent:t,edgeLength:r,bedInset:i,thickness:a}=W,o=[t[1],-t[0]];W.stones.forEach(({span:s,reach:l,bankY:u,lipY:d,fall:f,cut:p},m)=>{let h=s[0]*r,_=s[1]*r,[v,y,b,x]=p,S=[[h,-i],[_,-i],[_,l-x],[_-b,l],[h+v,l],[h,l-y]].map(([n,r])=>[e[0]+t[0]*n+o[0]*r,e[1]+t[1]*n+o[1]*r]),C=(d-u)/l,w=f/(_-h),T=C*o[0]+w*t[0],E=C*o[1]+w*t[1],D=new g().set(1,0,0,0,T,1,E,-T*e[0]-E*e[1]-w*(h+_)/2,0,0,1,0,0,0,0,1),O=U(S,a,{bevel:.009,cornerCut:.004,seed:331+m*47,tintStrength:1.4}).applyMatrix4(D);c(`${n.name}-shelf-${m+1}`,`shelf`,O,u-a/2)})}let u=e.crown;ut(u.joint).forEach((n,r)=>{let i=u.smallStone,a=i&&r===(i.end===`start`?0:1)?i:void 0,l=o+u.rise+(a?.rise??0)-s,d=dt(e.side,K.outerRadius+u.spread,K.innerRadius,n,.029,u.skew);c(`fountain-coping-${e.side}${a?`-${a.name}`:``}`,`crown`,U(u.cut?ft(d,u.cut):d,l,{bevel:u.bevel,cornerCut:.017,chipSize:u.chip,chipCorner:u.cut?1:2,seed:23+t*29+r*17,tintStrength:1.65}),s+l/2)})})}var q=V.fountain,ht=[{name:`fountain-pedestal-foot`,size:q.pedestalFootSize,height:q.pedestalFootHeight,outline:[[-.5,-.406],[-.483,.38],[-.406,.482],[.351,.499],[.494,.381],[.493,-.348],[.406,-.468]],options:{bevel:.019,cornerCut:.016,seed:61,chipSize:.038,chipCorner:6}},{name:`fountain-pedestal`,size:q.pedestalSize,height:q.pedestalHeight,outline:[[-.466,-.43],[-.5,.324],[-.398,.481],[.317,.5],[.498,.341],[.484,-.35],[.38,-.494]],options:{bevel:.022,cornerCut:.012,seed:43,chipSize:.074,chipCorner:4,tintStrength:1.35},taper:.09},{name:`fountain-pedestal-cap`,size:q.pedestalCapSize,height:q.pedestalCapHeight,outline:[[-.471,-.465],[-.5,.343],[-.433,.477],[.348,.5],[.499,.365],[.483,-.393],[.412,-.484]],options:{bevel:.013,cornerCut:.009,seed:29,chipSize:.064,chipCorner:4,tintStrength:1.25}}];function J(e,t,n,r,i){return{outline:Array.from({length:15},(a,o)=>{let s=o*2*Math.PI/15,c=.87+.11*Math.sin(5*s+i)+.13*Math.cos(7*s-i);return[e+n*c*Math.cos(s),t+r*c*Math.sin(s)]}),peak:[e,t],rise:.024,rim:.009}}var gt=[{name:`fountain-moss-far-bank`,support:`fountain-coping-2`,side:2,along:.53,radius:q.innerRadius+.19,elevation:.585,face:`top`,lobes:[J(.05,-.012,.34,.129,1),J(-.22,.033,.19,.086,3),J(-.361,-.059,.087,.051,2),J(.395,-.024,.042,.039,6)]},{name:`fountain-moss-east-bank`,support:`fountain-coping-7`,side:7,along:.61,radius:q.innerRadius+.135,elevation:.589,face:`top`,lobes:[J(.02,-.01,.375,.103,6),J(-.28,.014,.16,.084,1),J(.23,.079,.165,.068,3),J(.435,-.028,.047,.044,1)]},{name:`fountain-moss-inner-2`,support:`fountain-rim-wall`,side:4,along:.87,radius:q.innerRadius,elevation:.388,face:`inside`,lobes:[{outline:[[-.118,-.008],[-.093,-.029],[-.061,-.027],[-.032,-.04],[.023,-.039],[.062,-.03],[.099,-.014],[.088,.006],[.053,.012],[.015,.027],[-.049,.021],[-.083,.025],[-.113,.013]],peak:[-.009,-.024],rise:.024,rim:.012},{outline:[[.06,-.02],[.094,-.039],[.131,-.035],[.15,-.019],[.136,.003],[.102,.008],[.079,-.004]],peak:[.108,-.022],rise:.022,rim:.01},{outline:[[-.129,.016],[-.104,.007],[-.076,.021],[-.076,.032],[-.107,.038],[-.126,.028]],peak:[-.106,.022],rise:.013,rim:.006}]},{name:`fountain-moss-coping-2`,support:`fountain-coping-4-step`,side:4,along:.87,radius:q.innerRadius+.1,elevation:.524,face:`top`,lobes:[{outline:[[-.127,-.023],[-.108,-.052],[-.072,-.061],[-.012,-.051],[.019,-.068],[.065,-.05],[.097,-.031],[.113,-.003],[.081,.018],[.055,.041],[.013,.034],[-.035,.05],[-.092,.025]],peak:[-.023,-.015],rise:.022,rim:.009},{outline:[[.071,.029],[.101,.012],[.125,.021],[.131,.037],[.106,.058],[.083,.052]],peak:[.1,.036],rise:.013,rim:.006}]},{name:`fountain-moss-seam-3`,support:`fountain-edge-3-lining-1`,side:3,along:.571,radius:q.innerRadius-.031,elevation:.384,face:`inside`,lobes:[{outline:[[-.071,-.008],[-.057,-.02],[-.036,-.029],[-.016,-.018],[.003,-.012],[.011,.002],[-.009,.015],[-.041,.016],[-.063,.008]],peak:[-.037,-.01],rise:.019,rim:.008},{outline:[[.026,.01],[.039,-.004],[.054,-.007],[.069,.006],[.061,.019],[.041,.022]],peak:[.047,.008],rise:.012,rim:.005}]},{name:`fountain-moss-foot`,support:`fountain-edge-1-foot-1`,side:5,along:.147,radius:q.baseRadius-.003,elevation:.066,face:`outside`,lobes:[{outline:[[-.137,-.007],[-.115,-.021],[-.071,-.023],[-.031,-.018],[.012,-.029],[.055,-.025],[.084,-.009],[.112,.003],[.088,.018],[.042,.023],[-.001,.018],[-.048,.028],[-.091,.018],[-.126,.012]],peak:[-.02,-.002],rise:.016,rim:.006}]}];function _t(e,t,n){let r=q.baseHeight;for(let i of ht){let a=U(i.outline.map(([e,t])=>[e*i.size,t*i.size]),i.height,i.options);if(`taper`in i){let e=a.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=1-i.taper*(e.getY(t)/i.height+.5);e.setX(t,e.getX(t)*n),e.setZ(t,e.getZ(t)*n)}a.computeVertexNormals(),a.computeBoundingBox(),a.computeBoundingSphere()}let o=new h(n(a),t);o.name=i.name,o.position.y=r+i.height/2,o.castShadow=o.receiveShadow=!0,e.add(o),r+=i.height}}function vt(e,t,n){let r=e.getObjectByName(`fountain-pedestal-cap`);if(r instanceof h){let e=Ue(r.geometry,{anchor:[0,0],lobes:[J(.16,-.02,.157,.212,2),J(.063,.17,.1,.076,4),J(-.106,.261,.069,.05,2),J(.228,.186,.04,.058,6)]});if(e){let i=new h(n(e),t);i.name=`fountain-moss-pedestal`,i.castShadow=i.receiveShadow=!0,r.add(i)}}e.updateWorldMatrix(!0,!0);let i=Math.PI/4;for(let r of gt){let a=e.getObjectByName(r.support);if(!(a instanceof h))continue;let o=r.side*i,s=o+i,c=new N(r.radius*Math.cos(o),r.elevation,-r.radius*Math.sin(o)).lerp(new N(r.radius*Math.cos(s),r.elevation,-r.radius*Math.sin(s)),r.along),l=o+i/2,u=a.matrixWorld.clone().invert().multiply(e.matrixWorld),d=new N(Math.cos(l),0,-Math.sin(l));r.face===`inside`&&d.negate();let f=new N(0,1,0),p=f.clone().cross(d).transformDirection(u),m=(r.face===`top`?f:d).transformDirection(u),_=p.clone().cross(m),v=new g().makeBasis(p,m,_).setPosition(c.applyMatrix4(u)),y=a.geometry.clone().applyMatrix4(v.clone().invert()),b=Ue(y,{anchor:[0,0],lobes:r.lobes},`top`,.06);if(y.dispose(),!b)continue;let x=new h(n(b.applyMatrix4(v)),t);x.name=r.name,x.castShadow=x.receiveShadow=!0,a.add(x)}}function yt(e,t,n,r){_t(e,t,r),vt(e,n,r)}function bt(e,t){let n=new r;n.name=`courtyard-blockout`;let i=new Set;function a(e){return i.add(e),e}let o=new Map,s=We(void 0,t),c=We({top:`#557282`,side:`#637E8B`,shade:`#36546A`}),l=We({top:`#FFFFFF`,side:`#E5EBDC`,shade:`#88A29A`});l.name=`courtyard-stone-moss`,l.vertexColors=!0;let u=Ke(e);function d(e,t,n,r,i,c,l=0,u=0,d={}){let f={bevel:Ce.bevel,cornerCut:Ce.cornerCut,seed:11,...d},p=JSON.stringify([n,r,i,f]),m=o.get(p);m||(m=a(ze(n,r,i,f)),o.set(p,m));let g=new h(m,s);return g.name=t,g.position.set(l,c+r/2,u),g.castShadow=!0,g.receiveShadow=!0,e.add(g),g}let f=V.fountain,p=new r;p.name=`fountain`,p.position.set(...f.position),p.rotation.y=f.rotationY,n.add(p),mt(p,s,a);let m=new h(a(new ce(f.innerRadius,8)),u);m.name=`fountain-water`,m.rotation.x=-Math.PI/2,m.position.y=f.waterHeight,m.receiveShadow=!0,p.add(m),yt(p,s,l,a),V.columns.forEach((e,t)=>{n.add(at(e,t,{stone:s,exposedStone:c,moss:l},a))});let g=V.wall,_=new r;_.name=`wallLeft`,_.position.set(...g.position),_.rotation.y=g.rotationY,d(_,`wallLeft-base`,g.length+g.endSize,g.baseHeight,g.baseDepth,0);let v=new r;v.name=`wallLeft-body`,_.add(v);let y=Ce.wall.bodyBlocks,b=Ce.joints.width,x=(g.length-(y-1)*b)/y;for(let e=0;e<y;e++){let t=-g.length/2+x/2+e*(x+b);d(v,`wallLeft-body-${e}`,x,g.height,g.depth,g.baseHeight,t,0,{seed:11+e*18,chipSize:e===y-1?.075:0,chipCorner:2}),e<y-1&&d(v,`wallLeft-body-joint-${e}`,b,g.height,g.depth-Ce.joints.recess*2,g.baseHeight,t+x/2+b/2,0,{bevel:0,cornerCut:0,seed:47})}let S=new r;S.name=`wallLeft-cap`,_.add(S);let C=Ce.wall.capBlocks,w=(g.length-(C-1)*b)/C;for(let e=0;e<C;e++){let t=-g.length/2+w/2+e*(w+b);d(S,`wallLeft-cap-${e}`,w,g.capHeight,g.capDepth,g.baseHeight+g.height,t,0,{bevel:.018,seed:29+e*18,chipSize:e===C-1?.065:0,chipCorner:2}),e<C-1&&d(S,`wallLeft-cap-joint-${e}`,b,g.capHeight*.65,g.capDepth-Ce.joints.recess*2,g.baseHeight+g.height,t+w/2+b/2,0,{bevel:0,cornerCut:0,seed:47})}d(_,`wallLeft-end`,g.endSize,g.endHeight,g.endSize,g.baseHeight,g.length/2,0,{chipSize:.095,chipCorner:2,seed:29}),n.add(_);let T=V.path,E=new r;E.name=`pathRight`,E.position.set(...T.position),E.rotation.y=T.rotationY,Ze.forEach((e,t)=>{let{outline:n,profile:r}=e,{exposedHeight:i,embeddedDepth:o,bevel:c,chipVertex:u,chipSize:d}=r,f=-o,p=a(U(n,i-f,{bevel:c,cornerCut:0,seed:11+9*t,chipCorner:n.length-1-u,chipSize:d})),m=new h(p,s);m.name=`pathRight-slab-${e.id}`,m.position.set(e.center[0],(i+f)/2,e.center[1]),m.rotation.y=e.rotationY,m.castShadow=!0,m.receiveShadow=!0,E.add(m);let g=Fe[e.id],_=g&&Ue(p,g);if(_){let t=new h(a(_),l);t.name=`pathRight-moss-${e.id}`,t.castShadow=!0,t.receiveShadow=!0,m.add(t)}}),n.add(E);let D=!1;return{root:n,dispose(){if(!D){D=!0,n.removeFromParent(),n.clear();for(let e of i)e.dispose();s.dispose(),c.dispose(),l.dispose(),u.dispose()}}}}function xt(t,n,r){let i=new P;return i.setAttribute(`position`,new e(t,3)),i.setAttribute(`plantPart`,new e(n,1)),i.setAttribute(`plantHeight`,new e(r,1)),i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),i}function St(){let e=[],t=[],n=[];function r(r,i,a,o=0){for(let s of[r,i,a])e.push(...s),t.push(o),n.push(s[1])}return{triangle:r,finish:()=>xt(e,t,n)}}function Ct(){let e=St();for(let t=0;t<3;t++){let n=t*Math.PI*2/3,r=Math.cos(n),i=Math.sin(n),a=t===0?1:.72+t*.08,o=(e,t,n)=>[r*e-i*n,t,i*e+r*n],s=o(-.12,0,0),c=o(.12,0,0),l=o(.08,a*.6,.1),u=o(.23,a,.18);e.triangle(s,c,l),e.triangle(s,l,u)}return e.finish()}function wt(){let e=St();return e.triangle([-.025,0,0],[.025,0,0],[.025,1,0]),e.triangle([-.025,0,0],[.025,1,0],[-.025,1,0]),e.triangle([0,0,-.025],[0,0,.025],[0,1,.025]),e.triangle([0,0,-.025],[0,1,.025],[0,1,-.025]),e.triangle([0,.4,0],[.18,.65,.04],[.04,.63,-.04]),e.triangle([0,.56,0],[-.17,.77,-.02],[-.04,.76,.05]),e.finish()}function Tt(e){let t=St();for(let n=0;n<e;n++){let r=n*Math.PI*2/e,i=(e,t,n)=>[Math.cos(r+t)*e,n,Math.sin(r+t)*e],a=i(.07,0,0),o=i(.35,-.58,.035),s=i(.5,0,.08),c=i(.35,.58,.035);t.triangle(a,s,o),t.triangle(a,c,s)}let n=[-.085,.05,0],r=[.085,.05,0];return t.triangle(n,[0,.05,.085],r,1),t.triangle(n,r,[0,.05,-.085],1),t.finish()}function Et(e,t){let n=Me(e,t);return n.side=2,n}var Dt=.035;function Ot(e,t,n,r){let i=V.fountain,a=Math.cos(i.rotationY),o=Math.sin(i.rotationY),s=e-i.position[0],c=t-i.position[2],l=a*s-o*c,u=o*s+a*c,d=!0;for(let e=0;e<8;e++){let t=(e+.5)*Math.PI/4;l*Math.cos(t)-u*Math.sin(t)>i.baseRadius*Math.cos(Math.PI/8)+n+r&&(d=!1)}if(d)return!1;function f(e,t,i,a,o,s,c){let l=Math.cos(c),u=Math.sin(c),d=e-i,f=t-a;return Math.abs(l*d-u*f)<o/2+n+r&&Math.abs(u*d+l*f)<s/2+n+r}let p=V.columnShape;for(let n of V.columns)if(f(e,t,n.position[0],n.position[2],p.baseWidth,p.baseDepth,n.rotationY))return!1;let m=V.wall;return!f(e,t,m.position[0],m.position[2],m.length+m.endSize,Math.max(m.baseDepth,m.endSize),m.rotationY)}function kt(e,t,n,r=Dt){return Ot(e,t,n,r)&&Qe(e,t,n+r)}function At(e,t,n){let r=z.ground.pavingReserve,i=n+Dt;return!(e>r.x[0]-i&&e<r.x[1]+i&&t>r.z[0]-i&&t<r.z[1]+i)&&Ot(e,t,n,Dt)}function jt(e,t){let n=new r;n.name=`courtyard-vegetation`;let i=z.seed;function a(){i+=1831565813;let e=Math.imul(i^i>>>15,1|i);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}let o=(e,t)=>e+(t-e)*a();function s(t,n){let r=new N(t,0,n).project(e);return Math.abs(r.x)<.98&&Math.abs(r.y)<.98}function c(e,t){let n=z.ground;return Math.hypot((e-n.quietCenter[0])/n.quietRadius[0],(t-n.quietCenter[1])/n.quietRadius[1])<1}let l=[],u=[];if(z.enabled){for(let e=0;l.length<z.grass.count&&e<z.grass.count*120;e++){let e,t;if(a()<.48){let n=z.flowers.clusters[Math.floor(a()*z.flowers.clusters.length)],r=a()*Math.PI*2,i=Math.sqrt(a())*(n.radius+.5);e=n.center[0]+Math.cos(r)*i,t=n.center[1]+Math.sin(r)*i}else e=o(-7.5,7.4),t=o(-8.7,8.4);!s(e,t)||!At(e,t,z.grass.clearance)||c(e,t)&&a()<.9||l.push({x:e,z:t,height:o(z.grass.minHeight,z.grass.maxHeight),diameter:0,rotation:a()*Math.PI*2,color:a(),radius:z.grass.clearance,gap:!1})}for(let e=0;u.length<z.flowers.count&&e<z.flowers.count*120;e++){let e=z.flowers.clusters[Math.floor(a()*z.flowers.clusters.length)],t=a()*Math.PI*2,n=a()**.65*e.radius,r=e.center[0]+Math.cos(t)*n,i=e.center[1]+Math.sin(t)*n,l=o(z.flowers.minDiameter,z.flowers.maxDiameter),d=l*.55+.01;s(r,i)&&!c(r,i)&&At(r,i,d)&&(u.some(e=>Math.hypot(e.x-r,e.z-i)<(e.radius+d)*.85)||u.push({x:r,z:i,height:o(z.flowers.minHeight,z.flowers.maxHeight),diameter:l,rotation:a()*Math.PI*2,color:a(),radius:d,gap:!1}))}if(l.length!==z.grass.count||u.length!==z.flowers.count)throw Error(`Vegetation regions cannot fit the requested counts.`);let e=.023;for(let{center:t,height:n}of z.grass.pavingTufts){let[r,i]=Xe(t[0],t[1]);kt(r,i,e,.037)&&l.push({x:r,z:i,height:n,diameter:0,rotation:a()*Math.PI*2,color:a(),radius:e,gap:!0})}}let d=e=>Qe(e.x,e.z,e.radius+Dt),p=l.filter(e=>e.gap||d(e)),m=u.filter(d),h=[],_=[],v=[];if(z.enabled){let e=Et(`foliage`,t),r=Et(`flower`,t);_.push(e,r);let i=Ct(),a=wt(),o=Tt(4),s=Tt(5);h.push(i,a,o,s);function c(e,r,i,a,o){let s=new fe(r,i,a.length);s.name=e,s.castShadow=!1,s.receiveShadow=!0;let c=new g,l=new A,u=new N(0,1,0),d=new O(o===`flower`?F.flower:o===`stem`?F.plantStem:F.grassBlade),p=new O(o===`flower`?F.flowerLight:F.grassBladeLight);if(a.forEach((e,t)=>{l.setFromAxisAngle(u,e.rotation);let n=o===`flower`?e.diameter:e.height,r=o===`grass`&&e.gap?z.grass.gapWidthScale:1;c.compose(new N(e.x,z.rootHeight+(o===`flower`?e.height:0),e.z),l,new N(n*r,n,n*r)),s.setMatrixAt(t,c),s.setColorAt(t,d.clone().lerp(p,o===`stem`?e.color*.25:o===`flower`?e.color*.6:e.color*.85))}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),t?.options.enabled){let e=new Float32Array(a.length*3),t=new Float32Array(a.length*4);a.forEach((n,r)=>{let i=o===`grass`?n.gap?R.wind.gapAngle:R.wind.grassAngle:R.wind.flowerAngle;e.set([n.x,z.rootHeight,n.z],r*3),t.set([n.height,i,Te(n.x,n.z),+(o===`flower`)],r*4)}),r.setAttribute(`windRoot`,new f(e,3)),r.setAttribute(`windShape`,new f(t,4))}s.computeBoundingBox(),s.computeBoundingSphere(),t?.options.enabled&&(s.boundingBox.expandByScalar(.02),s.boundingSphere.radius+=.02),s.userData.plants=a,s.userData.plantType=o,v.push(s),n.add(s)}c(`grass-clusters`,i,e,p,`grass`),c(`flower-stems`,a,e,m,`stem`),c(`flowers-four-petal`,o,r,u.filter((e,t)=>t%2==0&&d(e)),`flower`),c(`flowers-five-petal`,s,r,u.filter((e,t)=>t%2==1&&d(e)),`flower`)}n.userData.seed=z.seed,n.userData.counts={grass:p.length,flowers:m.length,batches:v.length};let y=!1;return{root:n,dispose(){if(!y){y=!0;for(let e of v)e.dispose();for(let e of h)e.dispose();for(let e of _)e.dispose();n.removeFromParent(),n.clear()}}}}var Mt={body:`#537FB7`,shade:`#243E73`,light:`#D6EFFF`},Nt={shade:`#496390`,body:`#607EAC`,sky:`#98C4EC`,light:`#CFEFFF`,crest:`#FAFFFF`},Pt={primary:{amplitude:.032,period:4,direction:[2.5,2,-1.55]},secondary:{amplitude:.008,period:2.6,direction:[-3.1,1.2,4.4]},stemFade:[-.84,-.48],interiorFollow:.25},Y={axis:[.766434,-.575767,.28473],front:[.330778,.733779,.593426],offset:-.306825,frontTime:3.5,crestWidth:[.056,.167],backWeight:.3,colors:{crest:`#F6FFFF`,shade:`#24476F`}},Ft={clearance:.02,beads:[{direction:[-.82,-.26,.51],phase:.36,formationTime:.16,radius:.024,speed:.84,vy:-.06,strength:1.6},{direction:[-.74,-.25,.62],phase:.88,formationTime:.14,radius:.019,speed:.81,vy:-.06,strength:1.12},{direction:[.9,-.12,-.42],phase:1.82,formationTime:.33,radius:.054,speed:.77,vy:.21,strength:1.52},{direction:[-.84,.18,.51],phase:2.13,formationTime:.49,radius:.046,speed:.57,vy:.18,strength:1.23},{direction:[.69,.46,-.56],phase:3.34,formationTime:.38,radius:.033,speed:.73,vy:.15,strength:1.35}]},X={radius:.34,centerY:1.43,floatAmplitude:.03,floatPeriod:6,sphereSegments:[12,8],shape:{first:.025,second:.009,x:.012,y:.015,z:.012,yRatio:.96,envelope:(1.025+.009)*1.012},flow:{mainPeriod:7.2,detailPeriod:4.1,turnPeriod:23,main:[2.2,7.4,.8],bend:[3.2,0,2],bendStrength:.8,detail:[2.1,-3,7]},stemRadius:.04,stemOverlap:.025,releaseLatitude:-.16,releaseMargin:.004,colors:{base:`#80B9D5`,light:`#ADDCE8`,side:`#4D89B2`,shade:`#427192`,white:`#F3FBFF`}},It=Math.PI*2,Z=X.flow,Lt=(e,t)=>(e%t+t)%t/t*It;function Rt(e,t=new l){let n=Lt(e,Z.turnPeriod);return t.set(Math.cos(n),Math.sin(n),Lt(e,Z.mainPeriod),Lt(e,Z.detailPeriod))}function zt(e,t,n,r){let i=r.x*e-r.y*n,a=r.y*e+r.x*n,o=i*Z.bend[0]+t*Z.bend[1]+a*Z.bend[2]+r.w,s=i*Z.main[0]+t*Z.main[1]+a*Z.main[2]+Z.bendStrength*Math.sin(o)+r.z,c=i*Z.detail[0]+t*Z.detail[1]+a*Z.detail[2]-r.w;return 1+X.shape.first*Math.cos(s)+X.shape.second*Math.sin(c)}function Bt(e,t,n,r,i=new N){let a=r.x*e-r.y*n,o=r.y*e+r.x*n,s=a*Z.bend[0]+t*Z.bend[1]+o*Z.bend[2]+r.w,c=a*Z.main[0]+t*Z.main[1]+o*Z.main[2]+Z.bendStrength*Math.sin(s)+r.z,l=a*Z.detail[0]+t*Z.detail[1]+o*Z.detail[2]-r.w,u=-X.shape.first*Math.sin(c),d=X.shape.second*Math.cos(l),f=Z.bendStrength*Math.cos(s),p=u*(Z.main[0]+f*Z.bend[0])+d*Z.detail[0],m=u*(Z.main[1]+f*Z.bend[1])+d*Z.detail[1],h=u*(Z.main[2]+f*Z.bend[2])+d*Z.detail[2],g=r.x*p+r.y*h,_=-r.y*p+r.x*h,v=1+X.shape.first*Math.cos(c)+X.shape.second*Math.sin(l),y=e*g+t*m+n*_;return i.set(e-(g-e*y)/v,t-(m-t*y)/v,n-(_-n*y)/v).normalize()}var Vt=Math.PI*2/X.floatPeriod,Ht=()=>({y:0,sx:1,sy:1,sz:1});function Ut(e,t=Ht()){let n=e*Vt;return t.y=X.centerY+X.floatAmplitude*Math.sin(n),t.sx=1+X.shape.x*Math.sin(n*.73),t.sy=X.shape.yRatio*(1+X.shape.y*Math.sin(n+.8)),t.sz=1+X.shape.z*Math.cos(n*.81),t}var Wt=()=>({birthTime:NaN,x:0,y:0,z:0,vx:0,vy:0,vz:0,duration:0,impactX:0,impactZ:0});function Gt(e,t){let n=B.drops.gravity;return(t+Math.sqrt(t*t+2*n*e))/n}function Kt(e,t){return e.duration=Gt(e.y-V.fountain.waterHeight-t,e.vy),e.impactX=e.x+e.vx*e.duration,e.impactZ=e.z+e.vz*e.duration,e}var qt=Ht(),Jt=new l,Yt=new N;function Xt(e,t,n=Wt()){let r=Ut(t,qt),i=Math.hypot(e.vx,e.vz),a=X.releaseLatitude,o=Math.sqrt(1-a*a),s=e.vx/i*o,c=a,l=e.vz/i*o;Rt(t,Jt);let u=X.radius*zt(s,c,l,Jt);Bt(s,c,l,Jt,Yt),Yt.set(Yt.x/r.sx,Yt.y/r.sy,Yt.z/r.sz).normalize();let d=e.radius+X.releaseMargin;return n.birthTime=t,n.x=s*u*r.sx+Yt.x*d,n.y=r.y+c*u*r.sy+Yt.y*d,n.z=l*u*r.sz+Yt.z*d,n.vx=e.vx,n.vz=e.vz,n.vy=e.vy+X.floatAmplitude*Vt*Math.cos(t*Vt),Kt(n,e.radius)}function Zt(e,t,n){return n.set(e.x+e.vx*t,e.y+e.vy*t-.5*B.drops.gravity*t*t,e.z+e.vz*t)}function Qt(e){let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`orbDirection`),r=e.geometry.getAttribute(`orbLayer`),i=V.fountain,a=i.baseHeight+i.pedestalFootHeight+i.pedestalHeight+i.pedestalCapHeight,{primary:o,secondary:s,stemFade:c}=Pt,{yRatio:l}=X.shape,u=new N(...o.direction),d=new N(...s.direction);return Ft.beads.map(f=>{let p=new N(...f.direction),m=new N,h=0,g=-1/0;for(let e=0;e<t.count;e++){if(r.getX(e)!==0)continue;let t=m.fromBufferAttribute(n,e).dot(p);t>g&&(g=t,h=e)}m.fromBufferAttribute(n,h);let _=new N().fromBufferAttribute(t,h),v=new N(m.x,m.y*l,m.z),y=new N(m.x,m.y/l,m.z).normalize(),b=new N(y.x,0,y.z).normalize(),x=m.dot(u),S=m.dot(d),C=ae.smoothstep(m.y,...c),w=new N;function T(t,n,r){let i=o.amplitude*Math.cos(x+Lt(t,o.period))+s.amplitude*Math.sin(S+Lt(t,s.period));return r.copy(_).addScaledVector(v,i*C).add(e.position).addScaledVector(y,f.radius*n)}function E(e,t){T(e,1,w);let n=Gt(w.y-a-f.radius,f.vy),r=i.pedestalCapSize/2+f.radius+Ft.clearance,o=Math.min((r-Math.sign(b.x)*w.x)/Math.abs(b.x),(r-Math.sign(b.z)*w.z)/Math.abs(b.z)),s=Math.max(f.speed,o/n);return t.birthTime=e,t.x=w.x,t.y=w.y,t.z=w.z,t.vx=b.x*s,t.vy=f.vy,t.vz=b.z*s,Kt(t,f.radius)}return{...f,anchorIndex:h,sampleAttached:T,sampleFlight:E}})}function $t(e){let t=Me(`water`);t.name=`courtyard-living-orb`,t.flatShading=!0,t.customProgramCacheKey=()=>`courtyard-living-orb-flow-v2`;let n=t.onBeforeCompile.bind(t);return t.onBeforeCompile=(t,r)=>{n(t,r),Object.assign(t.uniforms,{uOrbPhases:{value:e},uOrbBase:{value:new O(X.colors.base)},uOrbLight:{value:new O(X.colors.light)},uOrbSide:{value:new O(X.colors.side)},uOrbShade:{value:new O(X.colors.shade)},uOrbWhite:{value:new O(X.colors.white)}});let i=e=>`vec3(${e.map(e=>e.toFixed(6)).join(`, `)})`,a=X.flow,o=`
      // Rest coordinates interpolate across faces; normalize only per fragment.
      // No atan/UV wrapping, screen coordinates or independently running clock.
      vec3 rest = normalize(vOrbRest);
      vec3 q = vec3(uOrbPhases.x * rest.x - uOrbPhases.y * rest.z, rest.y,
                    uOrbPhases.y * rest.x + uOrbPhases.x * rest.z);
      float bend = dot(q, ${i(a.bend)}) + uOrbPhases.w;
      float mainPhase = dot(q, ${i(a.main)}) + ${a.bendStrength.toFixed(6)} * sin(bend) + uOrbPhases.z;
      float detailPhase = dot(q, ${i(a.detail)}) - uOrbPhases.w;
      float wave = cos(mainPhase);
      // Derivative filtering broadens the crest at the original 384px sampling.
      // Unresolvable secondary ripples fade out instead of flashing single pixels.
      float aa = clamp(fwidth(wave) * .65, .035, .38);
      float flowBand = smoothstep(-.45 - aa, .45 + aa, wave);
      float crest = smoothstep(.76 - aa, .96 + aa, wave);
      float detailVisibility = 1.0 - smoothstep(.55, 1.6, fwidth(detailPhase));
      float detailWave = sin(detailPhase);
      float shortCrest = smoothstep(.72 - aa, .98 + aa, detailWave) * detailVisibility;
      vec3 orbNormal = inverseTransformDirection(normal, viewMatrix);
      float sunFace = .5;
      #if NUM_DIR_LIGHTS > 0
        sunFace = max(dot(normal, directionalLights[0].direction), 0.0);
      #endif
      float volume = smoothstep(-.6, .7, orbNormal.y) * .6 + sunFace * .4;
      vec3 orbColor = mix(uOrbSide, uOrbBase, smoothstep(.08, .92, volume));
      orbColor = mix(orbColor, uOrbLight, flowBand * .46);
      orbColor = mix(orbColor, uOrbSide, (1.0 - flowBand) * .20);
      float edge = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.6);
      float litCrest = mix(.52, 1.0, sunFace) * mix(.65, 1.0, smoothstep(-.7, .55, orbNormal.y));
      float rim = smoothstep(.35, .85, edge) * smoothstep(-.15, .6, orbNormal.y);
      float movingHighlight = crest * litCrest * .85 + shortCrest * flowBand * .12;
      orbColor = mix(orbColor, uOrbWhite, clamp(movingHighlight + rim * .13, 0.0, .86));
      outgoingLight = mix(uOrbShade, orbColor, getShadowMask());
    `,s=`outgoingLight = mix(uArtWaterShade, uArtWater, getShadowMask());`;if(!t.fragmentShader.includes(s))throw Error(`Orb shader extension anchor changed.`);if(!t.vertexShader.includes(`#include <begin_vertex>`))throw Error(`Orb rest-position anchor changed.`);t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 orbRest; varying vec3 vOrbRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOrbRest = orbRest;`),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`
      varying vec3 vOrbRest;
      uniform vec4 uOrbPhases;
      uniform vec3 uOrbBase; uniform vec3 uOrbLight; uniform vec3 uOrbSide; uniform vec3 uOrbShade; uniform vec3 uOrbWhite;
    
void main() {`).replace(s,o)},t}var en=[{radius:.084,phase:3.7,height:-.06,distance:.504},{radius:.072,phase:.615,height:-.11,distance:.525},{radius:.039,phase:2.03,height:.082,distance:.472},{radius:.025,phase:5.51,height:-.024,distance:.49}];function tn(e,t,n){let r=(t-2)*Math.PI*2/8.6,i=r+e.phase+.12*Math.sin(2*r+e.phase),a=e.distance+.014*Math.sin(3*i);n.x=a*Math.cos(i),n.y=e.height+.158*Math.sin(i)+.033*Math.sin(4*r+e.phase),n.z=a*.96*Math.sin(i)}var nn=1700,rn=Math.round(nn*.18),an=2.6001,on=Math.PI*(3-Math.sqrt(5)),sn=X.radius-.013,cn=1.3,ln=[.043,.055];function un(n){let r=n!==`particles`,i=n===`particle-flow`||n===`particle-drops`,a=n===`particle-drops`,o=a?Nt:Mt,c=a?en.map(()=>new N):[],u=2006+c.length,d=new Float32Array(u*3),f=new Float32Array(u*3),p=new Float32Array(u),m=new Float32Array(u);function h(e,t,n){for(let r=0;r<t;r++){let i=e+r,a=i*3,o=2*(r+.5)/t-1,s=r*on+(n?.7:0),c=Math.sqrt(1-o*o),l=c*Math.cos(s),u=c*Math.sin(s),h=n?sn*.81*Math.cbrt((.27+r*.754877666)%1):sn+.0028*Math.sin(r*2.17);d[a]=l*h,d[a+1]=o*h*X.shape.yRatio,d[a+2]=u*h,f[a]=l,f[a+1]=o,f[a+2]=u,p[i]=Number(n),m[i]=(ln[0]+(ln[1]-ln[0])*((.31+r*.618033989)%1))*(n?.86:1)}}h(0,nn,!1),h(nn,rn,!0),c.forEach((e,t)=>{let n=2006+t;p[n]=2+t,m[n]=en[t].radius*2});let g=new P;g.setAttribute(`position`,new e(d,3)),g.setAttribute(`orbDirection`,new e(f,3)),g.setAttribute(`orbLayer`,new e(p,1)),g.setAttribute(`orbDiameter`,new e(m,1)),g.computeBoundingBox(),g.computeBoundingSphere();let{primary:_,secondary:v,stemFade:y,interiorFollow:b}=Pt,x=Ut(an).y,S=x+g.boundingBox.min.y,C=r?_.amplitude+v.amplitude:0;g.boundingSphere.radius+=ln[1]/2+C,g.boundingBox.expandByScalar(C),a&&(g.boundingSphere.radius=.72,g.boundingBox.min.setScalar(-.72),g.boundingBox.max.setScalar(.72));let E=r?new t:void 0,D;if(i){let e=new N(...Y.axis).normalize(),t=new N(...Y.front).projectOnPlane(e).normalize(),n=new N().crossVectors(e,t);D=new s().set(t.x,t.y,t.z,n.x,n.y,n.z,e.x,e.y,e.z)}let k=new w({name:`courtyard-particle-orb`,transparent:!a,depthTest:!0,depthWrite:a,toneMapped:!1,defines:{...r&&{ORB_WAVE:1},...i&&{ORB_FLOW:1},...a&&{ORB_BEADS:c.length}},uniforms:{uSampleHeight:{value:1},uMinimumPointSize:{value:cn},uSunDirection:{value:new N(...L.sun.position).normalize()},uBody:{value:new O(o.body)},uShade:{value:new O(o.shade)},uLight:{value:new O(o.light)},...a&&{uBeads:{value:c},uSky:{value:new O(Nt.sky)}},...E&&{uWavePhase:{value:E},uPrimaryWave:{value:new l(..._.direction,_.amplitude)},uSecondaryWave:{value:new l(...v.direction,v.amplitude)},uStemFade:{value:new t(...y)},uInteriorFollow:{value:b},uOrbYRatio:{value:X.shape.yRatio}},...D&&{uFlowBasis:{value:D},uFlowOffset:{value:Y.offset},uFlowFrontPhase:{value:Lt(Y.frontTime,_.period)},uFlowCrestWidth:{value:new t(...Y.crestWidth)},uFlowBackWeight:{value:Y.backWeight},uFlowLight:{value:new O(a?Nt.crest:Y.colors.crest)},uFlowShade:{value:new O(Y.colors.shade)}}},vertexShader:`
      attribute vec3 orbDirection;
      attribute float orbLayer;
      attribute float orbDiameter;
      uniform float uSampleHeight;
      uniform float uMinimumPointSize;
      uniform vec3 uSunDirection;
      uniform vec3 uBody;
      uniform vec3 uShade;
      uniform vec3 uLight;
      varying vec3 vColor;
      varying float vOpacity;
      #ifdef ORB_BEADS
        uniform vec3 uBeads[ORB_BEADS];
        uniform vec3 uSky;
        varying float vBead;
      #endif

      #ifdef ORB_WAVE
        uniform vec2 uWavePhase;
        uniform vec4 uPrimaryWave;
        uniform vec4 uSecondaryWave;
        uniform vec2 uStemFade;
        uniform float uInteriorFollow;
        uniform float uOrbYRatio;

        vec3 displaceOrbPoint(vec3 rest, vec3 direction, float layer) {
          float primary = uPrimaryWave.w * cos(dot(direction, uPrimaryWave.xyz) + uWavePhase.x);
          float secondary = uSecondaryWave.w * sin(dot(direction, uSecondaryWave.xyz) + uWavePhase.y);
          // Keep the lower cap attached to the pedestal's water column.
          float weight = smoothstep(uStemFade.x, uStemFade.y, direction.y) * mix(1.0, uInteriorFollow, layer);
          vec3 ellipticalDirection = direction * vec3(1.0, uOrbYRatio, 1.0);
          return rest + ellipticalDirection * ((primary + secondary) * weight);
        }
      #endif

      #ifdef ORB_FLOW
        uniform mat3 uFlowBasis;
        uniform float uFlowOffset;
        uniform float uFlowFrontPhase;
        uniform vec2 uFlowCrestWidth;
        uniform float uFlowBackWeight;
        uniform vec3 uFlowLight;
        uniform vec3 uFlowShade;

        vec2 sampleOrbFlow(vec3 direction, float facing, float lift, float layer) {
          vec3 orbit = uFlowBasis * direction;
          vec2 around = orbit.xy * inversesqrt(max(dot(orbit.xy, orbit.xy), 0.000001));
          float across = orbit.z - uFlowOffset;
          // The highlight slows through the front arc, then continues around the back.
          float phase = uWavePhase.x - uFlowFrontPhase;
          float travel = phase - .26 * sin(phase) + .24 * (1.0 - cos(phase));
          vec2 heading = vec2(cos(travel - .04), sin(travel - .04));
          float lengthMask = smoothstep(.63, .928, dot(around, heading));
          float taper = mix(.64, 1.0, lengthMask);
          float crest = 1.0 - smoothstep(uFlowCrestWidth.x * taper, uFlowCrestWidth.y * taper, abs(across));
          float trough = 1.0 - smoothstep(.024, .104, abs(across - .172));
          float visibility = mix(uFlowBackWeight, 1.0, smoothstep(-.29, .66, facing));
          float surface = mix(1.0, .14, layer);
          float strength = lengthMask * visibility * surface;
          float liftLight = mix(.58, 1.0, smoothstep(-.028, .030, lift));
          return vec2(.36 * strength * trough, .97 * strength * crest * liftLight);
        }
      #endif

      void main() {
        float pointSize = .5 * abs(projectionMatrix[1][1]) * uSampleHeight * orbDiameter;
        #ifdef ORB_BEADS
          vBead = step(2., orbLayer);
          if (vBead > .5) {
            vec3 center = uBeads[int(orbLayer) - 2];
            gl_Position = projectionMatrix * modelViewMatrix * vec4(center, 1.);
            gl_PointSize = max(pointSize, max(2., 25. * orbDiameter));
            vOpacity = 1.;
            vColor = uBody;
            return;
          }
        #endif
        vec3 direction = normalize(mat3(modelMatrix) * orbDirection);
        vec3 viewDirection = normalize(normalMatrix * orbDirection);
        float facing = viewDirection.z;
        vec3 localPosition = position;
        #ifdef ORB_WAVE
          localPosition = displaceOrbPoint(position, orbDirection, orbLayer);
        #endif
        #ifdef ORB_FLOW
          float lift = dot(localPosition - position, orbDirection);
          vec2 band = sampleOrbFlow(orbDirection, facing, lift, orbLayer);
        #endif
        #ifdef ORB_BEADS
          // Quantize the sky reflection, travelling crest and irregular rim.
          // Depth selects the frontmost particle instead of averaging both faces.
          float bend = sin(dot(orbDirection, vec3(-4., 9., 5.)) - uWavePhase.x);
          float facet = sin(dot(orbDirection, vec3(13., 6., -12.)) + uWavePhase.y + bend * 1.7);
          float sky = viewDirection.y + .105 * bend + .058 * facet + lift * 1.5;
          float sun = dot(direction, uSunDirection);
          float edge = .515 - .086 * viewDirection.y + .047 * facet + .064 * bend;
          vColor = sky < -.50 || band.x > .19 ? uShade : uBody;
          if (sky > .28) vColor = uSky;
          if (sky > .61 || band.y > .25) vColor = uLight;
          vec2 sparkle = viewDirection.xy - vec2(.29 + .12 * sin(uWavePhase.y), .08 + .08 * cos(uWavePhase.x));
          if (facing < edge || band.y > .52 || (sun > .94 && sky > .24)
              || length(sparkle) < .078 || length(sparkle - vec2(.18, .06)) < .051
              || (facet > .91 && bend > .49 && sky > .04)) vColor = uFlowLight;
          if (orbLayer > .5) vColor = uBody;
          vOpacity = 1.;
        #else
          float front = smoothstep(-.52, .76, facing);
          float sun = max(dot(direction, uSunDirection), 0.0);
          float rim = 1.0 - smoothstep(.34, .65, abs(facing));
          vec3 blue = mix(uShade, uBody, .18 + .64 * front + .16 * sun);
          vec3 viewLight = mat3(viewMatrix) * uSunDirection;
          vec3 halfDirection = normalize(viewLight + vec3(0.0, 0.0, 1.0));
          float directGleam = smoothstep(.91, .998, dot(viewDirection, halfDirection));
          float rimGleam = rim * pow(sun, 3.0);
          float gleam = min(.94 * directGleam + .28 * rimGleam, 1.0);
          #ifdef ORB_FLOW
            gleam *= .42;
          #endif
          vColor = mix(blue, uLight, gleam * mix(1.0, .35, orbLayer));
          vOpacity = (.15 + .74 * front + .13 * rim) * mix(1.0, .24, orbLayer);
          #ifdef ORB_FLOW
            vColor = mix(mix(vColor, uFlowShade, band.x), uFlowLight, band.y);
          #endif
          // Backlit droplets trace a broken Fresnel rim around a deeper blue core.
          vec2 phase = vec2(0.);
          #ifdef ORB_WAVE
            phase = uWavePhase;
          #endif
          float bend = sin(dot(orbDirection, vec3(-4., 11., 6.)) - phase.x);
          float facet = sin(dot(orbDirection, vec3(16., 8., -14.)) + phase.y + bend * 2.);
          float edge = 1.0 - smoothstep(.30, .52, abs(facing) + facet * .13);
          float glint = smoothstep(.86, .99, facet) * smoothstep(-.31, .48, bend) * smoothstep(.56, .77, facing)
            * smoothstep(.66, .91, dot(viewDirection, halfDirection));
          float sky = smoothstep(.06, .55, viewDirection.y + .12 * facet);
          vColor = mix(vColor, uLight, sky * .40);
          float flare = max(edge * (.97 - .18 * viewDirection.y + facet * .28), glint);
          vColor = mix(vColor, vec3(.94, 1., 1.), clamp(flare, 0., 1.) * (1. - orbLayer));
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * vec4(localPosition, 1.0);
        gl_PointSize = max(uMinimumPointSize, pointSize);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vOpacity;
      #ifdef ORB_BEADS
        varying float vBead;
        uniform vec3 uSky;
        uniform vec3 uShade;
        uniform vec3 uFlowLight;
      #endif
      void main() {
        #ifdef ORB_BEADS
          vec2 uv = 2. * gl_PointCoord - 1.;
          float r2 = dot(uv, uv);
          if (r2 > 1.) discard;
          vec3 color = vColor;
          if (vBead > .5) {
            // Reconstruct the tiny sphere's normal; no texture or extra mesh.
            vec3 n = vec3(uv.x, -uv.y, sqrt(1. - r2));
            if (n.y < -.24) color = uShade;
            if (n.y > .26) color = uSky;
            if (n.z < .66 - .10 * n.y || dot(n, vec3(.36, .52, .77)) > .93) color = uFlowLight;
          }
          gl_FragColor = vec4(color, 1.);
        #else
          float distanceToCenter = length(2.0 * gl_PointCoord - 1.0);
          float coverage = 1.0 - smoothstep(.60, 1.0, distanceToCenter);
          if (coverage < .015) discard;
          gl_FragColor = vec4(vColor, vOpacity * coverage);
        #endif
        #include <colorspace_fragment>
      }
    `}),A=new T(g,k),j=new N(0,1,0),M=Math.atan2(2.2,7.5)-V.fountain.rotationY;return A.name=`fountain-water-crown`,A.position.y=x,A.onBeforeRender=e=>{k.uniforms.uSampleHeight.value=e.getRenderTarget()?.height??e.domElement.height},{object:A,metadata:{radius:X.radius,centerY:x,amplitude:0,period:0,referenceTime:an,shellCount:nn,interiorCount:rn,...a&&{orbitingBeads:c.length},vertices:u,triangles:0,shellRadius:sn,minimumPointSize:cn,diameter:ln,colors:o,addedTextures:0,addedPasses:0,...r&&{wave:Pt,maximumDisplacement:C},...i&&{surfaceFlow:Y}},update(e){E?.set(Lt(e,_.period),Lt(e,v.period));for(let t=0;t<c.length;t++){let n=c[t];tn(en[t],e,n),n.applyAxisAngle(j,M)}return S},dispose(){g.dispose(),k.dispose()}}}function dn(){let e=new l,t=Ht(),n=$t(e),r=new M(1,...X.sphereSegments),i=r.getAttribute(`position`);i.setUsage(m);let a=new Float32Array(i.array);r.setAttribute(`orbRest`,new b(a,3)),r.boundingSphere=new ne(new N,X.shape.envelope),r.boundingBox=new oe(new N().setScalar(-X.shape.envelope),new N().setScalar(X.shape.envelope));let o=new h(r,n);return o.name=`fountain-water-crown`,o.receiveShadow=!0,o.scale.setScalar(X.radius),{object:o,phases:e,pose:t,metadata:{radius:X.radius,centerY:X.centerY,amplitude:X.floatAmplitude,period:X.floatPeriod,envelope:X.shape.envelope,replacedGeometries:2,addedGeometries:0,addedTextures:0,addedPasses:0,flow:`curved-rest-sphere-v2`,vertices:i.count,triangles:r.index.count/3,restAttributeBytes:a.byteLength},update(n){Ut(n,t),Rt(n,e);let r=1/0;for(let n=0;n<i.count;n++){let o=n*3,s=a[o],c=a[o+1],l=a[o+2],u=zt(s,c,l,e),d=c*u*t.sy;i.setXYZ(n,s*u*t.sx,d,l*u*t.sz),r=Math.min(r,d)}return i.needsUpdate=!0,o.position.y=t.y,t.y+r*X.radius},dispose(){r.dispose(),n.dispose()}}}function fn(e,t,n=`lively`){let i=new r;i.name=`fountain-effects`,i.userData.orbStyle=n;let a=V.fountain;i.position.set(...a.position),i.rotation.y=a.rotationY;let o=n===`lively`?void 0:un(n),s=o??dn(),c=n===`particle-drops`&&o?Qt(o.object):void 0,l=c?Pt.primary.period:B.drops.period,u=Ke(e,`jet`),d=a.baseHeight+a.pedestalFootHeight+a.pedestalHeight+a.pedestalCapHeight,f=new v(X.stemRadius,X.stemRadius,1,8),p=new x(1,+!!c),_=new h(f,u);_.name=`fountain-water-column`,_.receiveShadow=!0;let y=new fe(p,u,t.length);y.name=`fountain-water-drops`,y.receiveShadow=!0,y.instanceMatrix.setUsage(m),y.boundingBox=new oe(new N(-1.75,.3,-1.75),new N(1.75,1.9,1.75)),y.boundingSphere=y.boundingBox.getBoundingSphere(new ne),i.add(_,s.object,y),i.visible=B.enabled;let b=new N,S=new N,C=new A,w=new g,T=new g,E=(c??t).map((e,t)=>({drop:e,index:t,current:Wt(),previous:Wt()})),D=E.map(e=>({record:e,age:0,flight:e.current}));i.userData.flights=E,i.userData.impactEvents=D,`pose`in s&&(i.userData.orbPose=s.pose,i.userData.orbPhases=s.phases),i.userData.orbMetadata={...s.metadata,dropCapacity:t.length,rippleCapacity:e.impacts.value.length,...c&&{releasePeriod:l,beads:c.map(({anchorIndex:e,phase:t,formationTime:n,radius:r,strength:i})=>({anchorIndex:e,phase:t,formationTime:n,radius:r,strength:i}))}};let O,k=!1;function j(n){if(k||n===O)return;O=n,e.time.value=n;let r=s.update(n),o=r+X.stemOverlap;_.position.y=(d+o)/2,_.scale.y=o-d;let c=0;for(let e of E){let{drop:t,current:r,previous:i}=e,o=`sampleAttached`in t?t:void 0,s=o?.formationTime??0,u=t.phase+Math.floor((n-t.phase+s)/l)*l;u!==r.birthTime&&(`sampleFlight`in t?(t.sampleFlight(u,r),t.sampleFlight(u-l,i)):(Xt(t,u,r),Xt(t,u-l,i)));let d=n-u,f=t.radius;if(o&&d<0){let e=ae.smoothstep(d,-s,0);o.sampleAttached(n,e,b),f*=e}else{if(!o&&d>=r.duration)continue;if(Zt(r,d,b),o){if(b.y+f<=a.waterHeight)continue}else f*=Math.min(1,d/.07,(r.duration-d)/.055)}f<5e-4||(S.setScalar(f),w.compose(b,C,S),y.setMatrixAt(c++,w))}y.count=c;for(let e=c;e<t.length;e++)y.setMatrixAt(e,T);y.instanceMatrix.needsUpdate=!0;for(let e of D){let t=e.record;e.flight=n>=t.current.birthTime+t.current.duration?t.current:t.previous,e.age=n-(e.flight.birthTime+e.flight.duration)}D.sort((e,t)=>e.age-t.age||e.record.index-t.record.index);let u=0;for(let t=0;t<e.impacts.value.length;t++){let n=D[t];n&&n.age>=0&&n.age<B.ripples.lifetime?(e.impacts.value[t].set(n.flight.impactX,n.flight.impactZ,n.age,n.record.drop.strength),u++):e.impacts.value[t].set(0,0,0,0)}i.userData.time=n,i.userData.activeDrops=c,i.userData.activeRipples=u,i.userData.orbBottom=r,i.userData.stemTop=o}return j(B.initialTime),{root:i,update:j,dispose(){k||(k=!0,y.dispose(),f.dispose(),s.dispose(),p.dispose(),u.dispose(),i.removeFromParent(),i.clear())}}}function pn(){let e=B.seed;function t(){e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}let n=B.drops;return Array.from({length:n.capacity},(e,r)=>{let i=r*2.399963229728653+t()*.15,a=n.minHorizontalSpeed+t()*(n.maxHorizontalSpeed-n.minHorizontalSpeed),o=n.minVerticalSpeed+t()*(n.maxVerticalSpeed-n.minVerticalSpeed),s=n.minRadius+t()*(n.maxRadius-n.minRadius),c=Math.cos(i)*a,l=Math.sin(i)*a,u=B.jet.emitterHeight-V.fountain.waterHeight-s,d=(o+Math.sqrt(o*o+2*n.gravity*u))/n.gravity;return{phase:r*n.period/n.capacity,vx:c,vz:l,vy:o,radius:s,impactTime:d,impactX:c*d,impactZ:l*d,strength:.7+t()*.3}})}function mn(e,t,n){return n.set(e.vx*t,B.jet.emitterHeight+e.vy*t-.5*B.drops.gravity*t*t,e.vz*t)}function hn(e,t=`legacy`){if(t!==`legacy`)try{return fn(e,pn(),t)}catch(e){console.warn(`Orb detail unavailable; original water effects retained.`,e)}let n=new r;n.name=`fountain-effects`;let i=V.fountain;n.position.set(...i.position),n.rotation.y=i.rotationY;let a=pn();n.userData.dropParameters=a;let o=Ke(e,`jet`),s=i.baseHeight+i.pedestalFootHeight+i.pedestalHeight+i.pedestalCapHeight,c=B.jet.emitterHeight-s,l=new v(B.jet.stemRadius,B.jet.stemRadius,c,8),u=new M(1,8,5),d=new x(1,0),f=new h(l,o);f.name=`fountain-water-column`,f.position.y=s+c/2,f.receiveShadow=!0;let p=new h(u,o);p.name=`fountain-water-crown`,p.position.y=B.jet.emitterHeight,p.receiveShadow=!0;let m=new fe(d,o,a.length);m.name=`fountain-water-drops`,m.receiveShadow=!0,m.boundingBox=new oe(new N(-1.4,.3,-1.4),new N(1.4,1.45,1.4)),m.boundingSphere=m.boundingBox.getBoundingSphere(new ne),n.add(f,p,m),n.visible=B.enabled;let _=new N,y=new N,b=new g,S=new A,C=new g,w=a.map(e=>({drop:e,age:0})),T=(e,t)=>e.age-t.age,E=(e,t)=>(e%t+t)%t;function D(t){e.time.value=t;let r=0;for(let e of a){let n=E(t-e.phase,B.drops.period);if(n>=e.impactTime)continue;mn(e,n,_);let i=Math.min(1,n/.07),a=Math.min(1,(e.impactTime-n)/.055),o=e.radius*Math.min(i,a);o<5e-4||(y.setScalar(o),b.compose(_,S,y),m.setMatrixAt(r++,b))}m.count=r;for(let e=r;e<a.length;e++)m.setMatrixAt(e,C);m.instanceMatrix.needsUpdate=!0;for(let e of w)e.age=E(t-e.drop.phase-e.drop.impactTime,B.drops.period);w.sort(T);let i=0;for(let t=0;t<e.impacts.value.length;t++){let n=w[t];n.age<B.ripples.lifetime?(e.impacts.value[t].set(n.drop.impactX,n.drop.impactZ,n.age,n.drop.strength),i++):e.impacts.value[t].set(0,0,0,0)}let o=B.jet.pulse,s=B.jet.radius;p.scale.set(s*(1+o*Math.sin(t*2.1)),s*.9*(1+o*Math.sin(t*2.8)),s*(1+o*Math.cos(t*2.1))),f.scale.set(1+o*Math.sin(t*2.1),1,1+o*Math.sin(t*2.1)),n.userData.time=t,n.userData.activeDrops=r,n.userData.activeRipples=i}D(B.initialTime);let O=!1;return{root:n,update:D,dispose(){O||(O=!0,m.dispose(),l.dispose(),u.dispose(),d.dispose(),o.dispose(),n.removeFromParent(),n.clear())}}}function gn(){let t=R.petals,n=R.seed+1;function r(){n+=1831565813;let e=Math.imul(n^n>>>15,1|n);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}let i=Array.from({length:t.capacity},(e,n)=>{let i=0,a=0,o=!1;for(let e=0;e<1e3;e++){let e=z.flowers.clusters[Math.floor(r()*z.flowers.clusters.length)],n=r()*Math.PI*2,s=r()*e.radius;if(i=e.center[0]+Math.cos(n)*s,a=e.center[1]+Math.sin(n)*s,kt(i,a,t.drift*Math.SQRT2+.05)){o=!0;break}}if(!o)throw Error(`Cannot fit a clear floating-petal corridor.`);return{x:i,z:a,phase:n*t.period/t.capacity,rotation:r()*Math.PI*2,size:.055+r()*.02}}),a=new P;a.setAttribute(`position`,new e([0,0,-.5,-.32,0,0,0,.035,.45,0,0,-.5,0,.035,.45,.32,0,0],3)),a.computeVertexNormals();let o=new _({color:F.flowerLight,side:2,toneMapped:!1});o.name=`courtyard-floating-petal`;let s=new fe(a,o,t.capacity);s.name=`courtyard-floating-petals`,s.castShadow=!1;let c=new oe;for(let e of i)c.expandByPoint(new N(e.x-t.drift,t.minHeight,e.z-t.drift)),c.expandByPoint(new N(e.x+t.drift,t.maxHeight,e.z+t.drift));c.expandByScalar(.05),s.boundingBox=c,s.boundingSphere=c.getBoundingSphere(new ne),s.userData.parameters=i;let l=new g,u=new N,d=new N,f=new A,p=new g,m=new N(.25,1,.15).normalize(),h=!1;return{mesh:s,update(e){let n=0;for(let r of i){let i=((e-r.phase)%t.period+t.period)%t.period;if(i>=t.lifetime)continue;let a=i/t.lifetime,o=Math.min(1,i/.6,(t.lifetime-i)/.7);u.set(r.x+Math.sin(i*.6+r.rotation)*t.drift,t.maxHeight+(t.minHeight-t.maxHeight)*a,r.z+Math.cos(i*.5+r.rotation)*t.drift),f.setFromAxisAngle(m,r.rotation+i*.25),d.setScalar(r.size*o),l.compose(u,f,d),s.setMatrixAt(n++,l)}s.count=n;for(let e=n;e<t.capacity;e++)s.setMatrixAt(e,p);s.instanceMatrix.needsUpdate=!0},dispose(){h||(h=!0,s.dispose(),a.dispose(),o.dispose(),s.removeFromParent())}}}function _n(e=`rim`){let t=e===`damp`,n=e===`shelf`,r=We(n?{top:G.colors.shelfTop,side:G.colors.shelfSide,shade:G.colors.shelfShade}:{top:G.colors.stoneTop,side:G.colors.stoneSide,shade:G.colors.stoneShade});r.name=n?`courtyard-pool-shelf-stone`:t?`courtyard-pool-damp-stone`:`courtyard-pool-stone`,r.customProgramCacheKey=()=>`${r.name}-v4`;let i=r.onBeforeCompile.bind(r);return r.onBeforeCompile=(e,r)=>{i(e,r);let a=V.fountain;Object.assign(e.uniforms,{uPoolStoneOrigin:{value:new l(a.position[0],a.position[2],Math.cos(a.rotationY),Math.sin(a.rotationY))},uPoolStoneLevels:{value:new l(a.position[1],a.waterHeight,a.baseHeight,a.innerRadius)},uPoolStoneWet:{value:new O(G.colors.wetStone)},uPoolStoneOld:{value:new O(G.colors.weathering)}});let o=`
      vec2 poolDelta = vArtWorldPosition.xz - uPoolStoneOrigin.xy;
      vec2 poolP = vec2(uPoolStoneOrigin.z * poolDelta.x - uPoolStoneOrigin.w * poolDelta.y,
                       uPoolStoneOrigin.w * poolDelta.x + uPoolStoneOrigin.z * poolDelta.y);
      vec2 poolN = vec2(uPoolStoneOrigin.z * worldNormal.x - uPoolStoneOrigin.w * worldNormal.z,
                       uPoolStoneOrigin.w * worldNormal.x + uPoolStoneOrigin.z * worldNormal.z);
      float poolY = vArtWorldPosition.y - uPoolStoneLevels.x;
      float side = 1.0 - smoothstep(.35, .85, worldNormal.y);
      float innerFace = 1.0 - smoothstep(-.08, .05, dot(poolN, poolP));
      float pedestal = 1.0 - smoothstep(.44, .58, max(abs(poolP.x), abs(poolP.y)));
      float wetNoise = artNoise(poolP * 13.0 + vec2(5.4, 8.1));
      float wetLine = 1.0 - smoothstep(uPoolStoneLevels.y + .018, uPoolStoneLevels.y + .065 + wetNoise * .025, poolY);
      float wet = wetLine * side * max(innerFace, pedestal);
      outgoingLight = mix(outgoingLight, mix(outgoingLight * .73, uPoolStoneWet, .22), wet * .72);
      ${t?`
      float aboveWater = poolY - uPoolStoneLevels.y;
      float tideEdge = .045 + .025 * wetNoise;
      float dampBand = (1.0 - smoothstep(.013, tideEdge + .033, aboveWater)) * side;
      vec3 soakedStone = mix(outgoingLight * .60, uPoolStoneWet * vec3(.73, .86, 1.02), .21);
      outgoingLight = mix(outgoingLight, soakedStone, dampBand * .82);
      float dryStone = smoothstep(.05, .14, aboveWater) * pedestal * side;
      outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.14, 1.04, .90), dryStone * .81);
      float seamContact = (1.0 - smoothstep(.006, .032, aboveWater)) * (1.0 - pedestal) * innerFace * side;
      outgoingLight = mix(outgoingLight, uPoolStoneWet * .62, seamContact * .26);
    `:``}
      ${n?`
      float atWater = 1.0 - smoothstep(.004, .027, abs(poolY - uPoolStoneLevels.y));
      outgoingLight = mix(outgoingLight, uPoolStoneWet, .09 + .23 * atWater);
    `:``}
      // Cool recess under the coping and chipped, dappled shade over the sun-facing stones.
      vec2 bank = vec2(dot(poolDelta, vec2(.96, -.28)), dot(poolDelta, vec2(.28, .96)));
      float grit = artNoise(poolP * 33. + vec2(7.2, 3.3));
      float cluster = artNoise(poolP * 5.8 + vec2(.7, 4.4));
      float broken = .38 * (wetNoise - .5) + .54 * (cluster - .5) + .25 * (grit - .5);
      float east = length((bank - vec2(2.48, -.87)) / vec2(.85, 1.30));
      float front = length((bank - vec2(.29, 2.67)) / vec2(.70, .32));
      float canopy = 1. - smoothstep(.94, 1.03, min(east, front) + broken);
      float gaps = smoothstep(.57, .77, cluster * .61 + grit * .39);
      canopy *= 1. - gaps * smoothstep(.56, .92, min(east, front));
      float underLip = (1. - smoothstep(.419, .468, poolY)) * innerFace;
      float seam = 1. - smoothstep(.006, .018, abs(poolY - .439 + (wetNoise - .5) * .009));
      vec3 slate = uPoolStoneWet * (.76 + .23 * wetNoise);
      outgoingLight = mix(outgoingLight, slate, (1. - pedestal) * max(.92 * canopy, max(.78 * underLip, seam * .91)));
      // The particle shell doesn't cast into the opaque depth atlas. Project its
      // soft footprint onto the top stone, leaving a warm sliver on the east side.
      vec2 underOrb = poolDelta - vec2(-.32, .045);
      float capShade = 1. - smoothstep(.345, .391, length(underOrb * vec2(.86, 1.)) + .046 * (grit - .5));
      outgoingLight = mix(outgoingLight, slate, capShade * pedestal * (1. - side) * .99);
      float contact = (1.0 - smoothstep(.005, .062 + .012 * wetNoise, poolY)) * side;
      outgoingLight *= mix(vec3(1.0), vec3(.76, .82, .68), contact);
      float capStep = (1.0 - smoothstep(.004, .018, abs(poolY - .44))) * side;
      outgoingLight *= 1.0 - capStep * .10;
      float chips = max(1.0 - smoothstep(.08, .28, length(poolP - vec2(.935, -2.259))),
                        1.0 - smoothstep(.08, .28, length(poolP + vec2(.935, -2.259))));
      float weather = chips * smoothstep(.48, .72, wetNoise) * smoothstep(.48, .56, poolY);
      outgoingLight = mix(outgoingLight, uPoolStoneOld, weather * .35);
    `,s=`outgoingLight *= 1.0 + vArtStoneTint * uArtStoneVariation;`;if(!e.fragmentShader.includes(s))throw Error(`Pool stone extension anchor changed.`);e.fragmentShader=e.fragmentShader.replace(`void main() {`,`
      uniform vec4 uPoolStoneOrigin; uniform vec4 uPoolStoneLevels;
      uniform vec3 uPoolStoneWet; uniform vec3 uPoolStoneOld;
    
void main() {`).replace(s,`${s}\n${o}`)},r}var vn=`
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
`,yn=`
  uniform vec2 uPoolFoamNormals[${G.shoreFoam.patches.length}];
  uniform vec4 uPoolFoamBands[${G.shoreFoam.patches.length}];
  uniform vec3 uPoolFoamPatterns[${G.shoreFoam.patches.length}];
  uniform vec3 uPoolFoamWhite;
  uniform vec3 uPoolFoamShade;

  float driftingFoamGrains(vec2 bank, float wave, float seed, float aa) {
    vec2 grid = vec2(bank.x, bank.y - wave * .62) * vec2(13.0, 32.0) + vec2(seed, 2.7);
    vec2 cell = floor(grid);
    float random = artHash(cell + 8.6);
    vec2 center = .25 + .5 * vec2(artHash(cell + 3.3), artHash(cell + 16.9));
    float radius = mix(.105, .21, artHash(cell + 4.8));
    float distanceToCenter = length(fract(grid) - center);
    float edge = radius + clamp(aa * 5.5, .035, .13);
    return smoothstep(.56, .76, random) * (1.0 - smoothstep(radius * .46, edge, distanceToCenter));
  }

  // The core tapers along the wall, with an uneven crest on the water side.
  float foamBand(vec2 bank, vec4 band, vec3 pattern, float aa) {
    float along = bank.x, across = bank.y;
    float seed = pattern.x;
    float taper = smoothstep(band.x - .045, band.x + .135, along)
      * (1.0 - smoothstep(band.y - .125, band.y + .035, along));
    float coarse = artNoise(vec2(along * 12.0 + seed * 3.0, 1.8));
    float grain = artNoise(vec2(along * 17.0 + seed, across * 55.0 + 4.3));
    float wave = .010 * sin(uPoolTime * 1.54 + along * 7.2 + seed)
      + .003 * sin(uPoolTime * 2.09 - along * 8.0 - seed);
    float reach = mix(band.z + .034, band.w, smoothstep(.12, .74, coarse))
      + (grain - .47) * .018 + wave;
    float contact = smoothstep(band.z - .018, band.z + .009, across);
    float crest = 1.0 - smoothstep(reach - .015, reach + .008 + aa * .26, across);
    float holes = smoothstep(.66, .94, grain) * smoothstep(reach - .042, reach + .001, across);
    float foam = contact * crest * (1.0 - holes * .82) * pattern.y;

    if (pattern.z > 0.0 && across > reach - .003 && across < reach + .052) {
      float fringe = smoothstep(reach - .003, reach + .016, across)
        * (1.0 - smoothstep(reach + .036, reach + .052, across));
      float grains = driftingFoamGrains(bank, wave, seed, aa);
      foam = max(foam, grains * fringe * pattern.z);
    }
    return foam * taper;
  }

  float samplePoolShoreFoam(vec2 p, float shoreDistance, float aa) {
    if (shoreDistance > .34) return 0.0;
    float foam = 0.0;
    for (int i = 0; i < ${G.shoreFoam.patches.length}; i++) {
      vec2 normal = uPoolFoamNormals[i];
      vec2 bank = vec2(dot(p, vec2(normal.y, -normal.x)), uPoolBoundary.x - dot(p, normal));
      vec4 band = uPoolFoamBands[i];
      if (bank.x < band.x - .045 || bank.x > band.y + .035 || bank.y > band.w + .078) continue;
      foam = max(foam, foamBand(bank, band, uPoolFoamPatterns[i], aa));
    }
    return foam;
  }
`;function bn(e){let n=Me(`water`);n.name=`courtyard-water-refined-surface`,n.userData.waterKind=`refined-surface`,n.customProgramCacheKey=()=>`courtyard-water-refined-surface-v9`;let r=n.onBeforeCompile.bind(n);return n.onBeforeCompile=(n,i)=>{r(n,i);let a=V.fountain,o=G.impact,s=G.waterOptics,c=G.cloudReflection,u=G.shoreFoam,d=G.windRipples,f=u.patches.map(({edge:e})=>{let n=(ot[e-1].side+.5)*Math.PI/4;return new t(Math.cos(n),-Math.sin(n))}),p=W.stones.map(({span:e,reach:n,bankY:r,lipY:i,fall:a,cut:o})=>{let s=e[0]*W.edgeLength,c=e[1]*W.edgeLength;return{bounds:new l(s,c,n,r),cut:new l(...o),grade:new t(a/(c-s),(i-r)/n)}});Object.assign(n.uniforms,{uPoolTime:e.time,uPoolImpacts:e.impacts,uPoolOrigin:{value:new l(a.position[0],a.position[2],Math.cos(a.rotationY),Math.sin(a.rotationY))},uPoolColorDrift:{value:G.flowSpeed},uPoolWind:{value:new t(...De)},uPoolWindRippleShape:{value:new l(d.wavelength,d.speed,d.halfWidth,d.strength)},uPoolWindRippleLight:{value:new O(d.light)},uPoolBoundary:{value:new l(a.innerRadius*Math.cos(Math.PI/8),...G.edgeGlintWidth,B.ripples.lifetime)},uPoolClearRadius:{value:new t(...G.clearWaterRadius)},uPoolDropFocus:{value:new t(...G.dropFocus)},uPoolRippleTiming:{value:new t(o.contactDuration,o.secondaryDelay)},uPoolRippleShape:{value:new l(o.startRadius,o.contactRadius,o.primaryHalfWidth,o.secondaryHalfWidth)},uPoolRippleGain:{value:new N(o.strength.contact,o.strength.primary,o.strength.secondary)},uPoolImpactLight:{value:new O(G.colors.impactLight)},uPoolShelfFrame:{value:new l(...W.origin,...W.tangent)},uPoolShelfPieces:{value:p.map(({bounds:e})=>e)},uPoolShelfCuts:{value:p.map(({cut:e})=>e)},uPoolShelfGrades:{value:p.map(({grade:e})=>e)},uPoolLevels:{value:new N(a.waterHeight,a.baseHeight,W.bedInset)},uPoolOptics:{value:new N(1/s.refractiveIndex,s.normalTilt,s.absorption)},uPoolCloudMotion:{value:new l(c.heightAboveWater,c.driftSpeed,c.driftRadius,c.waveInfluence)},uPoolRearCloud:{value:new t(...c.rearCenter)},uPoolNearCloud:{value:new t(...c.nearCenter)},uPoolCloudBody:{value:new O(c.body)},uPoolCloudEdge:{value:new O(c.edge)},uPoolFoamNormals:{value:f},uPoolFoamBands:{value:u.patches.map(({span:e,contact:t,reach:n})=>new l(...e,t,n))},uPoolFoamPatterns:{value:u.patches.map(({seed:e,opacity:t,fragments:n})=>new N(e,t,n))},uPoolFoamWhite:{value:new O(u.white)},uPoolFoamShade:{value:new O(u.shade)},uPoolShelfWater:{value:new O(G.colors.shelfWater)},uPoolSubmergedLip:{value:new O(G.colors.submergedLip)},uPoolShallow:{value:new O(G.colors.shallow)},uPoolBase:{value:new O(G.colors.base)},uPoolMiddle:{value:new O(G.colors.middle)},uPoolDeep:{value:new O(G.colors.deep)},uPoolShade:{value:new O(G.colors.shade)},uPoolWhite:{value:new O(G.colors.white)}});let m=`
      uniform float uPoolTime;
      uniform vec4 uPoolImpacts[${B.ripples.capacity}];
      uniform vec4 uPoolOrigin; uniform vec4 uPoolBoundary;
      uniform float uPoolColorDrift;
      uniform vec2 uPoolWind;
      // Wavelength, travel speed, half width, and highlight strength.
      uniform vec4 uPoolWindRippleShape;
      uniform vec3 uPoolWindRippleLight;
      uniform vec2 uPoolClearRadius;
      uniform vec2 uPoolDropFocus;
      // Contact duration and secondary delay.
      uniform vec2 uPoolRippleTiming;
      // Start radius, contact radius, and the two ring half-widths.
      uniform vec4 uPoolRippleShape;
      uniform vec3 uPoolRippleGain;
      uniform vec3 uPoolImpactLight;
      uniform vec4 uPoolShelfFrame;
      uniform vec4 uPoolShelfPieces[${W.stones.length}];
      uniform vec4 uPoolShelfCuts[${W.stones.length}];
      uniform vec2 uPoolShelfGrades[${W.stones.length}];
      uniform vec3 uPoolLevels;
      uniform vec3 uPoolOptics;
      uniform vec3 uPoolShelfWater;
      uniform vec3 uPoolSubmergedLip;
      uniform vec3 uPoolShallow; uniform vec3 uPoolBase; uniform vec3 uPoolMiddle;
      uniform vec3 uPoolDeep; uniform vec3 uPoolShade; uniform vec3 uPoolWhite;

      vec2 poolLocalXZ(vec2 direction) {
        return vec2(uPoolOrigin.z * direction.x - uPoolOrigin.w * direction.y,
                    uPoolOrigin.w * direction.x + uPoolOrigin.z * direction.y);
      }

      // Resolve the painted sky along the courtyard diagonal in fixed world space.
      vec2 poolSkyAxes(vec2 local) {
        vec2 world = vec2(dot(local, uPoolOrigin.zw), dot(local, vec2(-uPoolOrigin.w, uPoolOrigin.z)));
        return vec2(dot(world, vec2(.96, -.28)), dot(world, vec2(.28, .96)));
      }

      ${vn}
      ${yn}

      float shelfLipAt(float along, vec4 piece, vec4 cut) {
        float startCut = cut.y * (1.0 - clamp((along - piece.x) / cut.x, 0.0, 1.0));
        float endCut = cut.w * (1.0 - clamp((piece.y - along) / cut.z, 0.0, 1.0));
        return piece.z - startCut - endCut;
      }

      float shelfTopAt(vec2 bank, vec4 piece, vec2 grade) {
        return piece.w + dot(grade, vec2(bank.x - (piece.x + piece.y) * .5, bank.y));
      }

      vec3 shelfWaterBands(vec2 bank, vec4 piece, vec4 cut, vec2 grade, float aa) {
        float spanFade = smoothstep(piece.x - .13, piece.x + .047, bank.x)
          * (1.0 - smoothstep(piece.y - .047, piece.y + .13, bank.x));
        float lip = shelfLipAt(bank.x, piece, cut);
        float shallows = (1.0 - smoothstep(lip + .014, lip + .29, bank.y)) * spanFade;
        float slope = max(-grade.y, .001);
        float fromEntry = (uPoolLevels.x - shelfTopAt(bank, piece, grade)) / slope;
        float wetLip = (uPoolLevels.x - shelfTopAt(vec2(bank.x, lip), piece, grade)) / slope;
        float entrySpan = smoothstep(piece.x, piece.x + cut.x * .67, bank.x)
          * (1.0 - smoothstep(piece.y - cut.z * .67, piece.y, bank.x));
        float contact = smoothstep(-aa * .24, .007, fromEntry)
          * (1.0 - smoothstep(.009, .029 + aa * .28, fromEntry))
          * smoothstep(-aa * .25, .013, wetLip) * entrySpan;
        float crest = .035 + .007 * sin(uPoolTime * 1.68 + bank.x * 12.0 + piece.x * 7.5);
        float patches = artNoise(vec2(bank.x * 17.5, 1.37 + piece.x * 4.0));
        float foam = smoothstep(-aa * .2, .006, fromEntry)
          * (1.0 - smoothstep(crest * .45, crest + aa * .24, fromEntry))
          * (1.0 - smoothstep(wetLip - .008, wetLip + .006, fromEntry))
          * smoothstep(.006, .024, wetLip) * entrySpan
          * (.34 + .61 * smoothstep(.24, .72, patches));
        return vec3(shallows, contact, foam);
      }

      // The top plane and cut outline use the same grades and dimensions as the stone meshes.
      vec3 submergedShelf(vec2 bank, vec3 ray, vec4 piece, vec4 cut, vec2 grade, float bedPath, float aa) {
        float descent = dot(grade, ray.xz) - ray.y;
        if (descent <= .001) return vec3(bedPath, 0.0, 0.0);
        float path = (uPoolLevels.x - shelfTopAt(bank, piece, grade)) / descent;
        if (path < 0.0 || path >= bedPath) return vec3(bedPath, 0.0, 0.0);

        vec2 hit = bank + ray.xz * path;
        float lip = shelfLipAt(hit.x, piece, cut);
        float alongEdge = min(hit.x - piece.x, piece.y - hit.x);
        float frontEdge = lip - hit.y;
        float inset = min(min(alongEdge, frontEdge), hit.y + uPoolLevels.z);
        float soften = clamp(aa * .42, .002, .009);
        float face = smoothstep(-soften, soften, inset);
        float front = face * (1.0 - smoothstep(.004, .028 + soften, frontEdge));
        return vec3(path, face, front);
      }

      // Broken reflection of the eastern overhang. Keep the western half open to the sky.
      float reflectedBank(vec2 q, float grain, float aa) {
        float shadow = 1.69 + .16 * sin(q.y * 4.2 + .43)
          + .11 * sin(q.y * 8.2 + 1.36) + (grain - .5) * .21;
        float gap = smoothstep(.73, .86, artNoise(q * vec2(14., 9.) + vec2(.4, 5.1)));
        return smoothstep(shadow - aa, shadow + aa, q.x) * (1. - .87 * gap)
          * smoothstep(-1.47, -.93, q.y) * (1. - smoothstep(.61, .86, q.y));
      }

      // A sun-facing band of turbulent water curls around the square plinth.
      float plinthWash(vec2 p, vec2 q, float grain, float aa) {
        float d = length(p);
        float surge = sin(d * 24. - uPoolTime * 1.75 + grain * 2.);
        float lip = .522 + (grain - .5) * .084 + surge * .019;
        float crest = 1. - smoothstep(lip - .012, lip + .020 + aa * .38, d);
        float facing = smoothstep(-.40, -.18, q.x + q.y * .46);
        float wake = smoothstep(.56, .82, grain) * (1. - smoothstep(lip, lip + .12, d));
        return max(crest * (.06 + .94 * facing), wake);
      }

      float bankGlint(vec2 p, vec2 normal, vec2 segment, float offset, float phase, float aa) {
        float along = dot(p, vec2(normal.y, -normal.x));
        float across = uPoolBoundary.x - dot(p, normal);
        float lengthMask = smoothstep(segment.x - .036, segment.x + .06, along)
          * (1.0 - smoothstep(segment.y - .05, segment.y + .037, along));
        float widthMask = smoothstep(offset, offset + .013, across)
          * (1.0 - smoothstep(offset + uPoolBoundary.y, offset + uPoolBoundary.z + aa * .21, across));
        float brokenEdge = smoothstep(.29, .71, artNoise(vec2(along * 14.6, across * 3.7 + 4.1)));
        float shimmer = .78 + .22 * sin(uPoolTime * .87 + along * 14.5 + phase);
        return lengthMask * widthMask * brokenEdge * shimmer;
      }

      float rippleBand(float distanceToCenter, float radius, float halfWidth, float aa) {
        float distanceToRing = abs(distanceToCenter - radius);
        return 1.0 - smoothstep(max(halfWidth - aa * .22, halfWidth * .5), halfWidth + aa * .55, distanceToRing);
      }

      float windRippleLight(vec2 p, vec2 wind, vec3 normal, vec3 incident) {
        vec2 axes = vec2(dot(p, wind), dot(p, vec2(-wind.y, wind.x)));
        float travel = axes.x - uPoolTime * uPoolWindRippleShape.y;
        float curve = .055 * sin(axes.y * 4.25 + axes.x * .76)
          + .027 * sin(axes.y * 2.1 - axes.x * 3.4)
          + (artNoise(axes * vec2(1.6, 3.2) + vec2(8.2, 1.8)) - .5) * .035;
        float wavelength = uPoolWindRippleShape.x;
        float phase = travel + curve;
        float footprint = max(fwidth(phase), .003);
        float halfWidth = uPoolWindRippleShape.z;
        float distanceToCrest = abs(fract(phase / wavelength + .5) - .5) * wavelength;
        float crest = rippleBand(distanceToCrest, 0.0, halfWidth, footprint);
        // Widen the sample band and lower its intensity as it becomes subpixel.
        float coverage = halfWidth / (halfWidth + footprint * .36);
        float resolved = 1.0 - smoothstep(halfWidth * 2.2, halfWidth * 6.1, footprint);

        float breakup = artNoise(vec2(travel * 7.8, axes.y * 7.4) + vec2(3.2, 1.9));
        float groups = artNoise(axes * vec2(2.1, 2.7) + vec2(2.5, 9.0));
        float streaks = smoothstep(.49, .78, breakup) * mix(.25, 1.0, smoothstep(.25, .74, groups));
        vec2 sliding = vec2(travel * 11.4, (axes.y - uPoolTime * .085) * 7.4);
        float glint = smoothstep(.38, .81, artNoise(sliding + vec2(8.3, 3.1)));
        float facing = .72 + .28 * smoothstep(.35, .88, dot(-incident, normal));
        float slope = .74 + .26 * smoothstep(-.016, .014, dot(normal.xz, wind));
        return crest * coverage * mix(.58, 1.0, resolved) * streaks
          * mix(.35, 1.0, glint) * facing * slope * uPoolWindRippleShape.w;
      }

      // Light from the contact and rings, followed by their local influence on the wind ripples.
      vec2 samplePoolImpact(vec2 p, vec4 event, float aa) {
        float age = event.z;
        float lifetime = uPoolBoundary.w;
        if (event.w <= 0.0 || age < 0.0 || age >= lifetime) return vec2(0.0);

        vec2 offset = p - event.xy;
        float distanceToCenter = length(offset);
        float speed = ${B.ripples.speed.toFixed(2)};
        float radius = uPoolRippleShape.x + age * speed;
        float quietEnd = radius + .19;
        if (distanceToCenter > quietEnd) return vec2(0.0);
        float quiet = (1.0 - smoothstep(radius + .045, quietEnd, distanceToCenter))
          * smoothstep(0.0, .032, age) * (1.0 - smoothstep(.25, lifetime, age)) * event.w;
        float contactReach = uPoolRippleShape.y + aa * .35;
        float ringReach = radius + .004 + max(uPoolRippleShape.z, uPoolRippleShape.w) + aa * .55;
        if (distanceToCenter > max(contactReach, ringReach)) return vec2(0.0, quiet);

        float contact = 1.0 - smoothstep(uPoolRippleShape.y * .27, contactReach, distanceToCenter);
        contact *= mix(.45, 1.0, smoothstep(0.0, .016, age))
          * (1.0 - smoothstep(.027, uPoolRippleTiming.x, age)) * uPoolRippleGain.x;

        // Anchor the broken arcs to the landing point, even when the event changes slots.
        vec2 heading = offset / max(distanceToCenter, .002);
        vec2 seed = event.xy * 18.0 + vec2(7.1, 3.3);
        float arcShape = artNoise(heading * vec2(3.1, 4.5) + seed);
        float arcs = mix(.23, 1.0, smoothstep(.31, .63, arcShape));
        float primaryRadius = radius + (arcShape - .5) * .008;
        float primary = rippleBand(distanceToCenter, primaryRadius, uPoolRippleShape.z, aa);
        primary *= smoothstep(.006, .042, age) * (1.0 - smoothstep(.132, lifetime, age))
          * (1.0 - age * .58) * arcs * uPoolRippleGain.y;

        float ageAfterDelay = max(age - uPoolRippleTiming.y, 0.0);
        float trailingRadius = uPoolRippleShape.x + ageAfterDelay * speed * .94;
        float trailingArcs = smoothstep(.28, .65, artNoise(heading * vec2(3.8, 3.0) + seed + vec2(8.3, 2.2)));
        float trailing = rippleBand(distanceToCenter, trailingRadius, uPoolRippleShape.w, aa);
        trailing *= smoothstep(0.0, .041, ageAfterDelay) * (1.0 - smoothstep(.257, .575, age))
          * trailingArcs * uPoolRippleGain.z;
        return vec2(min(.92, max(contact, max(primary, trailing)) * event.w), quiet);
      }
    `,h=`
      vec2 delta = vArtWorldPosition.xz - uPoolOrigin.xy;
      vec2 p = poolLocalXZ(delta);
      float t = uPoolTime;
      vec2 drift = vec2(t, -t * .25) * uPoolColorDrift;
      float broad = artNoise(p * vec2(2.2, 1.6) + drift * .5 + vec2(3.7, 6.1));
      float aa = clamp(max(fwidth(p.x), fwidth(p.y)), .003, .12);
      float centerDistance = length(p);
      vec2 q = poolSkyAxes(p);
      // Advect short capillary facets over the longer waves without screen-space swimming.
      vec2 current = vec2(.07, -.12) * t;
      float facets = artNoise(q * vec2(11., 18.) + current);
      float grain = artNoise(q * vec2(24., 32.) - current * 1.4);
      vec2 warped = q + (vec2(facets, grain) - .5) * vec2(.12, .15);
      float reflection = reflectedBank(warped, grain, aa)
        * smoothstep(uPoolClearRadius.x, uPoolClearRadius.y, centerDistance);

      float shoreDistance = 10.0;
      for (int i = 0; i < 8; i++) {
        float angle = (float(i) + .5) * PI / 4.0;
        shoreDistance = min(shoreDistance, uPoolBoundary.x - dot(p, vec2(cos(angle), -sin(angle))));
      }
      vec2 shelfDelta = p - uPoolShelfFrame.xy;
      vec2 shelfTangent = uPoolShelfFrame.zw;
      vec2 shelfInward = vec2(shelfTangent.y, -shelfTangent.x);
      vec2 bank = vec2(dot(shelfDelta, shelfTangent), dot(shelfDelta, shelfInward));
      vec3 incoming = isOrthographic ? transformDirectionByInverseViewMatrix(vec3(0.0, 0.0, -1.0), viewMatrix)
        : normalize(vArtWorldPosition - cameraPosition);
      vec2 incidentXZ = poolLocalXZ(incoming.xz);
      vec3 localIncident = vec3(incidentXZ.x, incoming.y, incidentXZ.y);
      vec2 waterTilt = sin(vec2(dot(p, vec2(4.1, 5.3)), dot(p, vec2(-6.0, 2.5))) + vec2(t * .72, -t * .61))
        * uPoolOptics.y;
      vec3 waterNormal = normalize(vec3(waterTilt.x, 1.0, waterTilt.y));
      vec3 belowWater = refract(localIncident, waterNormal, uPoolOptics.x);
      float bedPath = (uPoolLevels.x - uPoolLevels.y) / max(-belowWater.y, .2);
      vec3 bankRay = vec3(dot(belowWater.xz, shelfTangent), belowWater.y, dot(belowWater.xz, shelfInward));
      vec3 shelf = vec3(0.0);
      vec3 nearestStone = vec3(bedPath, 0.0, 0.0);
      for (int i = 0; i < ${W.stones.length}; i++) {
        vec4 piece = uPoolShelfPieces[i];
        vec4 cut = uPoolShelfCuts[i];
        vec2 grade = uPoolShelfGrades[i];
        shelf = max(shelf, shelfWaterBands(bank, piece, cut, grade, aa));
        vec3 hit = submergedShelf(bank, bankRay, piece, cut, grade, bedPath, aa);
        if (hit.y > 0.0 && hit.x < nearestStone.x) nearestStone = hit;
      }
      float nearBank = 1.0 - smoothstep(.025, .27, shoreDistance + (broad - .5) * .047);
      float depth = (1.0 - exp(-bedPath * uPoolOptics.z)) * mix(.08, .68, smoothstep(.24, 1.43, shoreDistance));
      vec3 clearWater = mix(uPoolBase, uPoolMiddle, depth);
      clearWater = mix(clearWater, uPoolShallow, max(nearBank * .24, shelf.x * .82));
      vec3 submergedTone = mix(clearWater, uPoolShelfWater, exp(-nearestStone.x * uPoolOptics.z * 2.4));
      clearWater = mix(clearWater, submergedTone, nearestStone.y * .78);
      clearWater = mix(clearWater, uPoolSubmergedLip, nearestStone.z * .37);
      clearWater *= 1.02 + (broad - .5) * .083 + (facets - .5) * .032;
      clearWater = mix(clearWater, uPoolBase, smoothstep(.58, 1.12, -q.y) * .42);
      float reflectedShade = reflection * smoothstep(.17, .94, reflection);
      vec3 litWater = mix(clearWater, uPoolDeep, reflectedShade * .994);

      vec2 localWind = poolLocalXZ(uPoolWind);
      float dropZone = 1.0 - smoothstep(.19, .45, length(p - uPoolDropFocus));
      vec4 clouds = samplePoolClouds(p + (vec2(facets, grain) - .5) * .14, localIncident, waterTilt, localWind, aa);
      float clearMargin = smoothstep(.01, .12, shoreDistance) * (1. - dropZone * .45)
        * (1. - max(shelf.x, nearestStone.y) * .86);
      float viewResponse = .94 + .06 * smoothstep(.08, .48, 1. + localIncident.y);
      vec2 cloudOpacity = clouds.xy * vec2(.99, .96) * clearMargin * viewResponse
        * (1. - reflectedShade * .94);
      float cloudLight = max(cloudOpacity.x, cloudOpacity.y);
      float cloudBody = cloudOpacity.x >= cloudOpacity.y ? clouds.z : clouds.w;
      vec3 reflectedCloud = mix(uPoolCloudEdge, uPoolCloudBody, cloudBody);
      litWater = mix(litWater, reflectedCloud, cloudLight);

      float litBack = bankGlint(p, vec2(.382683, -.923880), vec2(-.19, .41), .075, .48, aa);
      float litCorner = bankGlint(p, vec2(.923880, .382683), vec2(-.39, .06), .174, 2.94, aa);
      float shelfArc = smoothstep(.29, .54, artNoise(vec2(bank.x * 14.5, 3.7)));
      float shelfPulse = .74 + .26 * sin(t * .79 - bank.x * 7.1);
      float shelfLight = shelf.y * shelfArc * shelfPulse;
      float shoreLight = max(max(litBack, litCorner) * .60, shelfLight * .34);
      float foam = max(samplePoolShoreFoam(p, shoreDistance, aa), shelf.z);
      float wash = plinthWash(p, q, grain, aa);
      float glintRemaining = 1.0 - smoothstep(.06, .64, foam) * .66;

      vec2 impactSample = vec2(0.0);
      for (int i = 0; i < ${B.ripples.capacity}; i++) {
        impactSample = max(impactSample, samplePoolImpact(p, uPoolImpacts[i], aa));
      }
      float impacts = impactSample.x * smoothstep(.012, .095, shoreDistance) * mix(1.0, .48, reflection);
      float openWater = smoothstep(.22, .46, shoreDistance) * (1.0 - max(shelf.x, nearestStone.y) * .87);
      float cloudResponse = 1.0 - smoothstep(.045, .40, cloudLight) * .94;
      float windLight = windRippleLight(p, localWind, waterNormal, localIncident) * openWater * cloudResponse
        * (1.0 - .76 * dropZone) * (1.0 - .62 * impactSample.y) * (1.0 - .65 * reflectedShade);
      float shoreWhite = shoreLight * .83 * glintRemaining;
      litWater = mix(litWater, uPoolWhite, shoreWhite);
      litWater = mix(litWater, uPoolWindRippleLight, windLight);
      vec3 shadedWater = mix(uPoolShade, uPoolDeep, .27 + reflectedShade * .57);
      shadedWater = mix(shadedWater, uPoolCloudEdge, cloudLight * .26);
      shadedWater = mix(shadedWater, uPoolWhite, shoreWhite * .24 + windLight * .32);
      // Shadows ripple at their edges while the stone and the actual shadow map stay fixed.
      float sun = getShadowMask();
      float penumbra = length((warped - vec2(-.60, -.08)) / vec2(.76, .36));
      float brokenShade = 1. - smoothstep(.92, 1.015, penumbra + .22 * (grain - .5));
      // The sky stays visible across the eastern column's cast shadow.
      float east = smoothstep(.02, .42, q.x) * (1. - smoothstep(1.47, 1.52, warped.x + .28 * (grain - .5) - .20 * sin(q.y * 4.6 + .69)));
      sun = max(sun, east) * (1. - .995 * brokenShade);
      vec3 water = mix(shadedWater, litWater, sun);

      // Sparse tilted glints get a dark trailing face, like a tiny mirrored wave.
      vec2 streak = vec2(q.x + q.y * .76, q.y - q.x * .45);
      vec2 fine = streak * vec2(30., 12.) + current;
      float crest = artNoise(fine);
      float cut = artNoise(fine + vec2(.68, .05));
      float shimmer = smoothstep(.55, .82, facets) * smoothstep(.08, .31, shoreDistance);
      float flash = smoothstep(.817, .899, crest) * shimmer;
      float trough = smoothstep(.807, .916, cut) * shimmer;
      water = mix(water, uPoolDeep, trough * .87);
      water = mix(water, uPoolWhite, flash);
      water = mix(water, mix(uPoolFoamShade, uPoolFoamWhite, sun), max(foam, wash));
      outgoingLight = mix(water, uPoolImpactLight, impacts);
    `,g=`outgoingLight = mix(uArtWaterShade, uArtWater, getShadowMask());`;if(!n.fragmentShader.includes(g))throw Error(`Pool surface extension anchor changed.`);n.fragmentShader=n.fragmentShader.replace(`void main() {`,`${m}\nvoid main() {`).replace(g,h)},n}function xn(e,t){let n=e.getObjectByName(`fountain`),r=n?.getObjectByName(`fountain-water`),i=n?.getObjectByName(`fountain-rim`);if(!n||!i||!(r instanceof h))throw Error(`Pool finish requires a complete fountain.`);let a=[];for(let e of[`base`,`rim-wall`,`pedestal-foot`,`pedestal`,`pedestal-cap`]){let t=n.getObjectByName(`fountain-${e}`);if(!(t instanceof h))throw Error(`Missing fountain ${e}.`);a.push(t)}i.traverse(e=>{e instanceof h&&typeof e.userData.poolEdge==`number`&&a.push(e)});let o=bn(t),s=_n(),c=_n(`damp`),l=_n(`shelf`),u=new Map;for(let e of[...a,r]){u.set(e,e.material);let t=e.name.startsWith(`fountain-pedestal`)||e.userData.poolBand===`lining`;e.material=e===r?o:e.userData.poolBand===`shelf`?l:t?c:s}let d=!1;return{metadata:{bindings:[...u.keys()].map(e=>({object:e.name,material:e.material.name})),newGeometries:0,newTextures:0,extraPasses:0},dispose(){if(!d){d=!0;for(let[e,t]of u)e.material=t;u.clear(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}}}var Q={period:32,speed:.22,softness:[.46,1.3],unionSoftness:.24,patches:[{along:-3,across:-1.4,radius:[4.6,3.3],density:1},{along:12,across:4.6,radius:[5.6,3.7],density:.88}],response:{ground:.12,stone:.075,foliage:.13,flower:.1,water:.075,orb:.05,jet:.045}},Sn=L.sun.position,Cn=[Sn[0]/Sn[1],Sn[2]/Sn[1]],wn=De,Tn=Q.period/Q.speed;function En(e){return(e*Q.speed%Q.period+Q.period)%Q.period}function Dn(e,t){let n=t,r={enabled:e,active:{value:+!!e},drift:{value:En(t)},failures:[],update(t){e&&t!==n&&(n=t,r.drift.value=En(t))},snapshot(){return{enabled:e,active:r.active.value,time:n,drift:r.drift.value,repeatSeconds:Tn,failures:[...r.failures]}}};return r}var $=e=>e.toFixed(10),On=e=>`vec2(${e.map($).join(`,`)})`,kn=`
  uniform float uCloudDrift;
  uniform float uCloudActive;
  float cloudSoftMin(float a, float b) {
    float h = max(${$(Q.unionSoftness)} - abs(a - b), 0.0) / ${$(Q.unionSoftness)};
    return min(a, b) - h * h * ${$(Q.unionSoftness*.25)};
  }
  float cloudPatch(vec2 point, vec2 center, vec2 radius) {
    vec2 q = point - center;
    q.x -= ${$(Q.period)} * floor(q.x / ${$(Q.period)} + .5);
    q /= radius;
    // Evaluate derivatives before the coherent empty-space branch. The cloud
    // is already fully clear outside these bounds, including the wrap seam.
    float aa = min(max(fwidth(q.x), fwidth(q.y)) * .75, .10);
    if (abs(q.x) > 1.8 || abs(q.y) > 1.6) return 0.0;
    vec2 b = (q - vec2(.48, -.16)) * vec2(1.3, 1.18);
    vec2 c = (q + vec2(.44, -.22)) * vec2(1.15, 1.38);
    float d = cloudSoftMin(cloudSoftMin(dot(q, q), dot(b, b)), dot(c, c));
    return 1.0 - smoothstep(${$(Q.softness[0])} - aa, ${$(Q.softness[1])} + aa, d);
  }
  float cloudCoverage(vec3 world) {
    vec2 projected = world.xz - world.y * ${On(Cn)};
    const vec2 direction = ${On(wn)};
    vec2 point = vec2(dot(projected, direction) - uCloudDrift,
                      dot(projected, vec2(-direction.y, direction.x)));
    ${Q.patches.map((e,t)=>`float c${t} = cloudPatch(point, ${On([e.along,e.across])}, ${On(e.radius)}) * ${$(e.density)};`).join(`
`)}
    return 1.0 - (1.0 - c0) * (1.0 - c1);
  }
`;function An(e,t,n,r){let i=`#include <opaque_fragment>`;if(!e.fragmentShader.includes(i)||!e.fragmentShader.includes(`void main() {`)||!e.vertexShader.includes(`vArtWorldPosition`))throw Error(`Cloud receiver shader anchor unavailable`);let a=t===`ground`?`mix(.08, 1.0, 1.0 - occlusion)`:t===`foliage`?`mix(.10, 1.0, 1.0 - plantOcclusion)`:t===`flower`?`mix(.10, 1.0, 1.0 - flowerOcclusion)`:`mix(.12, 1.0, cloudSceneShadow) * mix(.10, 1.0, smoothstep(.015, .32, cloudLuminance))`,o=t===`water`?` * mix(1.0, .30, smoothstep(.50, .90, cloudLuminance))`:``,s=`
    // CLOUD_SHADOW_FINISH: shared world field after the original material finish.
    float cloudLuminance = dot(outgoingLight, vec3(.2126, .7152, .0722));
    float cloudMask = cloudCoverage(vArtWorldPosition);
    float cloudAmount = cloudMask * ${$(n)} * (${a})${o} * uCloudActive;
    outgoingLight *= vec3(1.0) - cloudAmount * vec3(1.0, .96, .85);
    ${i}
  `,c=e.fragmentShader.replaceAll(`getShadowMask()`,`cloudSceneShadow`).replace(`void main() {`,`void main() {
float cloudSceneShadow = getShadowMask();`).replace(`#include <common>`,`#include <common>\n${kn}`).replace(i,s);e.uniforms.uCloudDrift=r.drift,e.uniforms.uCloudActive=r.active,e.fragmentShader=c}function jn(e){let t=new Map,n=!1;return{bind(r){!n&&e.enabled&&r.traverse(n=>{if(n instanceof h)for(let r of Array.isArray(n.material)?n.material:[n.material]){let n=r.userData.artSurface;if(!n||!(n in Q.response)||t.has(r))continue;let i=r.name===`courtyard-living-orb`?Q.response.orb:r.userData.waterKind===`jet`?Q.response.jet:Q.response[n],a=r.onBeforeCompile,o=r.customProgramCacheKey;t.set(r,{compile:a,key:o,data:r.userData.cloudShadow}),r.customProgramCacheKey=()=>`${o.call(r)}-cloud-shadow-v2-${i}`,r.onBeforeCompile=(t,o)=>{if(a.call(r,t,o),e.active.value)try{An(t,n,i,e)}catch(t){e.active.value=0,e.failures.push(`${r.name}: ${String(t)}`),console.warn(`Cloud shade unavailable; original surface lighting retained.`,t)}},r.userData.cloudShadow={surface:n,strength:i}}})},get metadata(){return{...e.snapshot(),materials:[...t.keys()].map(e=>({name:e.name,...e.userData.cloudShadow})),newGeometries:0,newTextures:0,extraPasses:0,extraDrawCalls:0}},dispose(){if(!n){n=!0;for(let[e,n]of t)e.onBeforeCompile=n.compile,e.customProgramCacheKey=n.key,n.data===void 0?delete e.userData.cloudShadow:e.userData.cloudShadow=n.data;t.clear()}}}}var Mn={routes:[{center:[-.6,1.3],radii:[7.2,5.5],height:4.45,rotation:.05,period:48,phase:.14,direction:1,span:.34,flapCycle:5.2,flapDuration:1.4,flapRate:1.7},{center:[.4,.7],radii:[6.1,6.4],height:5.1,rotation:-.65,period:54,phase:.55,direction:-1,span:.32,flapCycle:5.4,flapDuration:1.6,flapRate:1.9},{center:[-.4,1.1],radii:[7.8,4.9],height:5.75,rotation:.35,period:61,phase:.81,direction:1,span:.33,flapCycle:4.9,flapDuration:1.3,flapRate:1.6}],colors:{warm:`#F3EAC4`,light:`#F8FCED`,cool:`#7095A1`,tip:`#405B55`,beak:`#DCCB9D`},bodyRadius:.69,clearance:.25,desktopMargin:20,mobileMargin:14,fadePixels:26,minimumAlpha:.015},Nn=Math.PI*2,Pn=(e,t)=>(e%t+t)%t,Fn=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)};function In(){return{position:new N,tangent:new N,rotation:new A,euler:new n(0,0,0,`YXZ`),leftWing:0,rightWing:0,flap:0,bank:0,speed:0,scale:1,phase:0}}function Ln(e,t,n){let r=Mn.routes[t],i=Pn(e/r.period*r.direction+r.phase,1),a=Nn*i,o=Nn/r.period*r.direction,s=Math.cos(r.rotation),c=Math.sin(r.rotation),l=r.radii[0]*Math.cos(a)+.35*Math.sin(2*a),u=r.radii[1]*Math.sin(a),d=(-r.radii[0]*Math.sin(a)+.7*Math.cos(2*a))*o,f=r.radii[1]*Math.cos(a)*o,p=Pn(e+t*1.37,r.flapCycle),m=Fn(p/.22)*(1-Fn((p-r.flapDuration+.28)/.28)),h=Nn*r.flapRate*e+t*1.9,g=.08+m*(.54*Math.sin(h)-.04);n.position.set(r.center[0]+s*l-c*u,r.height+.055*Math.sin(2*a)+.016*m*Math.sin(h*2),r.center[1]+c*l+s*u),n.tangent.set(s*d-c*f,.11*o*Math.cos(2*a),c*d+s*f),n.speed=n.tangent.length(),n.tangent.normalize();let _=Math.atan2(n.tangent.x,n.tangent.z),v=-Math.atan2(n.tangent.y,Math.hypot(n.tangent.x,n.tangent.z)),y=-.18*r.direction*(.75+.25*Math.cos(2*a));return n.euler.set(v,_,y,`YXZ`),n.rotation.setFromEuler(n.euler),n.leftWing=g,n.rightWing=-g,n.flap=m,n.bank=y,n.scale=r.span,n.phase=i,n}function Rn(t){let n=[],r=[],i=[],a=0,o=Object.fromEntries(Object.entries(Mn.colors).map(([e,t])=>[e,new O(t)])),s=new N,c=new N,l=new N;function u(e,t,u,d){s.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),c.set(u[0]-e[0],u[1]-e[1],u[2]-e[2]),l.crossVectors(s,c).normalize();let f=o[d??(l.y>.3?`light`:l.y<-.3?`cool`:`warm`)];for(let o of[e,t,u])n.push(...o),r.push(f.r,f.g,f.b),i.push(a)}function d(e,t,n){let r=e.reduce((e,t)=>e.add(new N(...t)),new N).divideScalar(e.length);for(let[i,a,o]of t){let t=e[i],d=e[a],f=e[o];s.set(d[0]-t[0],d[1]-t[1],d[2]-t[2]),c.set(f[0]-t[0],f[1]-t[1],f[2]-t[2]),l.crossVectors(s,c),l.dot(new N(...t).sub(r))<0?u(t,f,d,n):u(t,d,f,n)}}function f(e,t,n,r=!1){let i=0;for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length];i+=n[0]*r[1]-r[0]*n[1]}i>0&&e.reverse();let a=e.map(([e,r])=>[e,t+n/2,r]),o=e.map(([e,r])=>[e,t-n/2,r]);for(let t=1;t<e.length-1;t++)u(a[0],a[t],a[t+1],r&&t===2?`tip`:`warm`),u(o[0],o[t+1],o[t],`cool`);for(let t=0;t<e.length;t++){let n=(t+1)%e.length;u(a[t],o[t],o[n],`cool`),u(a[t],o[n],a[n],`cool`)}}if((t===`body`||t===`all`)&&(d([[0,.02,.245],[0,.02,-.225],[.085,.02,0],[-.085,.02,0],[0,.105,.005],[0,-.065,-.005]],[[4,0,2],[4,2,1],[4,1,3],[4,3,0],[5,2,0],[5,1,2],[5,3,1],[5,0,3]]),d([[0,.115,.28],[-.055,.025,.2],[.055,.025,.2],[0,.035,.37]],[[0,1,2],[0,3,1],[0,2,3],[1,3,2]],`warm`),d([[0,.04,.345],[-.025,.025,.32],[.025,.025,.32],[0,.025,.415]],[[0,1,2],[0,3,1],[0,2,3],[1,3,2]],`beak`),f([[0,-.17],[.075,-.34],[0,-.305],[-.075,-.34]],.015,.014)),t!==`body`)for(let e of t===`all`?[-1,1]:[t===`left`?-1:1])a=e,f([[0,.1],[e*.22,.035],[e*.425,-.095],[e*.3,-.19],[e*.05,-.08]],.025,.018,!0);let p=new P;return p.name=`courtyard-bird-${t}`,p.setAttribute(`position`,new e(n,3)),p.setAttribute(`color`,new e(r,3)),t===`all`&&p.setAttribute(`birdPart`,new e(i,1)),p.computeVertexNormals(),p.computeBoundingBox(),p.computeBoundingSphere(),p}function zn(){let e=new D({color:16777215,vertexColors:!0,flatShading:!0,transparent:!0,depthTest:!0,depthWrite:!1,alphaTest:.012,toneMapped:!1});return e.name=`courtyard-birds`,e.customProgramCacheKey=()=>`courtyard-birds-hinge-v2`,e.color.multiplyScalar(1.5),e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float birdAlpha; attribute float birdWing; attribute float birdPart; varying float vBirdAlpha;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBirdAlpha = birdAlpha;
if (abs(birdPart) > 0.5) {
  float angle = -birdPart * birdWing;
  float c = cos(angle), s = sin(angle);
  transformed.xy = mat2(c, s, -s, c) * transformed.xy;
  transformed += vec3(birdPart * 0.075, 0.0, 0.015);
}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vBirdAlpha;`).replace(`#include <alphatest_fragment>`,`diffuseColor.a *= vBirdAlpha;
#include <alphatest_fragment>`)},e}var Bn=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function Vn(e,t,n,r){let i=Bn((Math.min(e-r.bounds.left,r.bounds.right-e,t-r.bounds.top,r.bounds.bottom-t)+n)/Math.max(1,n*2));for(let a of r.avoid){let o=Math.max(a.left-e,e-a.right,a.top-t,t-a.bottom)-n-r.margin;i*=Bn(o/Mn.fadePixels)}return i}function Hn(){let e=new r;e.name=`courtyard-birds`;let t=Rn(`all`),n=zn(),i=new f(new Float32Array(3),1).setUsage(j),a=new f(new Float32Array(3),1).setUsage(j);t.setAttribute(`birdAlpha`,i),t.setAttribute(`birdWing`,a);let o=new fe(t,n,3);o.name=`courtyard-birds-complete`,o.castShadow=!1,o.receiveShadow=!1,o.instanceMatrix.setUsage(j),o.boundingBox=new oe(new N(-11,3.8,-10),new N(11,6.2,11)),o.boundingSphere=o.boundingBox.getBoundingSphere(new ne),e.add(o);let s=Mn.routes.map(()=>In()),c=s.map(()=>({x:0,y:0,radius:0,alpha:0})),l=new N,u=new N,d=new g,p=NaN,m=NaN,h=``,_=!1;return{root:e,metadata:{birds:3,newGeometries:1,newTextures:0,maximumColorDrawCalls:1,extraPasses:0,castsShadows:!1,trianglesPerBird:t.getAttribute(`position`).count/3},update(e){if(!(_||e===p)){p=e;for(let t=0;t<s.length;t++)Ln(e,t,s[t])}},present(t,n){if(_||m===p&&h===n.key)return;m=p,h=n.key;let r=n.bounds.right-n.bounds.left,f=n.bounds.bottom-n.bounds.top,g=0;for(let e=0;e<s.length;e++){let p=s[e],m=c[e];l.copy(p.position).project(t),m.x=n.bounds.left+(l.x*.5+.5)*r,m.y=n.bounds.top+(.5-l.y*.5)*f,m.radius=p.scale*Mn.bodyRadius*Math.abs(t.projectionMatrix.elements[5])*f*.5,m.alpha=l.z<-1||l.z>1?0:Vn(m.x,m.y,m.radius,n),m.alpha<Mn.minimumAlpha||(d.compose(p.position,p.rotation,u.setScalar(p.scale)),o.setMatrixAt(g,d),i.setX(g,m.alpha),a.setX(g,p.leftWing),g++)}o.count=g,e.visible=g>0,g&&(o.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0,a.needsUpdate=!0)},snapshot(){return{time:p,visible:o.count,poses:s.map((e,t)=>({id:t,position:e.position.toArray(),rotation:e.rotation.toArray(),leftWing:e.leftWing,rightWing:e.rightWing,flap:e.flap,bank:e.bank,scale:e.scale,speed:e.speed,phase:e.phase,screen:{...c[t]}}))}},dispose(){_||(_=!0,o.dispose(),t.dispose(),n.dispose(),e.removeFromParent(),e.clear())}}}function Un(){let t=[],r=[],i=new N(...L.sun.position).normalize(),a=new N(0,1,0),o=new O(`#80729c`),s=new ee,c=new M(1,10,7),l=new g,u=new N,d=new N,f=new N,p=new N,m=new O;function y(e,n,a,s,c=new A){let h=new g().compose(new N(...a),c,new N(...s)).premultiply(l),_=e.getAttribute(`position`),v=e.index,y=new O(n);for(let e=0;e<v.count;e+=3){d.fromBufferAttribute(_,v.getX(e)).applyMatrix4(h),f.fromBufferAttribute(_,v.getX(e+1)).applyMatrix4(h),p.fromBufferAttribute(_,v.getX(e+2)).applyMatrix4(h),t.push(d.x,d.y,d.z,f.x,f.y,f.z,p.x,p.y,p.z),u.crossVectors(f.sub(d),p.sub(d)).normalize();let n=u.dot(i);m.copy(y),n<.12?m.multiply(o).lerp(y,u.y>0?.48:.2):n>.72&&m.multiplyScalar(1.22);for(let e=0;e<3;e++)r.push(m.r,m.g,m.b)}}function b(e,t,n,r=0){y(s,e,t,n,new A().setFromAxisAngle(new N(0,0,1),r))}function x(e,t,n){y(c,e,t,n)}function S(e,t,n,r,i=r){let o=new N(...n).sub(new N(...t)),s=o.length(),c=o.clone().multiplyScalar(.5).add(new N(...t)),l=new v(i,r,s,8);y(l,e,c.toArray(),[1,1,1],new A().setFromUnitVectors(a,o.normalize())),l.dispose()}let C=`#ffc793`,w=`#302037`,T=`#fff0cf`,E=`#ffc458`,D=`#794137`,k=`#364870`;function j(e,t){let r=l.clone();l.multiply(new g().makeTranslation(0,e,0)).multiply(new g().makeRotationFromEuler(new n(-.32,t?-.23:.26,t?.1:-.07)));let i=t?`#e49a49`:`#ab3f25`;x(t?`#9caed6`:`#782333`,[0,.016,-.045],[.215,.235,.196]),x(C,[0,-.021,.033],[.166,.169,.158]);for(let e of[-1,1])b(w,[e*.064,-.033,.177],[.032,.053,.018]),b(T,[e*.064,-.019,.188],[.013,.014,.007]),b(`#f38e77`,[e*.102,-.069,.146],[.042,.016,.016]),x(i,[e*.159,-.008,.089],[.044,.138,.052]),t?(S(`#8598c2`,[e*.13,.14,-.04],[e*.188,.31,-.11],.09,.012),S(`#f4e9d4`,[e*.171,.078,.077],[e*.202,-.182,.041],.042,.035)):x(`#9b3222`,[e*.153,-.064,-.042],[.064,.155,.138]);b(`#b3524b`,[0,-.096,.171],[.037,.012,.012]),x(t?`#b5c6df`:`#bf4825`,[0,.113,-.011],[.222,.144,.21]);for(let e=-2;e<=2;e++){let t=e*.062;S(i,[t,.111,.13],[t-.031,.015+e%2*.012,.189-t*t*2.6],.053,.009)}t||(x(`#a5341d`,[0,.107,-.214],[.12,.105,.105]),b(E,[.157,.105,.133],[.052,.084,.027],-.38)),l.copy(r)}let te=V.fountain,ne=te.baseHeight+te.rimHeight;l.makeRotationY(1.19).setPosition(te.position[0]+2.36,ne,.028),S(`#553752`,[0,.035,0],[0,.32,-.044],.163,.123),S(w,[0,.008,0],[0,.083,0],.19,.17);for(let e of[-1,1]){let t=e*.085,n=e>0?.278:.352;S(k,[t,.067,.03],[t,.055,.313],.087,.064),S(w,[t,.065,.307],[t,-.231,n],.064,.043),S(D,[t,-.127,n],[t,-.28,n],.067,.052),x(`#552f32`,[t,-.28,n+.052],[.064,.067,.113]),S(`#8d3045`,[e*.12,.326,-.041],[e*.21,.191,-.066],.075,.054),S(C,[e*.21,.19,-.066],[e*.23,.045,-.052],.048,.031),x(C,[e*.23,.036,-.03],[.052,.038,.063])}S(E,[0,.323,-.033],[0,.386,-.033],.132,.102),j(.528,!1);let re=V.columns[1].position;l.makeRotationY(-.36).setPosition(re[0]-.39,0,re[2]+.73);for(let e of[-1,1]){let t=e*.084,n=e<0?.062:-.044;S(w,[t,.065,n],[t,.57,0],.054,.079),S(D,[t,.054,n],[t,.234,n],.056,.077),x(`#593238`,[t,.061,n+.036],[.069,.061,.119]),S(T,[t,.215,n],[t,.25,n],.078,.072)}S(k,[0,.39,0],[0,.86,0],.201,.125),S(T,[0,.413,0],[0,.45,0],.204,.191),S(`#8598c2`,[0,.656,-.032],[0,.879,0],.228,.123),S(`#ce4e45`,[0,.811,0],[0,.913,0],.151,.132),b(D,[0,.672,.172],[.237,.167,.057],-.15),b(T,[0,.68,.18],[.203,.152,.059],-.15);for(let e of[-1,1])S(k,[e*.153,.719,.037],[e*.181,.578,.119],.068,.052),S(T,[e*.181,.578,.119],[e*.075,.65,.213],.051,.038),x(C,[e*.075,.65,.218],[.041,.047,.041]);j(1.054,!0),s.dispose(),c.dispose();let ie=new P;ie.setAttribute(`position`,new e(t,3)),ie.setAttribute(`color`,new e(r,3));let ae=new _({vertexColors:!0}),oe=new h(ie,ae);return oe.name=`courtyard-travellers`,oe.castShadow=!0,{mesh:oe,dispose(){ie.dispose(),ae.dispose()}}}function Wn(e={},t=`legacy`,n=`legacy`,r=!1,i=!1){let a=we(e),o=Dn(r&&a.options.enabled,a.time.value),s=jn(o),l=new le;l.background=new O(F.grassBase);let u=new ie;u.position.set(...I.camera.position),u.lookAt(...I.camera.target),u.near=I.camera.near,u.far=I.camera.far;let d=new ue(I.ground.size,I.ground.size),f=Ne(a),p=new h(d,f);p.name=`courtyard-ground`,p.rotation.x=-Math.PI/2,p.receiveShadow=!0,l.add(p);let m=Ge(),g=bt(m,a);l.add(g.root);let _;if(t===`refined`)try{_=xn(l,m)}catch(e){console.warn(`Pool finish unavailable; original fountain retained.`,e)}let v=hn(m,n);l.add(v.root);let y=Un();l.add(y.mesh);let b=new c(F.highlight,F.stoneShade,L.fill.intensity);b.name=`courtyard-fill`;let x=new de(F.highlight,L.sun.intensity);x.name=`courtyard-sun`,x.position.set(...L.sun.position),x.castShadow=L.shadows.enabled;let S=L.shadows;x.shadow.mapSize.setScalar(S.mapSize),x.shadow.camera.left=-S.extent,x.shadow.camera.right=S.extent,x.shadow.camera.top=S.extent,x.shadow.camera.bottom=-S.extent,x.shadow.camera.near=S.near,x.shadow.camera.far=S.far,x.shadow.bias=S.bias,x.shadow.normalBias=S.normalBias,x.shadow.radius=S.radius,l.add(b,x,x.target);let C=I.camera.viewHeight,w=1;function T(e){w=e;let t=C/2;u.left=-t*e,u.right=t*e,u.top=t,u.bottom=-t,u.updateProjectionMatrix()}T(1),u.updateMatrixWorld(!0);let E=jt(u,a);l.add(E.root);let D=a.options.enabled&&a.options.petals?gn():void 0;D&&(D.update(a.time.value),l.add(D.mesh)),s.bind(l);let k;if(i&&a.options.enabled)try{k=Hn(),k.update(a.time.value),l.add(k.root)}catch(e){console.warn(`Birds unavailable; original courtyard retained.`,e)}let A=!1;return{scene:l,camera:u,setAspect:T,setViewHeight(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`Camera view height must be positive.`);e!==C&&(C=e,T(w))},update(e){v.update(e),a.time.value=e,o.update(e),k?.update(e),D?.update(e)},waterState:m,fountainStyle:_?`refined`:t===`refined`?`fallback`:`legacy`,fountainMetadata:_?.metadata,orbStyle:v.root.userData.orbStyle??(n===`legacy`?`legacy`:`fallback`),orbMetadata:v.root.userData.orbMetadata,environmentState:a,cloudShadows:s,birds:k,dispose(){A||(A=!0,s.dispose(),k?.dispose(),a.canopyField.dispose(),d.dispose(),f.dispose(),_?.dispose(),g.dispose(),E.dispose(),v.dispose(),y.dispose(),D?.dispose(),x.shadow.dispose(),l.clear())}}}var Gn=[320,384,448,720,960],Kn={resolution:960,finish:`clean`,finishes:{clean:{levels:0,dither:0},soft:{levels:64,dither:.18}}};function qn(e){let t=Number(e.get(`pixelSize`));return{resolution:Gn.some(e=>e===t)?t:Kn.resolution,finish:e.get(`finish`)===`soft`?`soft`:Kn.finish,storage:`auto`}}function Jn(n,r){let a=r.storage!==`byte`&&n.extensions.has(`EXT_color_buffer_float`),s=new u(1,1,{type:a?o:p,minFilter:re,magFilter:re,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});s.texture.colorSpace=a?i:C,s.texture.name=`courtyard-pixel-scene`;let c=new P;c.setAttribute(`position`,new e([-1,-1,0,3,-1,0,-1,3,0],3)),c.setAttribute(`uv`,new e([0,0,2,0,0,2],2));let l=Kn.finishes[r.finish],d=new w({name:`courtyard-pixel-output`,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uScene:{value:s.texture},uSampleSize:{value:new t(1,1)},uLevels:{value:l.levels},uDither:{value:l.dither}},vertexShader:`
      varying vec2 vPixelUv;
      void main() {
        vPixelUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uScene;
      uniform vec2 uSampleSize;
      uniform float uLevels;
      uniform float uDither;
      varying vec2 vPixelUv;
      float bayer2(vec2 p) {
        vec2 b = mod(p, 2.0);
        return mod(2.0 * b.x + 3.0 * b.y, 4.0);
      }
      void main() {
        vec2 cell = clamp(floor(vPixelUv * uSampleSize), vec2(0.0), uSampleSize - 1.0);
        vec2 centerUv = (cell + 0.5) / uSampleSize;
        vec3 linearColor = texture2D(uScene, centerUv).rgb;
        vec3 displayColor = linearToOutputTexel(vec4(linearColor, 1.0)).rgb;
        if (uLevels > 1.0) {
          float threshold = (4.0 * bayer2(cell) + bayer2(floor(cell / 2.0)) + 0.5) / 16.0 - 0.5;
          float steps = uLevels - 1.0;
          displayColor = floor(clamp(displayColor + threshold * uDither / steps, 0.0, 1.0) * steps + 0.5) / steps;
        }
        gl_FragColor = vec4(displayColor, 1.0);
      }
    `}),f=new le,m=new ie(-1,1,1,-1,0,1),g=new h(c,d);g.frustumCulled=!1,f.add(g);let _=!1,v=0;function y(){s.dispose(),c.dispose(),d.dispose()}return{releaseGpuResources:y,resize(e,t){let n=Math.min(1,r.resolution/Math.max(e,t)),i=Math.max(1,Math.round(e*n)),a=Math.max(1,Math.round(t*n));(i!==s.width||a!==s.height)&&(s.setSize(i,a),d.uniforms.uSampleSize.value.set(i,a),v++)},render(e,t){n.setRenderTarget(s),n.render(e,t),n.setRenderTarget(null),n.render(f,m)},getInfo(){return{sampleWidth:s.width,sampleHeight:s.height,designResolution:r.resolution,finish:r.finish,storage:a?`linear-half-float`:`srgb8`,minFilter:`nearest`,magFilter:`nearest`,mipmaps:!1,levels:l.levels,dither:l.dither,allocations:v}},dispose(){_||(_=!0,y(),f.clear())}}}function Yn(e){let t=new Set,n=new Set,r=new Set;e.traverse(e=>{if(e instanceof h||e instanceof T){t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material])n.add(t)}e instanceof fe&&e.dispose(),e instanceof de&&(e.shadow.map?.dispose(),e.shadow.mapPass?.dispose())});for(let e of t)e.dispose();for(let e of n){for(let t of Object.values(e))t instanceof y&&r.add(t);if(e instanceof w)for(let t of Object.values(e.uniforms)){let e=Array.isArray(t.value)?t.value:[t.value];for(let t of e)t instanceof y&&r.add(t)}e.dispose()}for(let e of r)e.dispose()}function Xn(e,n,r,i=qn(new URLSearchParams),a){let o=new pe({antialias:!1,alpha:!1});o.outputColorSpace=C,o.toneMapping=0,o.shadowMap.enabled=!0,o.shadowMap.type=1,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.info.autoReset=!1;let s=Jn(o,i),c=new t,l=o.domElement;l.setAttribute(`role`,`img`),l.setAttribute(`aria-label`,`固定俯视庭院：石柱和粉紫小花围绕八边形喷泉，蓝白水面流动，草花随风轻摆，树影边缘缓慢变化，可暂停整个场景动效。`),e.append(l);let u=n,d=!1,f=!1,p=!1,m=!1,h=!0,g,_,v,y=0,b=0,x=0,S=0;function w(){v!==void 0&&cancelAnimationFrame(v),v=void 0,y=0}function T(){d||f||m||h||!g||v!==void 0||y===0||(v=requestAnimationFrame(e=>{v=void 0,y--,d||f||m||h||(g?.(e),T())}))}function E(){d||f||m||h||!g||(y=Math.max(y,2),T())}function D(){let e=!d&&!f&&!m;(!e||h)&&w(),o.setAnimationLoop(e&&h&&g?g:null),e&&!h&&E()}function O(){let t=e.getBoundingClientRect();if(t.width<=0||t.height<=0||d)return;let n=Math.min(window.devicePixelRatio||1,be.maxDevicePixelRatio),i=Math.max(1,Math.floor(t.width)),a=Math.max(1,Math.floor(t.height));(i!==b||a!==x||n!==S)&&(b=i,x=a,S=n,o.setPixelRatio(n),o.setSize(i,a,!1),o.getDrawingBufferSize(c),s.resize(c.x,c.y)),l.dataset.renderMode=u;let f=s.getInfo();l.dataset.sampleWidth=String(u===`pixel`?f.sampleWidth:c.x),l.dataset.sampleHeight=String(u===`pixel`?f.sampleHeight:c.y),l.dataset.pixelProfile=String(f.designResolution),l.dataset.finish=f.finish,r(t.width/t.height),E()}function k(t){t.preventDefault(),f=!0,p=!0,e.dataset.renderState=`context-lost`,D(),s.releaseGpuResources(),_&&Yn(_),a?.(`context-lost`)}function A(){f=!1,b=0,o.shadowMap.needsUpdate=!0,a?.(`restored`),O(),D()}l.addEventListener(`webglcontextlost`,k),l.addEventListener(`webglcontextrestored`,A);let j=new ResizeObserver(O);j.observe(e),window.addEventListener(`resize`,O);let M;function ee(){M?.removeEventListener(`change`,N),M=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),M.addEventListener(`change`,N)}function N(){ee(),O()}return ee(),O(),{canvas:l,setMode(e){u=e,O()},setAnimating(e){h=e,D()},setSuspended(e){m!==e&&(m=e,D())},renderOnce(){g?.(performance.now()),E()},getStats(){return{geometries:o.info.memory.geometries,textures:o.info.memory.textures,programs:o.info.programs?.length??0,calls:o.info.render.calls,triangles:o.info.render.triangles,mode:u,outputWidth:o.domElement.width,outputHeight:o.domElement.height,pixel:u===`pixel`?s.getInfo():null}},start(t,n,r){_=t,g=i=>{d||f||m||(r?.(i),o.info.reset(),u===`pixel`?s.render(t,n):(o.setRenderTarget(null),o.render(t,n)),e.dataset.renderState=`ready`,p&&(p=!1,a?.(`ready`),E()))},D()},dispose(){d||(d=!0,w(),j.disconnect(),window.removeEventListener(`resize`,O),M.removeEventListener(`change`,N),l.removeEventListener(`webglcontextlost`,k),l.removeEventListener(`webglcontextrestored`,A),o.setAnimationLoop(null),g=void 0,_=void 0,s.dispose(),o.dispose(),!o.getContext().isContextLost()&&o.extensions.has(`WEBGL_lose_context`)&&o.forceContextLoss(),l.remove())}}}function Zn(e,t=B.maxFrameDelta){let n=e,r=null;return{get time(){return n},resetTimestamp(){r=null},tick(e,i){let a=r===null?0:Math.min(t,Math.max(0,(e-r)/1e3));return r=e,i&&(n+=a),n}}}function Qn(e,t,n=!1,r={}){let i=window.matchMedia(`(prefers-reduced-motion: reduce)`),a=Zn(t),o=n||r.retainReducedPause&&i.matches?!0:null,s=!1;function c(){return{playing:!document.hidden&&!(o??i.matches),hidden:document.hidden,reducedMotion:i.matches}}function l(){s||(a.resetTimestamp(),e(c()))}function u(){i.matches&&o!==!0&&(o=r.retainReducedPause?!0:null),l()}return document.addEventListener(`visibilitychange`,l),i.addEventListener(`change`,u),{get state(){return c()},get time(){return a.time},advance(e){return a.tick(e,c().playing)},resetTimestamp:a.resetTimestamp,toggle(){o=!(o??i.matches),l()},dispose(){s||(s=!0,document.removeEventListener(`visibilitychange`,l),i.removeEventListener(`change`,u))}}}export{he as C,ge as S,be as _,Mn as a,ve as b,Nt as c,Y as d,Pt as f,Se as g,B as h,Wn as i,X as l,We as m,Xn as n,en as o,$e as p,qn as r,tn as s,Qn as t,Mt as u,I as v,me as w,_e as x,ye as y};