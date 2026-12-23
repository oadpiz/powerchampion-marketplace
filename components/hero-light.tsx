"use client";

import { useEffect, useRef, useState } from "react";

/** Two linear RGB colours the bands run between; without one they use the homepage spectrum. */
export type LightTone = [[number, number, number], [number, number, number]];

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

/**
 * One white beam (the key) opens into eight bands (the labs). The colours are those of the
 * lab cards further down the page. Distances are in CSS pixels.
 */
const FRAGMENT = `precision highp float;
uniform vec2 size; uniform float scale; uniform float time; uniform float reveal;
uniform float from; uniform float to; uniform float fan; uniform vec2 opens;
uniform vec2 hand; uniform float hold; uniform float stir; uniform float pour;
uniform vec3 toneA; uniform vec3 toneB; uniform float toned;
vec3 hue(float i){
  if(toned>.5)return mix(toneA,toneB,i/7.);
  if(i<1.)return vec3(1.,.48,.24); if(i<2.)return vec3(1.,.24,.44); if(i<3.)return vec3(.68,.3,1.); if(i<4.)return vec3(.34,.36,1.);
  if(i<5.)return vec3(.2,.48,1.); if(i<6.)return vec3(.12,.68,1.); if(i<7.)return vec3(.08,.8,.62); return vec3(.72,.74,.88);
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/scale;
  vec2 box=size/scale;
  float unit=clamp(box.x/1440.,.5,1.4);
  float x=p.x/unit;
  float o=smoothstep(opens.x*box.x,opens.y*box.x,p.x);
  float centre=mix(from,to,smoothstep(0.,opens.y*box.x,p.x))+(4.+o*26.)*unit*sin(x/270.-time*.5);
  centre+=pour*box.y*.42*smoothstep(.15,1.,p.x/box.x);
  float reach=(p.x-hand.x)/(210.*unit);
  float near=hold*exp(-reach*reach);
  float wave=stir*26.*unit*sin(reach*5.-time*7.)*exp(-abs(reach)*.8);
  float turn=cos(.75*sin(x/430.-time*.24)+.2);
  vec3 colour=vec3(0.);
  for(int k=0;k<8;k++){
    float i=float(k); float f=(i-3.5)/3.5;
    float y=centre+f*fan*o*turn+o*20.*unit*sin(x/210.+i*.75-time*.62);
    float pull=hand.y-y;
    y+=pull*.6*near*exp(-abs(pull)/(300.*unit))+wave*exp(-abs(pull)/(260.*unit));
    float w=mix(1.6,fan*.17,o)*(.78+.22*sin(x/240.+i*1.7-time*.45));
    float q=(p.y-y)/w;
    float body=1.-smoothstep(1.-1.5/w-.04,1.,abs(q));
    float round=.34+.66*sqrt(max(0.,1.-q*q*.92));
    float run=pow(.5+.5*sin(x/190.-time*1.1+i*.8),6.)*exp(-q*q*5.);
    vec3 c=mix(hue(i),vec3(1.),pow(1.-o,5.))*round+vec3(1.)*run*.32*o;
    colour=mix(colour,c,body*.94)+hue(i)*exp(-abs(p.y-y)/(w+10.*unit))*.05;
  }
  vec2 away=(p-hand)/(230.*unit);
  colour*=1.+hold*.55*exp(-dot(away,away));
  float beam=pow(1.-o,3.);
  float lift=hand.y-centre;
  float off=abs(p.y-centre-lift*.6*near*exp(-abs(lift)/(300.*unit))-wave*exp(-abs(lift)/(260.*unit)))/unit;
  colour+=beam*(vec3(1.)*exp(-off*off/7.)+vec3(.5,.6,1.)*exp(-off/16.)*.38);
  gl_FragColor=vec4(colour*smoothstep(reveal+140.,reveal-60.,p.x)*smoothstep(box.y,box.y-60.,p.y),1.);
}`;

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!program || !shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program!);
  return gl.getProgramParameter(program!, gl.LINK_STATUS) ? program : null;
}

/**
 * The hero animation. The bands bend towards the pointer (or finger) and pour down the page
 * as it scrolls. It is decorative: without WebGL the section keeps its plain dark
 * background, and with reduced motion a single still frame is drawn.
 */
