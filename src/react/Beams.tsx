"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cx } from "./cx.js";

const vertexShader = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// Six ribbons built from two sines each: a bright edge plus a one-sided veil of light.
// "wide" 0: calm size for subpages and cards. 1: larger and brighter, bending towards the pointer.
const fragmentShader = `precision highp float;
uniform vec2 r,pointer;uniform float t,wide,flip,near,glow;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 u=gl_FragCoord.xy/r,v=pointer;
  if(flip>.5){u.y=1.-u.y;v.y=1.-v.y;}
  float a=max(r.x/r.y,.9),size=mix(1.,.74,wide);
  mat2 turn=mat2(.906,-.423,.423,.906);
  vec2 q=vec2((u.x-.5)*a,u.y-.5),o=vec2((v.x-.5)*a,v.y-.5);
  float pull=exp(-dot(q-o,q-o)*5.)*near;
  vec2 p=turn*q*size,g=turn*o*size;
  vec3 c=vec3(.012,.018,.04);
  for(int i=0;i<6;i++){
    float f=float(i),s=t*(.05+f*.009);
    float y=.17*sin(p.x*(1.15+f*.17)+s*2.+f*1.7)+.07*sin(p.x*2.3-s*1.6+f*2.4)+(f-2.5)*.135;
    y+=(g.y-y)*pull*(.17+glow*.12);
    float d=p.y-y,w=.035+.02*sin(f*2.1+s+p.x*1.4);
    float edge=exp(-abs(d)/(w*mix(.42,.36,wide)));
    float veil=smoothstep(0.,.02,d)*exp(-max(d,0.)/(w*mix(5.,5.5,wide)));
    float m=.35+.65*pow(.5+.5*sin(p.x*1.1-s*2.6+f*1.9),2.);
    vec3 k=mix(vec3(.02,.16,.52),vec3(.08,.43,.96),fract(f*.37+.2));
    k=mix(k,mix(vec3(.42,.70,1.),vec3(.50,.76,1.),wide),edge*mix(.35,.45,wide));
    c+=k*(edge*mix(.40,.52,wide)+veil*mix(.36,.40,wide))*m*(1.+pull*.32+glow*.30);
  }
  c*=mix(mix(.5,.62,wide),mix(1.05,1.15,wide),smoothstep(0.,.9,u.x));
  c=c/(1.+c*.35);
  c+=(h(gl_FragCoord.xy)-.5)/165.;
  gl_FragColor=vec4(c,1.);
}`;

type Props = {
  /**
   * "hero": home page, large beams that follow the pointer, with a pause button.
   * "page": subpage header, with a pause button.
   * "card": moves only while the surrounding link is hovered or focused.
   * "footer": like "hero" but mirrored; plays for five seconds, then only while the pointer moves, so it needs no pause button.
   */
  variant?: "hero" | "page" | "card" | "footer";
  /** Point in time to start from, so neighbouring cards differ. */
  start?: number;
  pauseLabel?: string;
  playLabel?: string;
  /** Extra class for the canvas. */
  className?: string;
};

/**
 * Slow blue light beams in WebGL, the signature of jb4rt. Renders only while visible, respects
 * prefers-reduced-motion, and leaves the parent's background showing when WebGL is missing.
 * The canvas fills the nearest positioned parent; a [data-glow] element inside that parent brightens the light.
 */
