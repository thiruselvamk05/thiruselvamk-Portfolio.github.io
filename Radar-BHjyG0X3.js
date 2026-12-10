import{a as V,j as Ie}from"./anim-CqEVJmPp.js";import{f as lt,a as Be,Q as De}from"./index-DEWnU6Zf.js";import"./react-Tk722dZx.js";const ee=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Ye=`
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uViewHeight;
uniform float uFocal;
uniform float uDistance;
uniform float uTilt;
`,ft=`#version 300 es
precision highp float;
${Ye}
uniform float uMode;
uniform float uSweep;
uniform float uSwept;
uniform float uDirection;
uniform float uCycle;
uniform float uTrail;
uniform float uRings;
uniform float uSpokes;
uniform float uTicks;
uniform float uGrid;
uniform float uLine;
uniform float uClutter;
uniform float uTime;
uniform vec3 uAccent;
uniform vec3 uHeat;
uniform float uIntro;
uniform float uRange;
uniform float uPixel;
out vec4 outColor;

const float TAU = 6.28318531;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float stroke(float distance, float width) {
  float w = max(width, 1.0) * 0.5;
  return clamp(w + 0.5 - distance, 0.0, 1.0) * min(width, 1.0);
}

void main() {
  vec2 s = (gl_FragCoord.xy - uCenter) / uViewHeight;
  float ct = cos(uTilt);
  float st = sin(uTilt);
  vec3 forward = vec3(0.0, st, -ct);
  vec3 up = vec3(0.0, ct, st);
  vec3 dir = forward * uFocal + vec3(s.x, 0.0, 0.0) + up * s.y;
  vec3 eye = vec3(0.0, -uDistance * st, uDistance * ct);
  float hit = -eye.z / min(dir.z, -0.00001);
  vec2 p = eye.xy + dir.xy * hit;
  float r = length(p);
  vec2 dpdx = dFdx(p);
  vec2 dpdy = dFdy(p);
  if (dir.z > -0.0001 || r > 1.3) {
    outColor = vec4(0.0);
    return;
  }
  vec2 radial = p / max(r, 0.00001);
  vec2 tangent = vec2(radial.y, -radial.x);
  float pxR = max(length(vec2(dot(radial, dpdx), dot(radial, dpdy))), 0.000001);
  float pxT = max(length(vec2(dot(tangent, dpdx), dot(tangent, dpdy))), 0.000001);
  float bearing = atan(p.x, p.y);
  float turn = fract(bearing / TAU + 1.0);
  float inside = 1.0 - smoothstep(1.0 - pxR, 1.0 + pxR, r);

  float ringCoord = r * uRings;
  float ringIndex = clamp(floor(ringCoord + 0.5), 1.0, max(uRings - 1.0, 1.0));
  float rings = stroke(abs(ringCoord - ringIndex) / uRings / pxR, uLine) * step(ringIndex, uRings - 0.5);
  float arc = clamp(uIntro * (uRings + 3.0) - ringIndex, 0.0, 1.0) * 1.02;
  rings *= 1.0 - smoothstep(arc - 0.01, arc, turn);
  float outerArc = clamp(uIntro * (uRings + 3.0) - uRings, 0.0, 1.0) * 1.02;
  float outer = stroke(abs(r - 1.0) / pxR, uLine * 1.15) * (1.0 - smoothstep(outerArc - 0.01, outerArc, turn));

  float tickCoord = turn * 180.0;
  float tickIndex = floor(tickCoord + 0.5);
  float major = 1.0 - step(0.5, mod(tickIndex, 15.0));
  float middle = 1.0 - step(0.5, mod(tickIndex, 5.0));
  float tickLength = mix(mix(0.016, 0.03, middle), 0.05, major);
  float tickRadial = clamp((r - 1.0) / pxR + 0.5, 0.0, 1.0) * clamp((1.0 + tickLength - r) / pxR + 0.5, 0.0, 1.0);
  float spacing = TAU / 180.0 * r / pxT;
  float ticks = stroke(abs(tickCoord - tickIndex) / 180.0 * TAU * r / pxT, uLine) * tickRadial;
  ticks *= mix(mix(0.42 * smoothstep(2.5, 5.0, spacing), 0.7, middle), 1.0, major) * uTicks;
  ticks *= smoothstep(0.55, 0.9, uIntro);

  float spokeTotal = max(uSpokes, 1.0);
  float spokeCoord = turn * spokeTotal;
  float spokeIndex = floor(spokeCoord + 0.5);
  float spokes = stroke(abs(spokeCoord - spokeIndex) / spokeTotal * TAU * r / pxT, uLine) * smoothstep(0.05, 0.16, r);
  spokes *= inside * step(0.5, uSpokes);
  float cardinalCoord = turn * 4.0;
  float cardinal = stroke(abs(cardinalCoord - floor(cardinalCoord + 0.5)) / 4.0 * TAU * r / pxT, uLine) * smoothstep(0.02, 0.08, r) * inside;
  float hub = stroke(abs(r - 0.022) / pxR, uLine);
  float spokesIn = smoothstep(0.35, 0.8, uIntro);
  float axisDistance = abs(cardinalCoord - floor(cardinalCoord + 0.5)) / 4.0 * TAU * r / pxT;
  float rangeCoord = r * uRings * 5.0;
  float rangeMark = stroke(abs(rangeCoord - floor(rangeCoord + 0.5)) / (uRings * 5.0) / pxR, uLine);
  rangeMark *= 1.0 - smoothstep(3.0 * uPixel - 0.5, 3.0 * uPixel + 0.5, axisDistance);
  rangeMark *= smoothstep(0.06, 0.12, r) * inside;
  float bezel = stroke(abs(r - 1.065) / pxR, uLine) * uTicks * smoothstep(0.6, 0.95, uIntro);

  float grid = rings * 0.12 + outer * 0.24 + ticks * 0.22 + bezel * 0.08;
  grid += (spokes * 0.05 + cardinal * 0.08 + hub * 0.22 + rangeMark * 0.16) * spokesIn;
  grid *= uGrid;

  float behind;
  float edge;
  float trail;
  float lastPass;
  if (uMode < 0.5) {
    float ahead = fract((bearing - uSweep) / TAU + 0.5) - 0.5;
    behind = fract(uDirection * (uSweep - bearing) / TAU) * TAU;
    edge = stroke(abs(ahead) * TAU * r / pxT, uLine * 1.4) * smoothstep(0.0, 0.04, r) * inside;
    trail = exp(-behind / uTrail) * (1.0 - smoothstep(uSwept - 0.15, uSwept, behind));
    lastPass = floor(uCycle - behind / TAU);
  } else {
    behind = uSweep - r;
    edge = stroke(abs(behind) / pxR, uLine * 1.4) * inside;
    trail = behind >= 0.0 ? exp(-behind / uTrail) : 0.0;
    lastPass = behind >= 0.0 ? uCycle : uCycle - 1.0;
  }
  float sweepIn = smoothstep(0.45, 1.0, uIntro);
  trail *= inside * sweepIn;
  edge *= sweepIn;
  float glowTrail = pow(trail, 0.45);

  float returns = 0.0;
  if (uClutter > 0.0 && trail > 0.004) {
    float radialBin = floor(r * 120.0);
    float count = max(8.0, floor(radialBin * 5.0));
    float angularBin = floor(turn * count);
    vec2 drift = vec2(lastPass * 0.173, lastPass * 0.291);
    float weather = noise(p * 3.2 + drift) * 0.65 + noise(p * 7.1 - drift) * 0.35;
    float cluster = smoothstep(0.5, 0.78, weather);
    float density = uClutter * (0.02 + 0.35 * cluster) * (1.0 - smoothstep(0.55, 1.0, r));
    vec2 binSeed = vec2(radialBin, angularBin) + lastPass * 17.13;
    float speck = step(1.0 - density, hash(binSeed));
    vec2 inBin = vec2(fract(r * 120.0), fract(turn * count)) - 0.5;
    float shape = 1.0 - smoothstep(0.18, 0.5, length(inBin));
    speck *= shape * (0.45 + 0.55 * hash(binSeed + 7.7));
    returns = (speck * 1.1 + cluster * 0.16 * uClutter) * trail;
  }

  float heat = uHeat.z * exp(-dot(p - uHeat.xy, p - uHeat.xy) / 0.035);
  float lit = clamp(glowTrail * 0.9 + heat * 0.55, 0.0, 1.0);
  vec3 lineColor = mix(vec3(1.0), uAccent, lit);
  vec3 light = lineColor * grid * (1.0 + glowTrail * 3.0 + heat * 2.4);
  float fill = trail * 0.11 * (0.35 + 0.65 * smoothstep(0.0, 0.6, r));
  light += uAccent * (fill + returns * 0.55);
  light += mix(uAccent, vec3(1.0), 0.3) * edge * 1.3;
  outColor = vec4(light * uRange, 1.0);
}`,dt=`#version 300 es
in vec2 aCorner;
in vec4 aSprite;
in vec4 aStyle;
${Ye}
out vec2 vLocal;
out vec4 vStyle;
out float vKind;
void main() {
  float ct = cos(uTilt);
  float st = sin(uTilt);
  float c = cos(aStyle.w);
  float s = sin(aStyle.w);
  vec2 local = aCorner * 1.25;
  vec2 offset = vec2(c * local.x - s * local.y, s * local.x + c * local.y) * aSprite.z;
  vec3 world = vec3(aSprite.xy + offset, 0.0);
  vec3 eye = vec3(0.0, -uDistance * st, uDistance * ct);
  vec3 rel = world - eye;
  float xc = rel.x;
  float yc = dot(rel, vec3(0.0, ct, st));
  float zc = max(dot(rel, vec3(0.0, st, -ct)), 0.0001);
  vec2 center = uCenter / uResolution * 2.0 - 1.0;
  gl_Position = vec4(center * zc + 2.0 * uFocal * uViewHeight * vec2(xc, yc) / uResolution, 0.0, zc);
  vLocal = local;
  vStyle = aStyle;
  vKind = aSprite.w;
}`,mt=`#version 300 es
precision highp float;
in vec2 vLocal;
in vec4 vStyle;
in float vKind;
uniform vec3 uAccent;
uniform float uRange;
out vec4 outColor;
void main() {
  float shape;
  vec3 tint;
  if (vKind < 0.5) {
    float d = length(vLocal * vec2(0.62, 1.0));
    float aa = max(fwidth(d), 0.0001);
    shape = clamp((1.0 - d) / aa + 0.5, 0.0, 1.0);
    shape *= 0.5 + 0.5 * exp(-d * d * 2.5);
    tint = mix(uAccent, vec3(1.0), vStyle.y * 0.45 * exp(-d * d * 5.0));
  } else {
    float d = length(vLocal);
    float aa = max(fwidth(d), 0.0001);
    shape = clamp(1.0 - abs(d - 1.0) / (aa * 0.75), 0.0, 1.0);
    tint = mix(uAccent, vec3(1.0), 0.2);
  }
  outColor = vec4(tint * shape * vStyle.x * uRange, 1.0);
}`,ht=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform vec2 uTarget;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uTarget;
  vec4 sum = texture(uSource, uv) * 4.0;
  sum += texture(uSource, uv - uTexel);
  sum += texture(uSource, uv + uTexel);
  sum += texture(uSource, uv + vec2(uTexel.x, -uTexel.y));
  sum += texture(uSource, uv - vec2(uTexel.x, -uTexel.y));
  outColor = sum / 8.0;
}`,pt=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform sampler2D uBase;
uniform vec2 uTexel;
uniform vec2 uTarget;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uTarget;
  vec2 h = uTexel * 0.5;
  vec4 sum = texture(uSource, uv + vec2(-h.x * 2.0, 0.0));
  sum += texture(uSource, uv + vec2(h.x * 2.0, 0.0));
  sum += texture(uSource, uv + vec2(0.0, -h.y * 2.0));
  sum += texture(uSource, uv + vec2(0.0, h.y * 2.0));
  sum += texture(uSource, uv + vec2(-h.x, h.y)) * 2.0;
  sum += texture(uSource, uv + h) * 2.0;
  sum += texture(uSource, uv + vec2(h.x, -h.y)) * 2.0;
  sum += texture(uSource, uv - h) * 2.0;
  outColor = sum / 12.0 + texture(uBase, uv);
}`,xt=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform float uExposure;
uniform float uGlow;
uniform float uGrain;
uniform float uFade;
uniform float uOpacity;
uniform float uTime;
uniform float uLightMode;
uniform vec4 uBackground;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float smootherstep(float edge, float x) {
  float t = clamp(x / max(edge, 0.0001), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 hdr = texelFetch(uScene, ivec2(gl_FragCoord.xy), 0).rgb * uExposure;
  vec3 bloom = texture(uBloom, uv).rgb * uExposure * uGlow * 0.5;
  float edge = uFade * 0.5;
  float mask = smootherstep(edge, uv.x) * smootherstep(edge, 1.0 - uv.x) * smootherstep(edge, uv.y) * smootherstep(edge, 1.0 - uv.y);
  mask *= uOpacity;
  float grain = (hash(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain;
  vec4 color;
  if (uLightMode > 0.5) {
    float bloomPeak = max(bloom.r, max(bloom.g, bloom.b));
    float bloomLow = min(bloom.r, min(bloom.g, bloom.b));
    vec3 total = hdr + bloom * 0.3 * (bloomPeak - bloomLow) / max(bloomPeak, 0.0001);
    float peak = max(total.r, max(total.g, total.b));
    vec3 hue = total / max(peak, 0.0001);
    float tone = dot(hue, vec3(0.2126, 0.7152, 0.0722));
    float depth = mix(0.36, 0.09, smoothstep(0.06, 0.7, peak));
    vec3 ink = pow(clamp(hue * min(1.0, depth / max(tone, 0.001)), 0.0, 1.0), vec3(1.0 / 2.2));
    float alpha = clamp((1.0 - exp(-peak * 2.6)) * (1.0 + grain), 0.0, 1.0) * mask;
    color = vec4(ink * alpha, alpha);
  } else {
    vec3 mapped = 1.0 - exp(-(hdr + bloom));
    float level = max(mapped.r, max(mapped.g, mapped.b));
    mapped = clamp(mapped + grain * level, 0.0, 1.0) * mask;
    color = vec4(mapped, max(mapped.r, max(mapped.g, mapped.b)));
  }
  vec4 back = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  outColor = color + back * (1.0 - color.a);
}`,C=Math.PI*2,Ue=16,Oe=4,Ve=2,gt=2.2,Xe=2560,X=5,A=(s,b,d)=>Math.min(d,Math.max(b,s)),vt=s=>{let b=s>>>0;return()=>{b=b+1831565813>>>0;let d=b;return d=Math.imul(d^d>>>15,d|1),d^=d+Math.imul(d^d>>>7,d|61),((d^d>>>14)>>>0)/4294967296}},Ge=(s,b,d)=>{const R=s.createShader(b);return R?(s.shaderSource(R,d),s.compileShader(R),s.getShaderParameter(R,s.COMPILE_STATUS)?R:(s.deleteShader(R),null)):null},j=(s,b,d,R)=>{const P=Ge(s,s.VERTEX_SHADER,b),G=Ge(s,s.FRAGMENT_SHADER,d),y=s.createProgram();if(!P||!G||!y)return null;if(s.attachShader(y,P),s.attachShader(y,G),R.forEach((_,F)=>s.bindAttribLocation(y,F,_)),s.linkProgram(y),s.deleteShader(P),s.deleteShader(G),!s.getProgramParameter(y,s.LINK_STATUS))return s.deleteProgram(y),null;const W={},te=s.getProgramParameter(y,s.ACTIVE_UNIFORMS);for(let _=0;_<te;_++){const F=s.getActiveUniform(y,_);F&&(W[F.name]=s.getUniformLocation(y,F.name))}return{program:y,uniforms:W}},Ne=(s,b)=>{const d=s()*C,R=b?.94:.2+s()*.68,P=b?d+Math.PI+(s()-.5)*1.6:s()*C;return{x:Math.sin(d)*R,y:Math.cos(d)*R,heading:P,velocity:.012+s()*.03,turn:(s()-.5)*.18}};function yt({color:s="#3ef09a",backgroundColor:b="transparent",mode:d="sweep",speed:R=1,trail:P=.35,scale:G=.9,ringCount:y=6,spokeCount:W=12,ticks:te=!0,targets:_=6,clutter:F=.35,glow:ze=1,brightness:He=1,gridOpacity:je=1,lineWidth:We=1,tilt:Ke=0,centerX:$e=.5,centerY:qe=.5,mouseInteraction:Qe=!0,intro:Je=!0,grain:Ze=.03,fade:et=0,opacity:tt=1,lightMode:ot=!1,paused:rt=!1,dpr:at,className:de="",...nt}){const me=V.useRef(null),he=V.useRef(null),N=V.useRef(null),pe={color:String(s),backgroundColor:String(b),mode:d==="pulse"?"pulse":"sweep",speed:R,trail:A(P,.02,1),scale:Math.max(.05,G),ringCount:Math.round(A(y,1,24)),spokeCount:Math.round(A(W,0,72)),ticks:te,targets:Math.round(A(_,0,Ue)),clutter:A(F,0,1),glow:Math.max(0,ze),brightness:Math.max(0,He),gridOpacity:A(je,0,2),lineWidth:A(We,.25,4),tilt:A(Ke,0,80)*Math.PI/180,centerX:$e,centerY:qe,mouseInteraction:Qe,intro:Je,grain:Math.max(0,Ze),fade:A(et,0,1),opacity:A(tt,0,1),lightMode:ot,paused:rt,dpr:at},k=V.useRef(pe);return k.current=pe,V.useEffect(()=>{var Fe,Le;const S=me.current,h=he.current,e=h==null?void 0:h.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!S||!h||!e)return;const Y=!!e.getExtension("EXT_color_buffer_float"),oe=Y?1:.25,v={scene:j(e,ee,ft,["aPosition"]),sprite:j(e,dt,mt,["aCorner","aSprite","aStyle"]),down:j(e,ee,ht,["aPosition"]),up:j(e,ee,pt,["aPosition"]),composite:j(e,ee,xt,["aPosition"])};if(Object.values(v).some(t=>!t))return;const xe=e.createBuffer(),K=e.createVertexArray();e.bindVertexArray(K),e.bindBuffer(e.ARRAY_BUFFER,xe),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const ge=e.createBuffer(),re=e.createBuffer(),ae=e.createVertexArray();e.bindVertexArray(ae),e.bindBuffer(e.ARRAY_BUFFER,ge),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,re);for(let t=1;t<=2;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,32,(t-1)*16),e.vertexAttribDivisor(t,1);e.bindVertexArray(null);const ne=()=>({texture:e.createTexture(),framebuffer:e.createFramebuffer(),width:0,height:0}),ie=(t,o,a)=>{t.width===o&&t.height===a||(t.width=o,t.height=a,e.bindTexture(e.TEXTURE_2D,t.texture),Y?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,o,a,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,o,a,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.texture,0))},z=ne(),L=Array.from({length:X+1},ne),$=Array.from({length:X},ne),I=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),q=(Le=(Fe=window.matchMedia)==null?void 0:Fe.call(window,"(prefers-reduced-motion: reduce)").matches)!=null?Le:!1,se=new Map,ve=t=>{if(se.has(t))return se.get(t);let o=[1,1,1,1];if(I){I.clearRect(0,0,1,1),I.fillStyle="rgba(0, 0, 0, 0)",I.fillStyle=t,I.fillRect(0,0,1,1);const[a,c,r,l]=I.getImageData(0,0,1,1).data;o=l?[a/l,c/l,r/l,l/255]:[0,0,0,0]}return se.set(t,o),o},it=t=>ve(t).slice(0,3).map(o=>Math.pow(o,2.2)),Te=vt(7919),be=Array.from({length:Ue},()=>({...Ne(Te,!1),echoes:[]})),M={x:0,y:0,inside:!1,echoes:[]},w={x:0,y:0,inside:!1},T={width:1,height:1,ratio:1},i={time:0,sweep:0,swept:0,cycle:0,intro:k.current.intro&&!q?0:1,heat:0,heatVelocity:0,heatX:0,heatY:0},ue=new Float32Array(1280);let B=0,D=0,Q=!0;const Re=t=>t.scale*Math.min(T.width,T.height)/T.height,ye=t=>({distance:2*Ve/Re(t),focal:Ve,tilt:t.tilt}),st=(t,o,a)=>{const{distance:c,focal:r,tilt:l}=ye(t),m=(o-t.centerX*T.width)/T.height,p=(t.centerY*T.height-a)/T.height,f=Math.cos(l),x=Math.sin(l),n=m,u=r*x+p*f,g=-r*f+p*x;if(g>-1e-4)return null;const E=-c*x,Z=-(c*f)/g;return[n*Z,E+u*Z]},Ae=t=>t.mode==="pulse"?3.2:6,ut=(t,o)=>{const a=o*Math.abs(t.speed),c=t.mode==="pulse",r=c?1.15:C,l=a/Ae(t)*r,m=t.speed<0&&!c?-1:1,p=i.sweep;i.swept+=l;const f=n=>{n.echoes.unshift({x:n.x,y:n.y,time:i.time}),n.echoes.length>Oe&&(n.echoes.length=Oe)},x=(n,u)=>{if(c){const O=Math.hypot(n,u),Z=p,fe=p+l;return O>Z&&O<=fe||fe>r&&O<=fe-r}const g=Math.atan2(n,u),E=(m*(g-p)%C+C)%C;return E>0&&E<=l};for(let n=0;n<t.targets;n++){const u=be[n];u.heading+=u.turn*a,u.x+=Math.sin(u.heading)*u.velocity*a,u.y+=Math.cos(u.heading)*u.velocity*a,Math.hypot(u.x,u.y)>.96&&Object.assign(u,Ne(Te,!0)),x(u.x,u.y)&&f(u)}for(M.inside&&x(M.x,M.y)&&f(M),i.sweep+=m*l;i.sweep>=r;)i.sweep-=r,i.cycle+=1;for(;i.sweep<0;)i.sweep+=r,i.cycle+=1},ct=t=>{const o=2/(Re(t)*T.height),a=Ae(t)/Math.max(Math.abs(t.speed),.05)*1.1;let c=0;const r=(m,p,f,x,n,u,g)=>{c*8+8>ue.length||(ue.set([m,p,f,x,n,u,0,g],c*8),c++)},l=(m,p)=>{m.echoes.forEach((f,x)=>{const n=i.time-f.time,u=Math.exp(-n/a)*(x===0?1:.8);if(u<.01)return;const g=-Math.atan2(f.x,f.y);if(r(f.x,f.y,o*(x===0?3.4:2.4),0,u*p*2.2,x===0?1:.3,g),x===0&&n<1.4){const E=n/1.4,O=1-Math.pow(1-E,3);r(f.x,f.y,o*(4+26*O),1,(1-E)*(1-E)*p*1.4,0,0)}})};for(let m=0;m<t.targets;m++)l(be[m],1);return l(M,1.3),c},J=(t,o,a,c)=>{e.bindFramebuffer(e.FRAMEBUFFER,o?o.framebuffer:null),e.viewport(0,0,a,c),e.useProgram(t.program),e.drawArrays(e.TRIANGLES,0,3)},H=(t,o,a,c)=>{e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,c),e.uniform1i(t.uniforms[o],a)},we=(t,o)=>{const a=t.uniforms,{distance:c,focal:r,tilt:l}=ye(o);e.uniform2f(a.uResolution,h.width,h.height),e.uniform2f(a.uCenter,o.centerX*h.width,(1-o.centerY)*h.height),e.uniform1f(a.uViewHeight,h.height),e.uniform1f(a.uFocal,r),e.uniform1f(a.uDistance,c),e.uniform1f(a.uTilt,l)},ce=()=>{const t=k.current,o=it(t.color),a=i.intro;ie(z,h.width,h.height);const c=v.scene,r=c.uniforms;e.useProgram(c.program),we(c,t),e.uniform1f(r.uMode,t.mode==="pulse"?1:0),e.uniform1f(r.uSweep,i.sweep),e.uniform1f(r.uSwept,Math.min(i.swept,C+1)),e.uniform1f(r.uDirection,t.speed<0&&t.mode!=="pulse"?-1:1),e.uniform1f(r.uCycle,i.cycle),e.uniform1f(r.uTrail,t.mode==="pulse"?t.trail*.22:t.trail*C*.5),e.uniform1f(r.uRings,t.ringCount),e.uniform1f(r.uSpokes,t.spokeCount),e.uniform1f(r.uTicks,t.ticks?1:0),e.uniform1f(r.uGrid,t.gridOpacity),e.uniform1f(r.uLine,t.lineWidth*T.ratio),e.uniform1f(r.uClutter,t.clutter*(t.lightMode?.6:1)),e.uniform1f(r.uTime,i.time),e.uniform3fv(r.uAccent,o),e.uniform3f(r.uHeat,i.heatX,i.heatY,i.heat),e.uniform1f(r.uIntro,a),e.uniform1f(r.uRange,oe),e.uniform1f(r.uPixel,T.ratio),e.bindVertexArray(K),J(c,z,h.width,h.height);const l=ct(t);if(l>0){const n=v.sprite;e.useProgram(n.program),we(n,t),e.uniform3fv(n.uniforms.uAccent,o),e.uniform1f(n.uniforms.uRange,oe*Math.min(1,a*2)),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(ae),e.bindBuffer(e.ARRAY_BUFFER,re),e.bufferData(e.ARRAY_BUFFER,ue.subarray(0,l*8),e.DYNAMIC_DRAW),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,l),e.disable(e.BLEND)}e.bindVertexArray(K);let m=z;for(let n=0;Y&&n<=X;n++){const u=L[n],g=n===0?Math.round(T.width/2):m.width>>1,E=n===0?Math.round(T.height/2):m.height>>1;ie(u,Math.max(1,g),Math.max(1,E)),e.useProgram(v.down.program),e.uniform2f(v.down.uniforms.uTexel,1/m.width,1/m.height),e.uniform2f(v.down.uniforms.uTarget,u.width,u.height),H(v.down,"uSource",0,m.texture),J(v.down,u,u.width,u.height),m=u}for(let n=X-1;Y&&n>=0;n--){const u=n===X-1?L[X]:$[n+1],g=$[n];ie(g,L[n].width,L[n].height),e.useProgram(v.up.program),e.uniform2f(v.up.uniforms.uTexel,1/u.width,1/u.height),e.uniform2f(v.up.uniforms.uTarget,g.width,g.height),H(v.up,"uSource",0,u.texture),H(v.up,"uBase",1,L[n].texture),J(v.up,g,g.width,g.height)}const p=v.composite,f=p.uniforms;e.useProgram(p.program),e.uniform2f(f.uResolution,h.width,h.height),e.uniform1f(f.uExposure,1.5*t.brightness/oe),e.uniform1f(f.uGlow,Y?t.glow:0),e.uniform1f(f.uGrain,t.grain),e.uniform1f(f.uFade,t.fade),e.uniform1f(f.uOpacity,t.opacity),e.uniform1f(f.uTime,i.time%1e3),e.uniform1f(f.uLightMode,t.lightMode?1:0);const x=ve(t.backgroundColor);e.uniform4f(f.uBackground,x[0],x[1],x[2],x[3]),H(p,"uScene",0,z.texture),H(p,"uBloom",1,$[0].texture),J(p,null,h.width,h.height)},Ee=t=>{if(B=0,!Q||document.hidden)return;const o=k.current,a=D?Math.min(.05,(t-D)/1e3):1/60;D=t;const c=!o.paused&&!q;!o.intro||q?i.intro=1:i.intro<1&&(i.intro=Math.min(1,i.intro+a/gt));const r=o.mouseInteraction&&w.inside&&!q?st(o,w.x,w.y):null;M.inside=!!r&&Math.hypot(r[0],r[1])<.98,r&&(M.x=r[0],M.y=r[1],i.heatX+=(r[0]-i.heatX)*(1-Math.exp(-a*10)),i.heatY+=(r[1]-i.heatY)*(1-Math.exp(-a*10)));const l=M.inside?1:0;if(i.heatVelocity+=(120*(l-i.heat)-19*i.heatVelocity)*a,i.heat=A(i.heat+i.heatVelocity*a,0,1.2),c){i.time+=a;const p=.25+.75*A((i.intro-.35)/.65,0,1);ut(o,a*p)}ce();const m=i.intro<1||i.heat>.001||Math.abs(i.heatVelocity)>.001;c||m?B=Be(Ee):D=0},U=()=>{!B&&Q&&!document.hidden&&(B=Be(Ee))},le=()=>{const t=k.current,o=Math.max(1,S.clientWidth),a=Math.max(1,S.clientHeight),c=Math.min(t.dpr||window.devicePixelRatio||1,De.maxDpr)*Math.max(.7,De.bgRes),r=Math.max(o,a)*c,l=r>Xe?c*Xe/r:c;T.width=o,T.height=a,T.ratio=l,h.width=Math.max(1,Math.round(o*l)),h.height=Math.max(1,Math.round(a*l)),ce(),U()},Se=t=>{const o=S.getBoundingClientRect();w.x=t.clientX-o.left,w.y=t.clientY-o.top,w.inside=w.x>=0&&w.y>=0&&w.x<=o.width&&w.y<=o.height,U()},Me=()=>{w.inside=!1,U()},ke=()=>{D=0,U()},Ce=new ResizeObserver(le);Ce.observe(S);const Pe=new IntersectionObserver(t=>{Q=t.some(o=>o.isIntersecting),Q&&(D=0,U())});Pe.observe(S),window.addEventListener("pointermove",Se,{passive:!0}),document.documentElement.addEventListener("pointerleave",Me),document.addEventListener("visibilitychange",ke),le();let _e=k.current.dpr;return N.current=()=>{if(k.current.dpr!==_e){_e=k.current.dpr,le();return}B||ce(),U()},()=>{var t;lt(B),N.current=null,Ce.disconnect(),Pe.disconnect(),window.removeEventListener("pointermove",Se),document.documentElement.removeEventListener("pointerleave",Me),document.removeEventListener("visibilitychange",ke);for(const o of[z,...L,...$])e.deleteTexture(o.texture),e.deleteFramebuffer(o.framebuffer);for(const o of Object.values(v))e.deleteProgram(o.program);e.deleteBuffer(xe),e.deleteBuffer(ge),e.deleteBuffer(re),e.deleteVertexArray(K),e.deleteVertexArray(ae),h.isConnected||(t=e.getExtension("WEBGL_lose_context"))==null||t.loseContext()}},[]),V.useEffect(()=>{var S;(S=N.current)==null||S.call(N)}),Ie.jsx("div",{ref:me,className:`radar-container${de?` ${de}`:""}`,...nt,children:Ie.jsx("canvas",{ref:he,className:"radar-canvas","aria-hidden":"true"})})}export{yt as default};