export function HeroLight({ pause, play, tone, late = false, paused: held }: { pause: string; play: string; tone?: LightTone; /** Opens the bands further right. */ late?: boolean; /** Set when the page has its own pause button. */ paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const wakeRef = useRef<() => void>(() => {});
  const [animated, setAnimated] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (held === undefined) return;
    pausedRef.current = held;
    wakeRef.current();
  }, [held]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof WebGLRenderingContext === "undefined") return;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    const program = gl && compile(gl);
    if (!gl || !program) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const at = {
      size: uniform("size"), scale: uniform("scale"), time: uniform("time"), reveal: uniform("reveal"),
      from: uniform("from"), to: uniform("to"), fan: uniform("fan"), opens: uniform("opens"),
      hand: uniform("hand"), hold: uniform("hold"), stir: uniform("stir"), pour: uniform("pour"),
    };
    if (tone) {
      gl.uniform3fv(uniform("toneA"), tone[0]);
      gl.uniform3fv(uniform("toneB"), tone[1]);
    }
    gl.uniform1f(uniform("toned"), tone ? 1 : 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let gone = false;
    let elapsed = 0;
    let previous = 0;
    // The light eases towards the pointer; `stir` is how fast it is being moved.
    const pointer = { x: 0, y: 0, over: false, moved: 0 };
    const hand = { x: 0, y: 0, hold: 0, stir: 0 };
    let pour = 0;

    const layout = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      // Beside the words on wide screens, below them on small ones.
      const small = width <= 1100;
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniform1f(at.scale, scale);
      gl.uniform1f(at.from, small ? height - 120 : height - 84);
      gl.uniform1f(at.to, small ? height - 190 : height * 0.47);
      gl.uniform1f(at.fan, small ? 135 : height * 0.4);
      gl.uniform2f(at.opens, small ? 0 : late ? 0.44 : 0.2, small ? 0.95 : late ? 1.16 : 1.02);
    };
    const paint = () => {
      const still = reduced.matches;
      const intro = still ? 1 : Math.min(elapsed / 1.8, 1);
      gl.uniform1f(at.time, elapsed + 4);
      gl.uniform1f(at.reveal, (1 - (1 - intro) ** 3) * (canvas.clientWidth + 260));
      gl.uniform2f(at.hand, hand.x, hand.y);
      gl.uniform1f(at.hold, still ? 0 : hand.hold);
      gl.uniform1f(at.stir, still ? 0 : hand.stir);
      gl.uniform1f(at.pour, still ? 0 : pour);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      const step = Math.min((now - previous) / 1000, 0.1);
      elapsed += step;
      const ease = 1 - Math.exp(-step * 9);
      if (hand.hold < 0.02) { hand.x = pointer.x; hand.y = pointer.y; }
      hand.x += (pointer.x - hand.x) * ease;
      hand.y += (pointer.y - hand.y) * ease;
      hand.hold += ((pointer.over ? 1 : 0) - hand.hold) * (1 - Math.exp(-step * 5));
      hand.stir += (Math.min(pointer.moved / 60, 1) - hand.stir) * (1 - Math.exp(-step * 6));
      pointer.moved = 0;
      const box = canvas.getBoundingClientRect();
      pour += (Math.min(Math.max(-box.top / box.height, 0), 1) - pour) * ease;
      previous = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (gone) return;
      frame = 0;
      setAnimated(!reduced.matches);
      if (visible && !document.hidden && !reduced.matches && !pausedRef.current) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      } else paint();
    };
    wakeRef.current = update;
    const resize = new ResizeObserver(() => { layout(); paint(); });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    const area = canvas.parentElement ?? canvas;
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (pointer.over) pointer.moved += Math.hypot(x - pointer.x, y - pointer.y);
      pointer.x = x;
      pointer.y = y;
      pointer.over = true;
    };
    const leave = () => { pointer.over = false; };
    const lost = () => { gone = true; cancelAnimationFrame(frame); setAnimated(false); };
    layout();
    update();
    resize.observe(canvas);
    seen.observe(canvas);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    canvas.addEventListener("webglcontextlost", lost);
    area.addEventListener("pointerdown", move);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
      canvas.removeEventListener("webglcontextlost", lost);
      area.removeEventListener("pointerdown", move);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("pointercancel", leave);
      wakeRef.current = () => {};
    };
  }, [tone, late]);

  const toggle = () => {
    pausedRef.current = !paused;
    setPaused(!paused);
    wakeRef.current();
  };

  return (
    <>
      <canvas ref={canvasRef} className="hm-hero-light" aria-hidden="true" />
      {animated && held === undefined && (
        <button type="button" className="hm-hero-pause" onClick={toggle} aria-label={paused ? play : pause}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {paused ? <path d="M6 3.5v13l11-6.5z" /> : <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />}
          </svg>
        </button>
      )}
    </>
  );
}
