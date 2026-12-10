"use client";

import { useEffect, useRef } from "react";

/* The hero's moving water: slow, folded currents of navy and teal, in the
 * spirit of the Nexvato "ink" hero but in River City's palette. The only
 * WebGL on the page (brand kit rule). Renders at half resolution, stops when
 * the hero is off screen or the tab is hidden, and draws one still frame
 * for people who prefer reduced motion. The pointer leaves a soft wake. */

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FS = `precision mediump float;
uniform vec2 R;uniform float T;uniform vec2 M;uniform float MS;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=r*p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/R;vec2 q=uv;q.x*=R.x/R.y;
  vec2 m=M;m.x*=R.x/R.y;
  float d=length(q-m);
  vec2 wake=(q-m)*exp(-d*d*9.)*.35*MS;
  float t=T*.035;
  vec2 p=q*1.35+wake;
  vec2 a=vec2(fb(p+vec2(t,-t*.7)),fb(p+vec2(5.2-t*.6,1.3+t)));
  vec2 b=vec2(fb(p+2.4*a+vec2(1.7,9.2)+t*.5),fb(p+2.4*a+vec2(8.3,2.8)-t*.4));
  float f=fb(p+2.2*b);
  vec3 deep=vec3(.047,.086,.157);
  vec3 navy=vec3(.102,.153,.259);
  vec3 blue=vec3(.145,.208,.333);
  vec3 teal=vec3(.227,.624,.671);
  vec3 lt=vec3(.498,.827,.863);
  vec3 col=mix(deep,navy,smoothstep(.1,.6,f));
  col=mix(col,blue,smoothstep(.35,.9,length(b))*.9);
  float smoke=smoothstep(.42,.9,f*(.6+b.x));
  float side=smoothstep(.05,.95,uv.x*.9+uv.y*.25);
  col=mix(col,teal,smoke*side*.72);
  float wisp=pow(smoothstep(.5,1.,f*(.4+b.y)*1.25),2.);
  col=mix(col,lt,wisp*side*.38);
  col*=.86+.2*uv.y;
  col=mix(col,deep,smoothstep(.4,0.,uv.y)*.3);
  gl_FragColor=vec4(col,1.);
}`;

export default function InkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const gl = c.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
    if (!gl) { c.dataset.fallback = "true"; return; }
    const mk = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.dataset.fallback = "true"; return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "R"), uT = gl.getUniformLocation(pr, "T"), uM = gl.getUniformLocation(pr, "M"), uMS = gl.getUniformLocation(pr, "MS");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.7, y: 0.4, tx: 0.7, ty: 0.4, s: 0, ts: 0 };
    let raf = 0, visible = true;
    const t0 = performance.now() - 40000; // start mid-flow, not on a blank first frame

    const size = () => {
      const scale = window.innerWidth < 700 ? 0.4 : 0.5;
      const w = Math.max(1, Math.floor(c.clientWidth * scale)), hh = Math.max(1, Math.floor(c.clientHeight * scale));
      if (c.width !== w || c.height !== hh) { c.width = w; c.height = hh; gl.viewport(0, 0, w, hh); }
    };
    const draw = () => {
      size();
      mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04; mouse.s += (mouse.ts - mouse.s) * 0.03;
      gl.uniform2f(uR, c.width, c.height);
      gl.uniform1f(uT, (performance.now() - t0) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uMS, mouse.s);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const loop = () => { draw(); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = 1 - (e.clientY - r.top) / r.height; mouse.ts = 1;
    };
    const onLeave = () => { mouse.ts = 0; };
    const host = c.parentElement!;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(c);
    const onVis = () => { if (!document.hidden) start(); };
    document.addEventListener("visibilitychange", onVis);
    const onResize = () => { if (reduce) draw(); };
    window.addEventListener("resize", onResize);

    draw();
    c.dataset.ready = "true";
    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="rh-ink" aria-hidden="true" />;
}