export function Beams({ variant = "hero", start = 14, pauseLabel = "Zatrzymaj animację tła", playLabel = "Włącz animację tła", className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ set: (playing: boolean) => void } | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return; // The CSS gradient behind the canvas stays visible.

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const locations = { size: uniform("r"), time: uniform("t"), pointer: uniform("pointer"), near: uniform("near"), glow: uniform("glow") };
    const large = variant === "hero" || variant === "footer";
    gl.uniform1f(uniform("wide"), large ? 1 : 0);
    gl.uniform1f(uniform("flip"), variant === "footer" ? 1 : 0);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let on = !still && variant !== "card";
    let visible = false;
    let time = start;
    let last = 0;
    let frame = 0;
    let playUntil = 0;
    let speed = variant === "footer" ? 0 : 1;
    const pointer = { x: 0.7, y: 0.55, toX: 0.7, toY: 0.55, near: 0, toNear: 0, glow: 0, toGlow: 0 };

    const draw = () => {
      gl.uniform2f(locations.size, canvas.width, canvas.height);
      gl.uniform1f(locations.time, time);
      gl.uniform2f(locations.pointer, pointer.x, pointer.y);
      gl.uniform1f(locations.near, pointer.near);
      gl.uniform1f(locations.glow, pointer.glow);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < (large ? 15 : 32)) return;
      const delta = Math.min(now - last, 100) / 1000;
      last = now;
      if (large) {
        const ease = 1 - Math.exp(-delta * 1.5);
        pointer.x += (pointer.toX - pointer.x) * ease;
        pointer.y += (pointer.toY - pointer.y) * ease;
        pointer.near += (pointer.toNear - pointer.near) * ease;
        pointer.glow += (pointer.toGlow - pointer.glow) * ease;
      }
      if (variant === "footer") {
        const target = now < playUntil || pointer.toGlow ? 1 : 0;
        speed += (target - speed) * (1 - Math.exp(-delta * 1.6));
        if (!target && speed < 0.01) cancelAnimationFrame(frame);
      }
      time += delta * speed;
      draw();
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!on || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(() => {
      const scale = variant === "card" ? 0.8 : Math.min(devicePixelRatio || 1, 1.25) * 0.8;
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) playUntil = performance.now() + 3500; // Easing out takes about another second.
      visible = entry.isIntersecting;
      run();
    }, { threshold: variant === "footer" ? 0.25 : 0 });
    visibility.observe(canvas);
    controls.current = { set: (value) => { on = value; run(); } };
    const sync = requestAnimationFrame(() => setPlaying(on));

    const listeners = new AbortController();
    const listen = (target: Element | null | undefined, names: string[], handler: (event: Event) => void) =>
      names.forEach((name) => target?.addEventListener(name, handler, { signal: listeners.signal }));
    if (variant === "card" && !still) {
      const link = canvas.closest("a");
      listen(link, ["pointerenter", "focus"], () => { on = true; run(); });
      listen(link, ["pointerleave", "blur"], () => { on = false; run(); });
    }
    if (large && !still) {
      const host = canvas.parentElement;
      const wake = () => {
        const sleeping = variant === "footer" && performance.now() > playUntil;
        playUntil = performance.now() + 1500;
        if (sleeping) run();
      };
      listen(host, ["pointermove"], (event) => {
        const { pointerType, clientX, clientY } = event as PointerEvent;
        if (pointerType !== "mouse") return;
        const box = canvas.getBoundingClientRect();
        pointer.toX = (clientX - box.left) / box.width;
        pointer.toY = 1 - (clientY - box.top) / box.height;
        pointer.toNear = 1;
        wake();
      });
      listen(host, ["pointerleave"], () => { pointer.toNear = 0; });
      const trigger = host?.querySelector("[data-glow]");
      listen(trigger, ["pointerenter", "focus"], () => { pointer.toGlow = 1; wake(); });
      listen(trigger, ["pointerleave", "blur"], () => { pointer.toGlow = 0; wake(); });
    }
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(sync);
      resize.disconnect();
      visibility.disconnect();
      listeners.abort();
      controls.current = null;
    };
  }, [variant, start]);

  const toggle = () => {
    controls.current?.set(!playing);
    setPlaying(!playing);
  };

  return (
    <>
      <canvas ref={canvasRef} className={cx("jb-beams", className)} aria-hidden="true" />
      {(variant === "hero" || variant === "page") && (
        <button className="jb-square jb-beams__pause" type="button" onClick={toggle} aria-label={playing ? pauseLabel : playLabel}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
