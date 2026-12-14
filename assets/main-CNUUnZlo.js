import{G as e,Gn as t,Ln as n,Qn as r,Sn as i,Wn as a,Xn as o,Zn as ee,a as te,an as ne,ar as s,ct as c,dr as l,er as re,ft as u,i as d,in as f,lt as p,on as ie,or as m,rn as h,t as ae,ur as g,ut as oe}from"./AssetRegistry-DttX2JRc.js";var _;(function(e){e[e.GLSL=0]=`GLSL`,e[e.WGSL=1]=`WGSL`})(_||={});var se=class{wetness=.72;wear=.55;debugMode=`off`;listeners=new Set;subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setWetness(e){this.wetness=Math.min(1,Math.max(0,e)),this.notify()}setWear(e){this.wear=Math.min(1,Math.max(0,e)),this.notify()}setDebugMode(e){this.debugMode=e,this.notify()}notify(){for(let e of this.listeners)e()}},v=`
precision highp float;

attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;

uniform mat4 world;
uniform mat4 worldViewProjection;

varying vec3 vPositionW;
varying vec3 vNormalW;
varying vec2 vUV;

void main(void) {
  vec4 worldPosition = world * vec4(position, 1.0);
  vPositionW = worldPosition.xyz;
  vNormalW = normalize(mat3(world) * normal);
  vUV = uv;
  gl_Position = worldViewProjection * vec4(position, 1.0);
}
`,ce=`
#extension GL_OES_standard_derivatives : enable
precision highp float;

varying vec3 vPositionW;
varying vec3 vNormalW;
varying vec2 vUV;

uniform vec3 cameraPosition;
uniform vec4 uvScaleOffset;
uniform float roomDepth;
uniform float roomWidth;
uniform float roomHeight;
uniform float cubeRotation;
uniform float cubeFlipY;
uniform float emissiveIntensity;
uniform float cityRandomEnabled;
uniform float cityRandomTime;
uniform samplerCube interiorCube;

float roomHash(vec3 cell) {
  return fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}

vec3 nonZeroRay(vec3 ray) {
  return vec3(
    ray.x >= 0.0 ? max(ray.x, 0.00001) : min(ray.x, -0.00001),
    ray.y >= 0.0 ? max(ray.y, 0.00001) : min(ray.y, -0.00001),
    ray.z >= 0.0 ? max(ray.z, 0.00001) : min(ray.z, -0.00001)
  );
}

void main(void) {
  vec2 roomUV = clamp(vUV * uvScaleOffset.xy + uvScaleOffset.zw, 0.001, 0.999);

  vec3 dpdx = dFdx(vPositionW);
  vec3 dpdy = dFdy(vPositionW);
  vec2 duvdx = dFdx(vUV);
  vec2 duvdy = dFdy(vUV);

  vec3 normalW = normalize(vNormalW);
  vec3 rawTangent = dpdx * duvdy.y - dpdy * duvdx.y;
  vec3 rawBitangent = -dpdx * duvdy.x + dpdy * duvdx.x;

  vec3 tangentCandidate =
    rawTangent - normalW * dot(normalW, rawTangent);
  float tangentLengthSquared = dot(tangentCandidate, tangentCandidate);
  vec3 fallbackAxis = abs(normalW.y) < 0.999
    ? vec3(0.0, 1.0, 0.0)
    : vec3(1.0, 0.0, 0.0);
  vec3 fallbackTangent = normalize(cross(fallbackAxis, normalW));
  vec3 tangent = mix(
    fallbackTangent,
    tangentCandidate * inversesqrt(max(tangentLengthSquared, 1e-8)),
    step(1e-8, tangentLengthSquared)
  );
  float handedness =
    dot(cross(normalW, tangent), rawBitangent) < 0.0 ? -1.0 : 1.0;
  vec3 bitangent = normalize(cross(normalW, tangent)) * handedness;

  vec3 worldRay = normalize(vPositionW - cameraPosition);
  vec3 roomRay = normalize(vec3(
    dot(worldRay, tangent),
    dot(worldRay, bitangent),
    abs(dot(worldRay, -normalW))
  ));

  vec3 rayOrigin = vec3(roomUV * 2.0 - 1.0, -0.999);
  vec3 shapedRay = nonZeroRay(vec3(
    roomRay.x / max(roomWidth, 0.001),
    roomRay.y / max(roomHeight, 0.001),
    roomRay.z / max(roomDepth, 0.001)
  ));

  vec3 t0 = (-vec3(1.0) - rayOrigin) / shapedRay;
  vec3 t1 = ( vec3(1.0) - rayOrigin) / shapedRay;
  vec3 tFar = max(t0, t1);
  float hitDistance = min(tFar.x, min(tFar.y, tFar.z));
  vec3 roomHit = rayOrigin + shapedRay * hitDistance;

  vec3 sampleDirection = normalize(roomHit);
  sampleDirection.y *= cubeFlipY;
  float c = cos(cubeRotation);
  float s = sin(cubeRotation);
  sampleDirection.xz = mat2(c, -s, s, c) * sampleDirection.xz;

  vec3 interiorLinear = textureCube(interiorCube, sampleDirection).rgb;
  vec2 borderDistance = min(roomUV, 1.0 - roomUV);
  float frameAO = smoothstep(0.0, 0.055, min(borderDistance.x, borderDistance.y));
  float depthFade = exp(-0.09 * hitDistance);
  vec3 color = interiorLinear * emissiveIntensity;
  color *= mix(0.55, 1.0, frameAO);
  color *= mix(0.78, 1.0, depthFade);
  vec3 roomCell = floor(vPositionW / vec3(2.0, 3.0, 2.0));
  float roomPeriod = mix(
    4.5,
    13.0,
    roomHash(roomCell + vec3(19.7, 3.1, 8.3))
  );
  float roomOffset =
    roomHash(roomCell + vec3(5.2, 17.4, 2.6)) * roomPeriod;
  float roomClock = (cityRandomTime + roomOffset) / roomPeriod;
  float roomStep = floor(roomClock);
  float roomProgress = fract(roomClock);
  float previousLit = step(
    0.42,
    roomHash(roomCell + vec3((roomStep - 1.0) * 7.0, (roomStep - 1.0) * 3.0, (roomStep - 1.0) * 11.0))
  );
  float nextLit = step(
    0.42,
    roomHash(roomCell + vec3(roomStep * 7.0, roomStep * 3.0, roomStep * 11.0))
  );
  float transitionLength = mix(
    0.035,
    0.11,
    roomHash(roomCell + vec3(11.8, 4.6, 23.9))
  );
  float roomLit = mix(
    previousLit,
    nextLit,
    smoothstep(0.0, transitionLength, roomProgress)
  );
  color *= mix(1.0, mix(0.035, 1.0, roomLit), cityRandomEnabled);

  gl_FragColor = vec4(color, 1.0);
}
`,le=class{texture;material;roomTextureUrl;constructor(t,n){this.texture=new e(n.roomTextureUrl,t,256,!1,!1,!1,!1),this.roomTextureUrl=n.roomTextureUrl,this.material=new i(n.name,t,{vertexSource:v,fragmentSource:ce,spectorName:n.name},{attributes:[`position`,`normal`,`uv`],uniforms:[`world`,`worldViewProjection`,`cameraPosition`,`uvScaleOffset`,`roomDepth`,`roomWidth`,`roomHeight`,`cubeRotation`,`cubeFlipY`,`emissiveIntensity`,`cityRandomEnabled`,`cityRandomTime`],samplers:[`interiorCube`]}),this.material.setTexture(`interiorCube`,this.texture),this.material.setVector4(`uvScaleOffset`,new l(...n.uvScaleOffset??[1.435474,1,-.217737,0])),this.material.setFloat(`roomDepth`,n.roomDepth),this.material.setFloat(`roomWidth`,n.roomWidth??1),this.material.setFloat(`roomHeight`,n.roomHeight??1),this.material.setFloat(`cubeRotation`,n.cubeRotation??0),this.material.setFloat(`cubeFlipY`,n.flipY===!1?1:-1),this.material.setFloat(`emissiveIntensity`,n.emissiveIntensity??1),this.material.setFloat(`cityRandomEnabled`,0),this.material.setFloat(`cityRandomTime`,0),this.material.backFaceCulling=!1,this.material.onBindObservable.add(()=>{let e=t.activeCamera?.globalPosition??g.ZeroReadOnly;this.material.setVector3(`cameraPosition`,e)})}setIntensity(e){this.material.setFloat(`emissiveIntensity`,e)}setCityRandom(e,t){this.material.setFloat(`cityRandomEnabled`,+!!e),this.material.setFloat(`cityRandomTime`,t)}setRoomTexture(t){if(t===this.roomTextureUrl)return;let n=this.texture;this.texture=new e(t,this.material.getScene(),256,!1,!1,!1,!1),this.roomTextureUrl=t,this.material.setTexture(`interiorCube`,this.texture),n.dispose()}setRoomDimensions(e,t,n){this.material.setFloat(`roomWidth`,e),this.material.setFloat(`roomHeight`,t),this.material.setFloat(`roomDepth`,n)}setCubeRotation(e){this.material.setFloat(`cubeRotation`,e)}setUvScaleOffset(e,t,n,r){this.material.setVector4(`uvScaleOffset`,new l(e,t,n,r))}setFlipY(e){this.material.setFloat(`cubeFlipY`,e?-1:1)}dispose(){this.material.dispose(),this.texture.dispose()}};function ue(e,t){let n=document.querySelector(`#app`);if(!n)throw Error(`Missing #app mount point`);let r=document.querySelector(`#renderCanvas`);if(!r)throw Error(`Missing rendering canvas`);r.setAttribute(`aria-label`,`Interactive downtown shader scene`),n.insertAdjacentHTML(`beforeend`,`
    <div class="vignette" aria-hidden="true"></div>
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark">DT</span>
        <div>
          <strong>Downtown</strong>
          <span>Material systems</span>
        </div>
      </div>
      <div class="scene-state">
        <span class="pulse"></span>
        <span id="statusText">Preparing city assets</span>
      </div>
    </header>
    <aside class="control-panel" aria-labelledby="surfacePanelTitle">
      <div class="panel-heading">
        <div class="panel-kicker" id="surfacePanelTitle">Surface conditions</div>
        <button class="panel-toggle" type="button" aria-expanded="true" aria-controls="surfacePanelBody" aria-label="Collapse left panel">Collapse</button>
      </div>
      <div class="panel-body" id="surfacePanelBody">
      <h1>After the rain</h1>
      <p class="lede">Inspect authored wear, wet-road reflections, and view-dependent rooms in one dusk scene.</p>

      <label class="range-control">
        <span><b>Wetness</b><output id="wetnessValue">72%</output></span>
        <input id="wetnessRange" type="range" min="0" max="100" value="72" />
      </label>

      <label class="range-control">
        <span><b>Wear</b><output id="wearValue">55%</output></span>
        <input id="wearRange" type="range" min="0" max="100" value="55" />
      </label>

      <label class="range-control">
        <span><b>Light intensity</b><output id="lightIntensityValue">2.10</output></span>
        <input id="lightIntensityRange" type="range" min="0" max="4" step="0.05" value="2.1" />
      </label>

      <div class="field">
        <span class="field-label">Diagnostic view</span>
        <div class="segmented" id="debugModes">
          <button class="active" data-debug="off">Beauty</button>
          <button data-debug="wear">Wear mask</button>
          <button data-debug="wetness">Wet mask</button>
        </div>
      </div>

      <div class="field">
        <span class="field-label">Camera</span>
        <div class="segmented two" id="cameraModes">
          <button class="active" data-camera="orbit">Orbit</button>
          <button data-camera="walk">Walk</button>
        </div>
      </div>

      <div class="field">
        <span class="field-label">Screen-space reflections</span>
        <div class="segmented two" id="ssrModes">
          <button class="active" data-ssr="off" aria-pressed="true">Off</button>
          <button data-ssr="on" aria-pressed="false">On</button>
        </div>
      </div>

      <div class="hint">
        <span>Controls</span>
        <p id="controlHint">Drag to orbit · wheel to zoom</p>
      </div>
      </div>
    </aside>
    <aside class="interior-panel" aria-labelledby="interiorPanelTitle">
      <div class="panel-heading">
        <div>
          <div class="panel-kicker">Window system</div>
          <h2 id="interiorPanelTitle">Fake interior</h2>
        </div>
        <div class="panel-actions">
          <button class="panel-toggle" type="button" aria-expanded="true" aria-controls="interiorPanelBody" aria-label="Collapse right panel">Collapse</button>
        </div>
      </div>
      <div class="panel-body" id="interiorPanelBody">
      <p class="panel-description">Tune the selected window material. Changes apply immediately and remain independent per variant.</p>
      <label class="checkbox-control">
        <input id="environmentTextureEnabled" type="checkbox" checked />
        <span>Use environment texture</span>
      </label>
      <label class="checkbox-control">
        <input id="windowReflectionsEnabled" type="checkbox" />
        <span>Reflect windows on asphalt</span>
      </label>
      <label class="range-control compact">
        <span><b>Reflection intensity</b><output id="windowReflectionIntensityValue">2.50&times;</output></span>
        <input id="windowReflectionIntensity" type="range" min="0" max="5" step="0.05" value="2.5" />
      </label>

      <label class="select-control distribution-control">
        <span>Window distribution</span>
        <select id="interiorDistribution">
          <option value="mixed">Mixed (authored)</option>
          <option value="swap">Swap groups</option>
          <option value="city">Real city</option>
          <option value="lit1">All lit interior 1</option>
          <option value="lit2">All lit interior 2</option>
          <option value="dark">All dark</option>
        </select>
      </label>

      <div class="select-grid">
        <label class="select-control">
          <span>Edit variant</span>
          <select id="interiorVariant">
            <option value="lit1">Lit interior 1</option>
            <option value="lit2">Lit interior 2</option>
            <option value="dark">Dark interior</option>
          </select>
        </label>
        <label class="select-control">
          <span>Room panorama</span>
          <select id="interiorTexture">
            <option value="lit1">Lit room 1</option>
            <option value="lit2">Lit room 2</option>
            <option value="dark">Dark room</option>
          </select>
        </label>
      </div>

      <section class="control-section" aria-labelledby="roomGeometryTitle">
        <h3 id="roomGeometryTitle">Room geometry</h3>
        <div class="three-column-controls">
        <label class="range-control compact">
          <span><b>Width</b><output data-interior-output="roomWidth">1.00&times;</output></span>
          <input data-interior-control="roomWidth" type="range" min="0.25" max="3" step="0.05" value="1" />
        </label>
        <label class="range-control compact">
          <span><b>Height</b><output data-interior-output="roomHeight">1.00&times;</output></span>
          <input data-interior-control="roomHeight" type="range" min="0.25" max="3" step="0.05" value="1" />
        </label>
        <label class="range-control compact">
          <span><b>Depth</b><output data-interior-output="roomDepth">1.60&times;</output></span>
          <input data-interior-control="roomDepth" type="range" min="0" max="4" step="0.05" value="1.6" />
        </label>
        </div>
      </section>

      <section class="control-section" aria-labelledby="roomLookTitle">
        <h3 id="roomLookTitle">Panorama</h3>
        <div class="two-column-controls">
        <label class="range-control compact">
          <span><b>Cube rotation</b><output data-interior-output="cubeRotation">0&deg;</output></span>
          <input data-interior-control="cubeRotation" type="range" min="-180" max="180" step="1" value="0" />
        </label>
        <label class="range-control compact">
          <span><b>Emission</b><output data-interior-output="emissiveIntensity">1.14&times;</output></span>
          <input data-interior-control="emissiveIntensity" type="range" min="0" max="3" step="0.01" value="1.14" />
        </label>
        </div>
        <div class="inline-control">
          <span>Vertical orientation</span>
          <div class="segmented two" id="interiorFlip">
            <button data-flip="false" aria-pressed="false">Normal</button>
            <button class="active" data-flip="true" aria-pressed="true">Flipped</button>
          </div>
        </div>
      </section>

      <section class="control-section" aria-labelledby="uvTitle">
        <h3 id="uvTitle">UV normalization</h3>
        <div class="two-column-controls">
          <label class="range-control compact">
            <span><b>Scale X</b><output data-interior-output="uvScaleX">1.435</output></span>
            <input data-interior-control="uvScaleX" type="range" min="0.25" max="3" step="0.005" value="1.435474" />
          </label>
          <label class="range-control compact">
            <span><b>Scale Y</b><output data-interior-output="uvScaleY">1.000</output></span>
            <input data-interior-control="uvScaleY" type="range" min="0.25" max="3" step="0.005" value="1" />
          </label>
          <label class="range-control compact">
            <span><b>Offset X</b><output data-interior-output="uvOffsetX">-0.218</output></span>
            <input data-interior-control="uvOffsetX" type="range" min="-1" max="1" step="0.005" value="-0.217737" />
          </label>
          <label class="range-control compact">
            <span><b>Offset Y</b><output data-interior-output="uvOffsetY">0.000</output></span>
            <input data-interior-control="uvOffsetY" type="range" min="-1" max="1" step="0.005" value="0" />
          </label>
        </div>
      </section>

      <button class="secondary-action" id="resetInterior" type="button">Reset selected variant</button>
      </div>
    </aside>
    <footer class="telemetry">
      <span><i></i> WebGL2</span>
      <span id="reflectionMode">IBL / SSR off</span>
      <span id="fpsValue">-- FPS</span>
    </footer>
  `),document.querySelectorAll(`.panel-toggle`).forEach(e=>{let t=document.getElementById(e.getAttribute(`aria-controls`)),n=e.closest(`aside`),r=n.classList.contains(`control-panel`)?`left`:`right`;e.addEventListener(`click`,()=>{let i=e.getAttribute(`aria-expanded`)!==`true`;e.setAttribute(`aria-expanded`,String(i)),e.setAttribute(`aria-label`,`${i?`Collapse`:`Expand`} ${r} panel`),e.textContent=i?`Collapse`:`Expand`,t.hidden=!i,n.classList.toggle(`is-collapsed`,!i)})});let i=document.querySelector(`#wetnessRange`),a=document.querySelector(`#wetnessValue`),o=document.querySelector(`#wearRange`),ee=document.querySelector(`#wearValue`),te=document.querySelector(`#lightIntensityRange`),ne=document.querySelector(`#lightIntensityValue`),s=document.querySelector(`#environmentTextureEnabled`),c=document.querySelector(`#windowReflectionsEnabled`),l=document.querySelector(`#windowReflectionIntensity`),re=document.querySelector(`#windowReflectionIntensityValue`);s.addEventListener(`change`,()=>{t.setEnvironmentEnabled(s.checked)}),c.addEventListener(`change`,()=>{t.setWindowReflectionsEnabled(c.checked)}),l.addEventListener(`input`,()=>{let e=Number(l.value);re.value=`${e.toFixed(2)}×`,t.setWindowReflectionIntensity(e)}),te.addEventListener(`input`,()=>{let e=Number(te.value);ne.value=e.toFixed(2),t.setLightIntensity(e)}),i.addEventListener(`input`,()=>{let t=Number(i.value);a.value=`${t}%`,e.setWetness(t/100)}),o.addEventListener(`input`,()=>{let t=Number(o.value);ee.value=`${t}%`,e.setWear(t/100)}),document.querySelector(`#debugModes`)?.addEventListener(`click`,t=>{let n=t.target.closest(`button[data-debug]`);if(!n)return;let r=n.dataset.debug;document.querySelectorAll(`#debugModes button`).forEach(e=>e.classList.toggle(`active`,e===n)),e.setDebugMode(r)}),document.querySelector(`#cameraModes`)?.addEventListener(`click`,e=>{let n=e.target.closest(`button[data-camera]`);if(!n)return;let r=n.dataset.camera;document.querySelectorAll(`#cameraModes button`).forEach(e=>e.classList.toggle(`active`,e===n)),document.querySelector(`#controlHint`).textContent=r===`orbit`?`Drag to orbit · wheel to zoom`:`WASD to move · drag to look`,t.setCameraMode(r)}),document.querySelector(`#ssrModes`)?.addEventListener(`click`,e=>{let n=e.target.closest(`button[data-ssr]`);if(!n)return;let r=n.dataset.ssr===`on`;document.querySelectorAll(`#ssrModes button`).forEach(e=>{let t=e===n;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))}),document.querySelector(`#reflectionMode`).textContent=r?`IBL / SSR on`:`IBL / SSR off`,t.setSsrEnabled(r)});let u=`lit1`,d=document.querySelector(`#interiorVariant`),f=document.querySelector(`#interiorDistribution`),p=document.querySelector(`#interiorTexture`),ie={roomWidth:e=>`${e.toFixed(2)}×`,roomHeight:e=>`${e.toFixed(2)}×`,roomDepth:e=>`${e.toFixed(2)}×`,cubeRotation:e=>`${Math.round(e*180/Math.PI)}°`,emissiveIntensity:e=>`${e.toFixed(2)}×`,uvScaleX:e=>e.toFixed(3),uvScaleY:e=>e.toFixed(3),uvOffsetX:e=>e.toFixed(3),uvOffsetY:e=>e.toFixed(3)},m=()=>{let e=t.getInteriorState(u);d.value=u,p.value=e.texture,document.querySelectorAll(`[data-interior-control]`).forEach(t=>{let n=t.dataset.interiorControl,r=e[n];t.value=String(n===`cubeRotation`?r*180/Math.PI:r);let i=document.querySelector(`[data-interior-output="${n}"]`);i&&(i.value=ie[n](r))}),document.querySelectorAll(`#interiorFlip button`).forEach(t=>{let n=t.dataset.flip===`true`===e.flipY;t.classList.toggle(`active`,n),t.setAttribute(`aria-pressed`,String(n))})};return d.addEventListener(`change`,()=>{u=d.value,m()}),f.addEventListener(`change`,()=>{t.setInteriorDistribution(f.value)}),p.addEventListener(`change`,()=>{t.updateInterior(u,{texture:p.value})}),document.querySelectorAll(`[data-interior-control]`).forEach(e=>{e.addEventListener(`input`,()=>{let n=e.dataset.interiorControl,r=Number(e.value),i=n===`cubeRotation`?r*Math.PI/180:r;t.updateInterior(u,{[n]:i});let a=document.querySelector(`[data-interior-output="${n}"]`);a&&(a.value=ie[n](i))})}),document.querySelector(`#interiorFlip`)?.addEventListener(`click`,e=>{let n=e.target.closest(`button[data-flip]`);n&&(t.updateInterior(u,{flipY:n.dataset.flip===`true`}),m())}),document.querySelector(`#resetInterior`)?.addEventListener(`click`,()=>{t.resetInterior(u),m()}),m(),{setStatus(e,t=!1){document.querySelector(`#statusText`).textContent=e,document.querySelector(`.scene-state`)?.classList.toggle(`ready`,t)},setFps(e){document.querySelector(`#fpsValue`).textContent=`${Math.round(e)} FPS`}}}var de=`
attribute vec4 color;
varying vec4 vWeatherMaskColor;
#ifdef UV2
varying vec2 vWeatherUv2;
#endif
`,fe=`
varying vec4 vWeatherMaskColor;
#ifdef UV2
varying vec2 vWeatherUv2;
#endif
uniform sampler2D weatherDripSampler;
uniform sampler2D weatherDamageNormalSampler;

float weatherOrganicNoise(vec2 uv) {
  mat2 detailRotation = mat2(
    0.956, -0.292,
    0.292, 0.956
  );
  float primary = texture2D(weatherDripSampler, uv).r;
  float detail = texture2D(
    weatherDripSampler,
    detailRotation * uv * 1.73 + vec2(0.31, 0.67)
  ).r;
  float breakup = texture2D(
    weatherDripSampler,
    vec2(uv.y, -uv.x) * 0.47 + vec2(0.79, 0.16)
  ).r;
  return primary * 0.58 + detail * 0.29 + breakup * 0.13;
}

float weatherTriplanarNoise(vec3 position, vec3 normal) {
  vec3 weights = pow(abs(normalize(normal)), vec3(4.0));
  weights /= max(weights.x + weights.y + weights.z, 0.00001);
  vec3 scaledPosition = position * 0.065;
  float xProjection = weatherOrganicNoise(scaledPosition.zy);
  float yProjection = weatherOrganicNoise(
    vec2(scaledPosition.z, -scaledPosition.x)
  );
  float zProjection = weatherOrganicNoise(scaledPosition.xy);
  return dot(
    vec3(xProjection, yProjection, zProjection),
    weights
  );
}

float weatherPuddlePattern(vec3 position) {
  mat2 puddleRotationA = mat2(
    0.866, -0.5,
    0.5, 0.866
  );
  mat2 puddleRotationB = mat2(
    0.707, 0.707,
    -0.707, 0.707
  );
  vec2 worldUv = position.xz;
  float broadShapeA = texture2D(
    weatherDripSampler,
    puddleRotationA * worldUv * 0.034 + vec2(0.13, 0.41)
  ).r;
  float broadShapeB = texture2D(
    weatherDripSampler,
    puddleRotationB * worldUv * 0.057 + vec2(0.67, 0.09)
  ).r;
  float edgeDetail = texture2D(
    weatherDripSampler,
    puddleRotationA * worldUv * 0.13 + vec2(0.37, 0.19)
  ).r;
  return smoothstep(
    0.48,
    0.7,
    broadShapeA * 0.5 +
    broadShapeB * 0.34 +
    edgeDetail * 0.16
  );
}

mat3 weatherCotangentFrame(vec3 normal, vec3 position, vec2 uv) {
  vec3 safeNormal = normalize(normal);
  vec3 dp1 = dFdx(position);
  vec3 dp2 = dFdy(position);
  vec2 duv1 = dFdx(uv);
  vec2 duv2 = dFdy(uv);
  vec3 dp2perp = cross(dp2, safeNormal);
  vec3 dp1perp = cross(safeNormal, dp1);
  vec3 tangent = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 bitangent = dp2perp * duv1.y + dp1perp * duv2.y;
  float frameLengthSquared = max(
    dot(tangent, tangent),
    dot(bitangent, bitangent)
  );

  vec3 fallbackAxis = abs(safeNormal.y) < 0.999
    ? vec3(0.0, 1.0, 0.0)
    : vec3(1.0, 0.0, 0.0);
  vec3 fallbackTangent = normalize(cross(fallbackAxis, safeNormal));
  vec3 fallbackBitangent = cross(safeNormal, fallbackTangent);

  float validFrame = step(1e-8, frameLengthSquared);
  float inverseFrameLength = inversesqrt(max(frameLengthSquared, 1e-8));
  tangent = mix(fallbackTangent, tangent * inverseFrameLength, validFrame);
  bitangent = mix(
    fallbackBitangent,
    bitangent * inverseFrameLength,
    validFrame
  );

  return mat3(tangent, bitangent, safeNormal);
}
`,pe=class extends h{controller;profile;dripTexture;damageNormalTexture;unsubscribe;constructor(e,t,n,r,i){super(e,`SurfaceWeathering`,180,void 0,!0,!0),this.controller=t,this.profile=n,this.dripTexture=r,this.damageNormalTexture=i,this.unsubscribe=t.subscribe(()=>{e.getScene().resetCachedMaterial()})}isCompatible(e){return e===_.GLSL}getAttributes(e){e.includes(r.ColorKind)||e.push(r.ColorKind)}getSamplers(e){e.push(`weatherDripSampler`,`weatherDamageNormalSampler`)}getUniforms(){return{ubo:[{name:`weatherWetness`,size:1,type:`float`},{name:`weatherWear`,size:1,type:`float`},{name:`weatherWearStrength`,size:1,type:`float`},{name:`weatherWetnessStrength`,size:1,type:`float`},{name:`weatherBaselineWear`,size:1,type:`float`},{name:`weatherProceduralWear`,size:1,type:`float`},{name:`weatherWearRoughnessBoost`,size:1,type:`float`},{name:`weatherWearColorStrength`,size:1,type:`float`},{name:`weatherWearDesaturation`,size:1,type:`float`},{name:`weatherWearContrast`,size:1,type:`float`},{name:`weatherPuddleStrength`,size:1,type:`float`},{name:`weatherWetRoughness`,size:1,type:`float`},{name:`weatherWetDarkening`,size:1,type:`float`},{name:`weatherDamageNormalStrength`,size:1,type:`float`},{name:`weatherDebugMode`,size:1,type:`float`}]}}bindForSubMesh(e){let t=this.controller.debugMode===`wear`?1:this.controller.debugMode===`wetness`?2:0;e.updateFloat(`weatherWetness`,this.controller.wetness),e.updateFloat(`weatherWear`,this.controller.wear),e.updateFloat(`weatherWearStrength`,this.profile.wearStrength),e.updateFloat(`weatherWetnessStrength`,this.profile.wetnessStrength),e.updateFloat(`weatherBaselineWear`,this.profile.baselineWear),e.updateFloat(`weatherProceduralWear`,this.profile.proceduralWear),e.updateFloat(`weatherWearRoughnessBoost`,this.profile.wearRoughnessBoost),e.updateFloat(`weatherWearColorStrength`,this.profile.wearColorStrength),e.updateFloat(`weatherWearDesaturation`,this.profile.wearDesaturation),e.updateFloat(`weatherWearContrast`,this.profile.wearContrast),e.updateFloat(`weatherPuddleStrength`,this.profile.puddleStrength),e.updateFloat(`weatherWetRoughness`,this.profile.wetRoughness),e.updateFloat(`weatherWetDarkening`,this.profile.wetDarkening),e.updateFloat(`weatherDamageNormalStrength`,this.profile.damageNormalStrength),e.updateFloat(`weatherDebugMode`,t),e.bindTexture(`weatherDripSampler`,this.dripTexture.getInternalTexture()),e.bindTexture(`weatherDamageNormalSampler`,this.damageNormalTexture.getInternalTexture())}getCustomCode(e,t){return t===_.WGSL?null:e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:de,CUSTOM_VERTEX_MAIN_BEGIN:`
          vWeatherMaskColor = color;
          #ifdef UV2
            vWeatherUv2 = uv2;
          #endif
        `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:fe,CUSTOM_FRAGMENT_BEFORE_LIGHTS:`
          float weatherNoise = weatherTriplanarNoise(vPositionW, normalW);
          float authoredWear = clamp(1.0 - vWeatherMaskColor.r, 0.0, 1.0);
          float authoredWetness = clamp(1.0 - vWeatherMaskColor.g, 0.0, 1.0);
          float proceduralWear = mix(0.35, 1.0, weatherNoise) * weatherProceduralWear;
          float wearMask = clamp(
            weatherBaselineWear + authoredWear * weatherWearStrength + proceduralWear,
            0.0,
            1.0
          ) * weatherWear;
          float wetCoverage = mix(1.0, authoredWetness, step(0.001, authoredWetness));
          float wetMask = clamp(
            wetCoverage * weatherWetnessStrength * weatherWetness,
            0.0,
            1.0
          );
          float upwardSurface = pow(
            clamp(geometricNormalW.y, 0.0, 1.0),
            8.0
          );
          float puddleMask =
            weatherPuddlePattern(vPositionW) *
            upwardSurface *
            weatherWetness *
            weatherPuddleStrength;
          vec3 weatherMasks = vec3(wearMask, wetMask, puddleMask);

          #ifdef UV2
            vec3 damageNormal = texture2D(weatherDamageNormalSampler, vWeatherUv2).xyz * 2.0 - 1.0;
            mat3 weatherTbn = weatherCotangentFrame(normalW, vPositionW, vWeatherUv2);
            vec3 damagedNormalW = normalize(weatherTbn * damageNormal);
            normalW = normalize(mix(
              normalW,
              damagedNormalW,
              wearMask * weatherDamageNormalStrength
            ));
          #endif
          normalW = normalize(mix(
            normalW,
            vec3(0.0, 1.0, 0.0),
            weatherMasks.z * 0.42
          ));
        `,"!float roughness=reflectivityOut\\.roughness;":`
          float roughness = clamp(
            reflectivityOut.roughness + weatherMasks.x * weatherWearRoughnessBoost,
            0.04,
            1.0
          );
          roughness = mix(roughness, weatherWetRoughness, weatherMasks.y);
          roughness = mix(roughness, 0.025, weatherMasks.z);
        `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
          if (weatherDebugMode > 0.5 && weatherDebugMode < 1.5) {
            finalColor = vec4(vec3(weatherMasks.x), 1.0);
          } else if (weatherDebugMode > 1.5) {
            finalColor = vec4(
              weatherMasks.z,
              weatherMasks.y,
              0.12,
              1.0
            );
          } else {
            float finalWearLuma = dot(
              finalColor.rgb,
              vec3(0.2126, 0.7152, 0.0722)
            );
            float wearPattern = smoothstep(0.18, 0.82, weatherNoise);
            float darkWearTone = mix(1.0, 0.48, weatherWearContrast);
            float lightWearTone = mix(1.0, 1.26, weatherWearContrast);
            float wearTone = mix(
              darkWearTone,
              lightWearTone,
              wearPattern
            );
            float wearVisualStrength =
              smoothstep(0.01, 0.32, weatherMasks.x) *
              weatherWearColorStrength;
            vec3 finalWornColor = mix(
              finalColor.rgb,
              vec3(finalWearLuma),
              weatherWearDesaturation
            );
            finalWornColor *= wearTone;
            finalColor.rgb = mix(
              finalColor.rgb,
              finalWornColor,
              wearVisualStrength
            );
            finalColor.rgb *= mix(
              1.0,
              weatherWetDarkening,
              weatherMasks.y
            );
            finalColor.rgb *= mix(1.0, 0.72, weatherMasks.z);
          }
        `}:null}dispose(e){this.unsubscribe(),super.dispose(e)}};function me(e){let t=e.getTotalVertices();if(t===0||e.isVerticesDataPresent(r.ColorKind))return;let n=new Float32Array(t*4);n.fill(1),e.setVerticesData(r.ColorKind,n,!1,4)}var he={wearStrength:0,wetnessStrength:0,baselineWear:0,proceduralWear:0,wearRoughnessBoost:0,wearColorStrength:0,wearDesaturation:0,wearContrast:0,puddleStrength:0,wetRoughness:.12,wetDarkening:.82,damageNormalStrength:0};function y(e){return e.includes(`Glass`)||e.includes(`FakeInterior`)||e.includes(`InteriorFloor`)||e.includes(`InteriorWall`)?null:e.includes(`StreetDecals`)?{...he,wetnessStrength:.32,puddleStrength:.2,wetRoughness:.2,wetDarkening:.92}:e.includes(`Asphalt`)?{...he,wetnessStrength:1,puddleStrength:1,wetRoughness:.08,wetDarkening:.7}:e.includes(`MetalConcrete`)?{wearStrength:.45,wetnessStrength:.78,baselineWear:.12,proceduralWear:.65,wearRoughnessBoost:.18,wearColorStrength:.95,wearDesaturation:.08,wearContrast:1.15,puddleStrength:.65,wetRoughness:.1,wetDarkening:.76,damageNormalStrength:.008}:e.includes(`RedBrick`)||e.includes(`Concrete`)||e.includes(`Trim`)?{wearStrength:.65,wetnessStrength:.42,baselineWear:.1,proceduralWear:.5,wearRoughnessBoost:.24,wearColorStrength:.72,wearDesaturation:.1,wearContrast:.78,puddleStrength:.4,wetRoughness:.16,wetDarkening:.8,damageNormalStrength:.006}:null}var b=`./assets/megakit/models`,x=`./assets/megakit/textures`;function S(e,t,n=0,r=1){e.position.copyFrom(t),e.rotationQuaternion=null,e.rotation.set(0,n,0),e.scaling.setAll(r)}function C(e){e.alpha=.22,e.metallic=0,e.roughness=.08,e.environmentIntensity=1.15,e.needDepthPrePass=!0,e.transparencyMode=c.PBRMATERIAL_ALPHABLEND}function ge(e,t,n,r){for(let t of e.meshes)t instanceof a&&t.getTotalVertices()>0&&(me(t),t.useVertexColors=!1,t.hasVertexAlpha=!1);for(let i of e.materials){if(!(i instanceof c))continue;if(i.name.includes(`Glass`)){C(i);continue}let e=y(i.name);e&&(i.environmentIntensity=1.35,new pe(i,t,e,n,r))}}function w(e,t){for(let n of e.multiMaterials)for(let e=0;e<n.subMaterials.length;e+=1){let r=n.subMaterials[e],i=r?t.get(r.name):void 0;i&&(n.subMaterials[e]=i)}for(let n of e.meshes){let e=n.material,r=e?t.get(e.name):void 0;r&&(n.material=r)}}function _e(e,t){for(let n of e.multiMaterials)for(let e=0;e<n.subMaterials.length;e+=1){let r=n.subMaterials[e];(r?.name.startsWith(`MI_FakeInterior`)||r?.name.startsWith(`FakeInterior_`))&&(n.subMaterials[e]=t)}ve(e.meshes,t)}function ve(e,n){for(let r of e){let e=r.material;if(e instanceof t)for(let t=0;t<e.subMaterials.length;t+=1){let r=e.subMaterials[t];(r?.name.startsWith(`MI_FakeInterior`)||r?.name.startsWith(`FakeInterior_`))&&(e.subMaterials[t]=n)}else(e?.name.startsWith(`MI_FakeInterior`)||e?.name.startsWith(`FakeInterior_`))&&(r.material=n)}}function T(e){for(let t of e)t.getTotalVertices()>0&&(t.checkCollisions=!0)}async function E(e){let r=new o(e),i=new se,a=new ae(r);r.clearColor=new m(.025,.035,.055,1),r.ambientColor=new s(.08,.1,.16),r.fogMode=o.FOGMODE_EXP2,r.fogDensity=.006,r.fogColor=new s(.09,.115,.16),r.collisionsEnabled=!0,r.gravity.set(0,0,0);let l=e.getRenderingCanvas();if(!l)throw Error(`Rendering canvas is unavailable.`);let f=new ie(`orbit-camera`,-.82,1.08,36,new g(3,8,0),r);f.lowerRadiusLimit=10,f.upperRadiusLimit=58,f.lowerBetaLimit=.45,f.upperBetaLimit=1.5,f.wheelDeltaPercentage=.01,f.panningSensibility=45,f.setPosition(new g(-18,10.5,18)),f.setTarget(new g(5.5,7,0));let h=new ne(`walk-camera`,new g(-1.5,1.8,4.5),r);h.setTarget(new g(6,4,0)),h.speed=.35,h.angularSensibility=2800,h.minZ=.05,h.applyGravity=!1,h.checkCollisions=!1,h.ellipsoid=new g(.45,.9,.45);let _=h.position.y;h.onAfterCheckInputsObservable.add(()=>{h.position.y=_});let v=new Set,ce=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`]),de=e=>{r.activeCamera===h&&ce.has(e.code)&&(v.add(e.code),e.preventDefault())},fe=e=>{v.delete(e.code)},pe=()=>v.clear();window.addEventListener(`keydown`,de),window.addEventListener(`keyup`,fe),window.addEventListener(`blur`,pe);let me=g.Forward(),he=g.Right(),y=new g,C=new g,E=new g,ye=r.onBeforeRenderObservable.add(()=>{r.activeCamera===h&&v.size!==0&&(h.getDirectionToRef(me,y),h.getDirectionToRef(he,C),y.y=0,C.y=0,y.normalize(),C.normalize(),E.setAll(0),v.has(`KeyW`)&&E.addInPlace(y),v.has(`KeyS`)&&E.subtractInPlace(y),v.has(`KeyD`)&&E.addInPlace(C),v.has(`KeyA`)&&E.subtractInPlace(C),E.lengthSquared()>0&&(E.normalize().scaleInPlace(4.5*e.getDeltaTime()/1e3),h.position.addInPlace(E),h.position.y=_))});r.activeCamera=f,f.attachControl(l,!0);let D=f,be=e=>{D.detachControl(),D=e===`orbit`?f:h,r.activeCamera=D,D.attachControl(l,!0),l.focus({preventScroll:!0})},O=null,xe=!1,Se=e=>{xe!==e&&(xe=e,O&&(e?r.postProcessRenderPipelineManager.attachCamerasToRenderPipeline(O.name,[f,h]):r.postProcessRenderPipelineManager.detachCamerasFromRenderPipeline(O.name,[f,h])))},k=oe.CreateFromPrefilteredData(`${x}/environmentSpecular.env`,r);r.environmentTexture=k,r.environmentIntensity=.72,r.imageProcessingConfiguration.toneMappingEnabled=!0,r.imageProcessingConfiguration.toneMappingType=re.TONEMAPPING_ACES,r.imageProcessingConfiguration.exposure=.82,r.imageProcessingConfiguration.contrast=1.18;let A=new u(`dusk-key`,new g(-.45,-.75,.35),r);A.position.set(10,28,-18),A.diffuse=new s(1,.63,.42),A.specular=new s(.85,.72,.64),A.intensity=2.1;let j=new te(`dusk-post`,!0,r,[f,h]);j.samples=2,j.fxaaEnabled=!0,j.bloomEnabled=!0,j.bloomThreshold=.82,j.bloomWeight=.17,j.bloomKernel=48,O=new d(`wet-ssr`,r,[f,h],!0),O.environmentTexture=k,O.strength=.72,O.maxDistance=70,O.maxSteps=96,O.step=2,O.thickness=.32,O.selfCollisionNumSkip=2,O.reflectivityThreshold=.02,O.blurDispersionStrength=.025,O.roughnessFactor=0,O.ssrDownsample=1,O.blurDownsample=1,r.postProcessRenderPipelineManager.detachCamerasFromRenderPipeline(O.name,[f,h]);let M=new n(`${x}/T_Noise_Drips.png`,r,!1,!1);M.wrapU=n.WRAP_ADDRESSMODE,M.wrapV=n.WRAP_ADDRESSMODE;let Ce=new n(`${x}/T_CornerDamage_Normal.png`,r,!1,!1),N=new le(r,{name:`FakeInterior_Lit1`,roomTextureUrl:`${x}/CM_Lit_Interior_1.HDR`,roomDepth:1.6,emissiveIntensity:1.14}),P=new le(r,{name:`FakeInterior_Lit2`,roomTextureUrl:`${x}/CM_Lit_Interior_2.HDR`,roomDepth:1.6,cubeRotation:.35,emissiveIntensity:1.08}),F=new le(r,{name:`FakeInterior_Dark`,roomTextureUrl:`${x}/CM_Dark_Interior_1.HDR`,roomDepth:1.4,cubeRotation:-.18,emissiveIntensity:.62}),we={lit1:`${x}/CM_Lit_Interior_1.HDR`,lit2:`${x}/CM_Lit_Interior_2.HDR`,dark:`${x}/CM_Dark_Interior_1.HDR`},I={lit1:{texture:`lit1`,roomWidth:1,roomHeight:1,roomDepth:1.6,cubeRotation:0,emissiveIntensity:1.14,uvScaleX:1.435474,uvScaleY:1,uvOffsetX:-.217737,uvOffsetY:0,flipY:!0},lit2:{texture:`lit2`,roomWidth:1,roomHeight:1,roomDepth:1.6,cubeRotation:.35,emissiveIntensity:1.08,uvScaleX:1.435474,uvScaleY:1,uvOffsetX:-.217737,uvOffsetY:0,flipY:!0},dark:{texture:`dark`,roomWidth:1,roomHeight:1,roomDepth:1.4,cubeRotation:-.18,emissiveIntensity:.62,uvScaleX:1.435474,uvScaleY:1,uvOffsetX:-.217737,uvOffsetY:0,flipY:!0}},L={lit1:{...I.lit1},lit2:{...I.lit2},dark:{...I.dark}},Te={lit1:N,lit2:P,dark:F},Ee=e=>{let t=L[e],n=Te[e],r=.9+i.wetness*.25;n.setRoomTexture(we[t.texture]),n.setRoomDimensions(t.roomWidth,t.roomHeight,t.roomDepth),n.setCubeRotation(t.cubeRotation),n.setUvScaleOffset(t.uvScaleX,t.uvScaleY,t.uvOffsetX,t.uvOffsetY),n.setFlipY(t.flipY),n.setIntensity(t.emissiveIntensity*r)},De=(e,t)=>{Object.assign(L[e],t),Ee(e)},Oe=e=>{L[e]={...I[e]},Ee(e)},ke=[],R=[],z=`mixed`,Ae=0,B=0,je=0,V=new Map,H=new Map,U=e=>{for(let n of e)n.material instanceof t?V.has(n.material)||V.set(n.material,[...n.material.subMaterials]):H.has(n)||H.set(n,n.material)},W=e=>e===N.material||e===P.material||e===F.material,Me=e=>(e+Ae)%2==0?F.material:e%3==0?P.material:N.material,Ne=()=>{for(let[e,t]of V)e.subMaterials=t.map((t,n)=>W(t)?Me(e.uniqueId+n):t);for(let[e,t]of H)W(t)&&(e.material=Me(e.uniqueId))},Pe=e=>{for(let t of Object.values(Te))t.setCityRandom(e,je)},Fe=e=>e%3==0?P.material:N.material,Ie=()=>{for(let[e,t]of V)e.subMaterials=t.map((t,n)=>W(t)?Fe(e.uniqueId+n):t);for(let[e,t]of H)W(t)&&(e.material=Fe(e.uniqueId));Pe(!0)},G=e=>{if(z=e,Pe(!1),e===`mixed`){for(let[e,t]of V)e.subMaterials=[...t];for(let[e,t]of H)e.material=t;return}if(e===`swap`){B=0,Ne();return}if(e===`city`){Ie();return}let t=Te[e].material;for(let e of ke)_e(e,t);ve(R,t)},Le=r.onBeforeRenderObservable.add(()=>{if(z!==`swap`&&z!==`city`)return;let t=e.getDeltaTime();z===`city`?(je+=t/1e3,Pe(!0)):(B+=t,B<3e3||(B%=3e3,Ae=(Ae+1)%2,Ne()))});i.subscribe(()=>{let e=.9+i.wetness*.25;N.setIntensity(L.lit1.emissiveIntensity*e),P.setIntensity(L.lit2.emissiveIntensity*e),F.setIntensity(L.dark.emissiveIntensity*e)});let Re=!1,ze=2.5,K=e=>{},Be=e=>{},Ve=ue(i,{setCameraMode:be,setSsrEnabled:Se,setEnvironmentEnabled:e=>{r.environmentTexture=e?k:null,O.environmentTexture=e?k:null},setWindowReflectionsEnabled:e=>{Re=e,K(e)},setWindowReflectionIntensity:e=>{ze=e,Be(e)},setLightIntensity:e=>{A.intensity=e},setInteriorDistribution:G,getInteriorState:e=>({...L[e]}),updateInterior:De,resetInterior:Oe});Ve.setStatus(`Loading architecture`);let[He,q,J,Y,Ue,X,Z]=await Promise.all([fetch(`./assets/megakit/manifest.json`).then(e=>e.json()),a.load(`Building_Medium_2_001`,`${b}/Building_Medium_2_001.gltf`),a.load(`Building_Large_2`,`${b}/Building_Large_2.gltf`),a.load(`Building_Small_1`,`${b}/Building_Small_1.gltf`),a.load(`Street_2Lane_noSidewalk`,`${b}/Street_2Lane_noSidewalk.gltf`),a.load(`Sidewalk_Straight_3m`,`${b}/Sidewalk_Straight_3m.gltf`),a.load(`Sidewalk_NoCurb_3m`,`${b}/Sidewalk_NoCurb_3m.gltf`)]);if(He.models.length<3)throw Error(`Prepared asset manifest is incomplete.`);let We=new Map([[`MI_FakeInterior_1`,N.material],[`MI_FakeInterior_2`,P.material],[`MI_FakeInterior_3`,N.material],[`MI_FakeInterior_4`,F.material]]);w(q,We),w(J,We),w(Y,We),ke=[q,J,Y];for(let e of ke){for(let t of e.multiMaterials)V.set(t,[...t.subMaterials]);for(let t of e.meshes)H.set(t,t.material)}G(z);for(let e of[q,J,Y,Ue,X,Z])ge(e,i,M,Ce);let Ge=q.instantiateModelsToScene(e=>`hero-${e}`,!1,{doNotInstantiate:!0});S(Ge.rootNodes[0],new g(6,0,0),-Math.PI/2),R=Ge.rootNodes[0].getChildMeshes(!1),U(R),G(z),T(R);let Ke=q.instantiateModelsToScene(e=>`neighbor-${e}`,!1,{doNotInstantiate:!0});S(Ke.rootNodes[0],new g(6,0,14),-Math.PI/2);let qe=Ke.rootNodes[0].getChildMeshes(!1);R.push(...qe),U(qe),G(z),T(qe);let Je=J.instantiateModelsToScene(e=>`right-large-${e}`,!1,{doNotInstantiate:!0});S(Je.rootNodes[0],new g(6,0,-24),-Math.PI/2);let Ye=Je.rootNodes[0].getChildMeshes(!1);R.push(...Ye),U(Ye),G(z),T(Ye);let Xe=Y.instantiateModelsToScene(e=>`pedestrian-neighbor-${e}`,!1,{doNotInstantiate:!0});S(Xe.rootNodes[0],new g(6,0,34),-Math.PI/2);let Ze=Xe.rootNodes[0].getChildMeshes(!1);R.push(...Ze),U(Ze),G(z),T(Ze);let Qe=Array.from({length:13},(e,t)=>-34.5+t*6);for(let e of[-3,-9])for(let t of Qe){let n=Ue.instantiateModelsToScene(n=>`street-${e}-${t}-${n}`,!1,{doNotInstantiate:!0});S(n.rootNodes[0],new g(e,0,t),-Math.PI/2),T(n.rootNodes[0].getChildMeshes(!1))}let $e=Array.from({length:11},(e,t)=>-6+t*3);for(let e of $e){let t=X.instantiateModelsToScene(t=>`curb-${e}-${t}`,!1,{doNotInstantiate:!0});S(t.rootNodes[0],new g(1.5,.01,e),-Math.PI/2),T(t.rootNodes[0].getChildMeshes(!1));let n=Z.instantiateModelsToScene(t=>`no-curb-${e}-${t}`,!1,{doNotInstantiate:!0});S(n.rootNodes[0],new g(4.5,.01,e)),T(n.rootNodes[0].getChildMeshes(!1))}for(let e=0;e<5;e+=1){let t=27+e*3,n=X.instantiateModelsToScene(e=>`curb-extension-${t}-${e}`,!1,{doNotInstantiate:!0});S(n.rootNodes[0],new g(1.5,.01,t),-Math.PI/2),T(n.rootNodes[0].getChildMeshes(!1));let r=Z.instantiateModelsToScene(e=>`no-curb-extension-${t}-${e}`,!1,{doNotInstantiate:!0});S(r.rootNodes[0],new g(4.5,.01,t)),T(r.rootNodes[0].getChildMeshes(!1))}for(let e=1;e<=10;e+=1){let t=-6-e*3,n=X.instantiateModelsToScene(e=>`large-curb-extension-${t}-${e}`,!1,{doNotInstantiate:!0});S(n.rootNodes[0],new g(1.5,.01,t),-Math.PI/2),T(n.rootNodes[0].getChildMeshes(!1));let r=Z.instantiateModelsToScene(e=>`large-no-curb-extension-${t}-${e}`,!1,{doNotInstantiate:!0});S(r.rootNodes[0],new g(4.5,.01,t)),T(r.rootNodes[0].getChildMeshes(!1))}let et=(e,t,n)=>{let r=Z.instantiateModelsToScene(t=>`${e}-${t}`,!1,{doNotInstantiate:!0});S(r.rootNodes[0],t,n),T(r.rootNodes[0].getChildMeshes(!1))};for(let e=0;e<26;e+=1){let t=-36+e*3;et(`back-no-curb-${t}`,new g(19.5,.01,t),Math.PI)}for(let[e,t,n]of[[`first`,-8.5,Math.PI/2],[`first-outer`,-11.5,Math.PI/2],[`large-far`,-34.5,Math.PI/2],[`large-far-outer`,-37.5,Math.PI/2],[`far`,22.5,-Math.PI/2],[`far-outer`,25.5,-Math.PI/2],[`small-far`,40.5,-Math.PI/2],[`small-far-outer`,43.5,-Math.PI/2]])for(let r=0;r<4;r+=1){let i=7.5+r*3;et(`${e}-no-curb-${i}`,new g(i,.01,t),n)}let Q=Ue.materials.filter(e=>e instanceof c&&e.name.toLowerCase().includes(`asphalt`)),tt=new Map(Q.map(e=>[e,e.reflectionTexture])),nt=new Map(Q.map(e=>[e,e.environmentIntensity])),$=null;K=e=>{if(e){$??=new p(`asphalt-window-reflections`,1024,r,!0),$.mirrorPlane=ee.FromPositionAndNormal(new g(0,.025,0),g.Down()),$.renderList=R.filter(e=>e.getTotalVertices()>0),$.level=ze,$.adaptiveBlurKernel=4;for(let e of Q)e.reflectionTexture=$,e.environmentIntensity=ze}else{for(let e of Q)e.reflectionTexture=tt.get(e)??null,e.environmentIntensity=nt.get(e)??1;$?.dispose(),$=null}},Be=e=>{if($){$.level=e;for(let t of Q)t.environmentIntensity=e}},K(Re);let rt=r.onBeforeRenderObservable.add(()=>{Ve.setFps(e.getFps())});return Ve.setStatus(`Ready`,!0),{scene:r,dispose(){window.removeEventListener(`keydown`,de),window.removeEventListener(`keyup`,fe),window.removeEventListener(`blur`,pe),r.onBeforeRenderObservable.remove(ye),r.onBeforeRenderObservable.remove(rt),r.onBeforeRenderObservable.remove(Le),j.dispose(),O?.dispose(),K(!1),N.dispose(),P.dispose(),F.dispose(),M.dispose(),Ce.dispose(),k.dispose(),a.dispose(),r.dispose()}}}async function ye(){let e=document.querySelector(`#app`);if(!e)throw Error(`Missing application mount point.`);e.innerHTML=`<canvas id="renderCanvas"></canvas>`;let t=document.querySelector(`#renderCanvas`),n=new f(t,!0,{preserveDrawingBuffer:!1,stencil:!0,antialias:!0,powerPreference:`high-performance`}),r=await E(n);t=document.querySelector(`#renderCanvas`),n.runRenderLoop(()=>{r.scene.render()});let i=()=>n.resize();window.addEventListener(`resize`,i),window.addEventListener(`beforeunload`,()=>{window.removeEventListener(`resize`,i),r.dispose(),n.dispose()})}ye().catch(e=>{console.error(e);let t=document.querySelector(`#app`);t&&(t.innerHTML=`
      <div class="fatal-error">
        <span>Scene initialization failed</span>
        <strong>${e instanceof Error?e.message:`Unknown error`}</strong>
        <button onclick="location.reload()">Reload shader lab</button>
      </div>
    `)});
//# sourceMappingURL=main-CNUUnZlo.js.map