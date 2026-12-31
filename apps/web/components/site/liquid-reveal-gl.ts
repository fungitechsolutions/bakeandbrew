// The WebGL side of LiquidReveal: draws one cut-out and swaps it for another
// inside a liquid trail. Every cut-out shares one circle, so any two line up
// wherever the trail crosses them.

/** Most trail points alive at once; also the shader's array size. */
export const TRAIL_POINTS = 28;

const VERTEX = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;       // canvas size, CSS px
uniform float uDpr;
uniform float uTime;      // seconds
uniform float uRings;     // strength of the background rings, 0..1
uniform float uTurn;      // cut-outs turned by this angle, radians
uniform vec3 uStage;      // cut-out square: left, top, side (CSS px)
uniform vec3 uTrail[${TRAIL_POINTS}]; // x, y, radius (CSS px); radius 0 = unused
uniform sampler2D uBase;
uniform sampler2D uReveal;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec4 cutout(sampler2D tex, vec2 uv, vec2 dx, vec2 dy) {
  // Outside the square there is nothing to draw.
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  return textureGrad(tex, uv, dx, dy) * inside.x * inside.y;
}

vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  mat2 turn = mat2(cos(uTurn), -sin(uTurn), sin(uTurn), cos(uTurn));
  vec2 uv = turn * ((px - uStage.xy) / uStage.z - 0.5) + 0.5;
  // Texture footprint of one pixel; the cut-outs aren't stretched, so its
  // size is all that matters, not its direction.
  vec2 dx = vec2(1.0 / (uStage.z * uDpr), 0.0);

  // Trail: overlapping soft discs summed and cut at a threshold, so
  // neighbours melt together. The noise makes the edge wander like milk.
  vec2 wobble = vec2(noise(px * 0.011 + uTime * 0.35),
                     noise(px * 0.011 - uTime * 0.3 + 40.0)) - 0.5;
  vec2 at = px + wobble * 70.0;
  float field = 0.0;
  for (int i = 0; i < ${TRAIL_POINTS}; i++) {
    vec3 t = uTrail[i];
    if (t.z <= 0.0) continue;
    vec2 d = (at - t.xy) / t.z;
    float k = max(0.0, 1.0 - dot(d, d));
    field += k * k;
  }
  float edge = max(fwidth(field), 0.001);
  float mask = smoothstep(0.3 - edge, 0.3 + edge, field);

  // Rings spreading from the cut-out, bent a little by the same noise.
  vec2 fromCentre = px - (uStage.xy + uStage.z * 0.5);
  float ring = length(fromCentre) / uStage.z
             + 0.22 * noise(px * 0.0032 + uTime * 0.02);
  float bands = ring * 6.0;
  float line = 1.0 - smoothstep(0.0, 1.4 * fwidth(bands),
                                abs(fract(bands) - 0.5));
  vec4 rings = vec4(0.76, 0.66, 0.54, 1.0) * line * 0.32 * uRings;

  // Near its edge the trail bends what is under it, like a liquid lens.
  float lens = mask * (1.0 - smoothstep(0.3, 0.75, field));
  vec2 bent = uv + wobble * lens * 0.05;

  vec4 base = over(cutout(uBase, uv, dx, dx.yx), rings);
  vec4 trailTint = vec4(0.918, 0.882, 0.827, 1.0);
  vec4 revealed = over(cutout(uReveal, bent, dx, dx.yx), trailTint);
  outColor = mix(base, revealed, mask);
}`;

export type LiquidFrame = {
  width: number;
  height: number;
  dpr: number;
  time: number;
  /** Strength of the background rings, 0..1. */
  rings: number;
  /** Radians the cut-outs are turned by. */
  turn: number;
  stage: { x: number; y: number; size: number };
  /** x, y, radius per point; TRAIL_POINTS * 3 long. */
  trail: Float32Array;
};

export type LiquidRenderer = {
  draw: (frame: LiquidFrame) => void;
  dispose: () => void;
};

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function uploadTexture(
  gl: WebGL2RenderingContext,
  unit: number,
  image: HTMLImageElement,
) {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
}

/** Null when the browser can't run it; the caller keeps the still image. */
export function createLiquidRenderer(
  canvas: HTMLCanvasElement,
  base: HTMLImageElement,
  reveal: HTMLImageElement,
): LiquidRenderer | null {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Liquid reveal shader failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);

  // One triangle that covers the canvas.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const textures = [uploadTexture(gl, 0, base), uploadTexture(gl, 1, reveal)];
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1i(uniform("uBase"), 0);
  gl.uniform1i(uniform("uReveal"), 1);
  const uSize = uniform("uSize");
  const uDpr = uniform("uDpr");
  const uTime = uniform("uTime");
  const uRings = uniform("uRings");
  const uTurn = uniform("uTurn");
  const uStage = uniform("uStage");
  const uTrail = uniform("uTrail");

  return {
    draw({ width, height, dpr, time, rings, turn, stage, trail }) {
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uSize, w / dpr, h / dpr);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uRings, rings);
      gl.uniform1f(uTurn, turn);
      gl.uniform3f(uStage, stage.x, stage.y, stage.size);
      gl.uniform3fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
