/* Smoky haze for the walk-in hall.
   Light scattered by drifting smoke, worked out per pixel at reduced resolution and added on top of the scene:
   for every light, the in-scattering along the view ray up to the depth buffer has a closed form (point light,
   inverse square: (atan((T-t0)/h) + atan(t0/h)) / h), so there is no ray march and no step banding. Smoke
   density comes from two scrolling noise layers sampled at three points along the ray and weights each light by
   where its closest approach falls. No shadowing: the glow is soft and the room has no big occluders between
   the bulbs and the aisle. */
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

function noiseTexture(size = 128, seed = 11){
  // tileable value-noise fbm, two independent octave sets in R and G
  let s = seed >>> 0; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const data = new Uint8Array(size*size*4);
  const layer = (ch, cells0) => {
    const acc = new Float32Array(size*size); let norm = 0;
    for (let o = 0, cells = cells0, amp = 1; o < 4; o++, cells *= 2, amp *= 0.5) {
      const g = new Float32Array(cells*cells).map(rnd);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const fx = x/size*cells, fy = y/size*cells, ix = Math.floor(fx), iy = Math.floor(fy);
        const tx = fx - ix, ty = fy - iy, sx = tx*tx*(3 - 2*tx), sy = ty*ty*(3 - 2*ty);
        const v = (i, j) => g[((iy + j) % cells)*cells + ((ix + i) % cells)];
        acc[y*size + x] += amp * ((v(0,0)*(1-sx) + v(1,0)*sx)*(1-sy) + (v(0,1)*(1-sx) + v(1,1)*sx)*sy);
      }
      norm += amp;
    }
    for (let i = 0; i < size*size; i++) data[i*4 + ch] = Math.round(255 * Math.min(1, Math.max(0, (acc[i]/norm - 0.5)*1.6 + 0.5)));
  };
  layer(0, 4); layer(1, 3);
  for (let i = 0; i < size*size; i++) data[i*4 + 3] = 255;
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

export class HazePass extends Pass {
  // lights: array of { p: Vector3, c: Color } (kept by reference, so moving lights can be updated in place)
  constructor(camera, lights, { scale = 0.5, density = 1, ambient = new THREE.Color(0, 0, 0), maxDist = 28 } = {}){
    super();
    this.camera = camera; this.lights = lights; this.scale = scale; this.needsSwap = false;
    this.rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
    const NL = lights.length;
    this.uniforms = {
      tDepth: { value: null }, tNoise: { value: noiseTexture() },
      projInv: { value: new THREE.Matrix4() }, camWorld: { value: new THREE.Matrix4() }, camPos: { value: new THREE.Vector3() },
      lp: { value: lights.map(l => l.p) }, lc: { value: lights.map(l => l.c) },
      time: { value: 0 }, dens: { value: density }, ambC: { value: ambient }, maxDist: { value: maxDist },
    };
    this.haze = new FullScreenQuad(new THREE.ShaderMaterial({
      defines: { NL },
      uniforms: this.uniforms, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: /* glsl */`
        uniform sampler2D tDepth, tNoise; uniform mat4 projInv, camWorld; uniform vec3 camPos;
        uniform vec3 lp[NL]; uniform vec3 lc[NL]; uniform float time, dens, maxDist; uniform vec3 ambC;
        varying vec2 vUv;
        float smoke(vec3 p){
          float a = texture2D(tNoise, p.xz*vec2(0.21, 0.13) + vec2(time*0.012, time*0.021)).r;
          float b = texture2D(tNoise, p.zy*vec2(0.17, 0.33) + vec2(-time*0.016, time*0.009)).g;
          float c = texture2D(tNoise, p.xy*0.29 + vec2(time*0.006, -time*0.011)).g;
          return clamp(a*0.5 + b*0.3 + c*0.2, 0.0, 1.0);
        }
        void main(){
          float d = texture2D(tDepth, vUv).x;
          vec4 v = projInv * vec4(vUv*2.0 - 1.0, d*2.0 - 1.0, 1.0); v.xyz /= v.w;
          vec3 wp = (camWorld * vec4(v.xyz, 1.0)).xyz;
          vec3 rd = wp - camPos; float T = min(length(rd), maxDist); rd = normalize(rd);
          float n0 = smoke(camPos + rd*min(T, 1.0)), n1 = smoke(camPos + rd*T*0.45), n2 = smoke(camPos + rd*T*0.9);
          // wisps: density swings from thin to thick, never quite clear
          n0 = smoothstep(0.25, 0.8, n0); n1 = smoothstep(0.25, 0.8, n1); n2 = smoothstep(0.25, 0.8, n2);
          vec3 acc = vec3(0.0);
          for (int i = 0; i < NL; i++) {
            vec3 q = lp[i] - camPos; float t0 = dot(q, rd);
            float h = sqrt(max(dot(q, q) - t0*t0, 0.0) + 0.015);
            float I = (atan((T - t0)/h) + atan(t0/h)) / h;
            float tc = clamp(t0/T, 0.0, 1.0);
            float n = tc < 0.5 ? mix(n0, n1, tc*2.0) : mix(n1, n2, tc*2.0 - 1.0);
            acc += lc[i] * (I * (0.12 + 1.6*n) * exp(-0.05*max(t0, 0.0) - 0.9*h)); // the extra exp(-h) keeps each glow round its light instead of a milky sum
          }
          float nA = (n0 + n1 + n2)/3.0;
          vec3 col = acc*dens + ambC * (1.0 - exp(-0.07*T)) * (0.3 + 1.4*nA);
          gl_FragColor = vec4(col, 1.0);
        }`,
    }));
    this.comp = new FullScreenQuad(new THREE.ShaderMaterial({
      uniforms: { tHaze: { value: this.rt.texture } }, depthTest: false, depthWrite: false, transparent: true,
      blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D tHaze; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tHaze, vUv).rgb, 1.0); }',
    }));
  }
  setSize(w, h){ this.rt.setSize(Math.max(1, Math.round(w*this.scale)), Math.max(1, Math.round(h*this.scale))); }
  render(renderer, writeBuffer, readBuffer){
    const u = this.uniforms, cam = this.camera;
    u.tDepth.value = this.depthTexture || readBuffer.depthTexture; // set each frame from the scene pass's target
    u.projInv.value.copy(cam.projectionMatrixInverse); u.camWorld.value.copy(cam.matrixWorld); u.camPos.value.setFromMatrixPosition(cam.matrixWorld);
    renderer.setRenderTarget(this.rt); this.haze.render(renderer);
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    const ac = renderer.autoClear; renderer.autoClear = false; this.comp.render(renderer); renderer.autoClear = ac;
  }
  dispose(){ this.rt.dispose(); this.haze.dispose(); this.comp.dispose(); this.uniforms.tNoise.value.dispose(); }
}
