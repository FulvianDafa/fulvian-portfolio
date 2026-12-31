"use client";

import { useEffect, useRef, type RefObject } from "react";

const VERTEX = `
attribute vec3 aPos;
attribute vec3 aScatter;
attribute vec2 aMeta;
uniform float uAssemble, uExplode, uActive, uAspect, uDpr, uScale;
uniform vec2 uTilt, uOffset;
varying vec4 vColor;
void main() {
  float t = clamp(uAssemble * 1.6 - aMeta.y * 0.6, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);
  vec3 p = mix(aScatter, aPos, t);
  p.z += (aMeta.x - 1.5) * 0.58 * uExplode;
  float cy = cos(uTilt.x), sy = sin(uTilt.x);
  p = vec3(p.x * cy + p.z * sy, p.y, p.z * cy - p.x * sy);
  float cx = cos(uTilt.y), sx = sin(uTilt.y);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
  float depth = 3.8 / (3.8 - p.z);
  gl_Position = vec4(p.x * uScale * depth / uAspect + uOffset.x, p.y * uScale * depth + uOffset.y, 0.0, 1.0);
  float on = uActive < -0.5 ? 0.85 : 1.0 - step(0.5, abs(aMeta.x - uActive));
  vec3 gold = vec3(0.98, 0.76, 0.28);
  vec3 ivory = vec3(1.0, 0.93, 0.80);
  vec3 ice = vec3(0.66, 0.95, 1.0);
  vec3 tint = aMeta.x > 2.5 ? ice : (aMeta.x > 0.5 && aMeta.x < 1.5 ? ivory : gold);
  vColor = vec4(tint, mix(0.26, 1.0, on));
  gl_PointSize = uDpr * depth * mix(1.9, 2.8, on);
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vColor.rgb * vColor.a, vColor.a);
}`;

/** Point cloud in four layers: housing, ten coils, triangle, core. */
function buildPoints() {
  const data: number[] = [];
  const add = (layer: number, x: number, y: number, z: number) => {
    const a = Math.random() * Math.PI * 2;
    const r = 2 + Math.random() * 2.4;
    data.push(x, y, z, Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 3, layer, Math.random());
  };
  for (let i = 0; i < 2600; i++) {
    const a = Math.random() * Math.PI * 2;
    const tube = Math.random() * Math.PI * 2;
    const r = 1.02 + Math.cos(tube) * 0.06;
    add(0, Math.cos(a) * r, Math.sin(a) * r, Math.sin(tube) * 0.09);
  }
  for (let i = 0; i < 3400; i++) {
    const coil = Math.floor(Math.random() * 10);
    const a = ((coil + 0.18 + Math.random() * 0.64) / 10) * Math.PI * 2;
    const r = 0.68 + Math.random() * 0.2;
    add(1, Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 0.16);
  }
  const corners = [90, 210, 330].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [Math.cos(a) * 0.52, Math.sin(a) * 0.52];
  });
  for (let i = 0; i < 1700; i++) {
    const side = i % 3;
    const [ax, ay] = corners[side];
    const [bx, by] = corners[(side + 1) % 3];
    const t = Math.random();
    const j = () => (Math.random() - 0.5) * 0.045;
    add(2, ax + (bx - ax) * t + j(), ay + (by - ay) * t + j(), j());
  }
  for (let i = 0; i < 1300; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 0.19;
    add(3, Math.cos(a) * r, Math.sin(a) * r, Math.sqrt(Math.max(0, 0.036 - r * r)) * (Math.random() - 0.5));
  }
  return new Float32Array(data);
}

/**
 * Draws only while something changes: assembly, scroll, or pointer movement.
 * `stage` holds scroll progress; 0 is assembled and 1 to 4 select a layer.
 */
export function Reactor({ stage }: { stage: RefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const points = buildPoints();
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    for (const [name, size, offset] of [["aPos", 3, 0], ["aScatter", 3, 12], ["aMeta", 2, 24]] as const) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      assemble: uniform("uAssemble"), explode: uniform("uExplode"), active: uniform("uActive"),
      aspect: uniform("uAspect"), dpr: uniform("uDpr"), scale: uniform("uScale"),
      tilt: uniform("uTilt"), offset: uniform("uOffset"),
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    const now = { explode: 0, x: 0, y: 0 };
    let started = 0;
    let frame = 0;

    const draw = (time: number) => {
      frame = 0;
      started ||= time;
      const assemble = reduced ? 1 : Math.min(1, (time - started) / 1700);
      const explode = reduced ? 0 : Math.min(1, stage.current);
      const targetX = pointer.x * 0.4 + explode * 0.95;
      const targetY = pointer.y * 0.28 + explode * 0.22;
      const ease = reduced ? 1 : 0.11;
      now.explode += (explode - now.explode) * ease;
      now.x += (targetX - now.x) * ease;
      now.y += (targetY - now.y) * ease;

      const { width, height } = canvas;
      const aspect = width / height;
      const wide = aspect > 1;
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.assemble, assemble);
      gl.uniform1f(u.explode, now.explode);
      gl.uniform1f(u.active, stage.current >= 1 ? Math.min(3, Math.floor(stage.current) - 1) : -1);
      gl.uniform1f(u.aspect, aspect);
      gl.uniform1f(u.dpr, Math.min(window.devicePixelRatio, 2));
      gl.uniform1f(u.scale, (wide ? 0.7 : aspect * 0.76) * (1 - now.explode * 0.22));
      gl.uniform2f(u.tilt, now.x, now.y);
      gl.uniform2f(u.offset, wide ? 0.42 + now.explode * 0.08 : 0, wide ? 0 : 0.42);
      gl.drawArrays(gl.POINTS, 0, points.length / 8);

      const moving =
        assemble < 1 ||
        Math.abs(explode - now.explode) + Math.abs(targetX - now.x) + Math.abs(targetY - now.y) > 0.002;
      if (moving) schedule();
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      schedule();
    };
    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType === "touch") return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", schedule);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [stage]);

  return <canvas ref={canvasRef} className="im-reactor" aria-hidden="true" />;
}
