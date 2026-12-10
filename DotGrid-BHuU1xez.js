import{a as K,j as Ht}from"./anim-CqEVJmPp.js";import{f as Qt,Q as de,a as Wt}from"./index-DEWnU6Zf.js";import"./react-Tk722dZx.js";const me=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;

uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;

out vec2 vLocal;
out vec2 vPoint;
out float vLength;
out float vRadius;
out float vEnergy;

void main() {
  float energy = aState.x;
  float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
  float speed = length(aMotion.zw);
  float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;
  float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
  angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);
  vec2 dir = vec2(cos(angle), sin(angle));
  float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
  float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;
  vec2 local = aCorner * vec2(halfLength + pad, pad);
  vec2 point = aMotion.xy + dir * local.x + vec2(-dir.y, dir.x) * local.y;
  vLocal = local;
  vPoint = point;
  vLength = halfLength;
  vRadius = radius;
  vEnergy = energy;
  vec2 clip = point / uResolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`,ve=`#version 300 es
precision highp float;

in vec2 vLocal;
in vec2 vPoint;
in float vLength;
in float vRadius;
in float vEnergy;

uniform vec2 uResolution;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
uniform float uOpacity;
uniform float uFade;
uniform int uShape;

out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  float d;
  if (uShape == 1) {
    float corner = vRadius * 0.3;
    vec2 q = abs(vLocal) - vec2(vLength + vRadius, vRadius) + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
  }
  float aa = max(fwidth(d), 0.0001);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);
  float halo = uGlow * vEnergy * 0.5 * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));
  float alpha = body + (1.0 - body) * halo;
  vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.2, 0.0, 1.0));
  float fade = 1.0;
  if (uFade > 0.0) {
    vec2 edge = min(vPoint, uResolution - vPoint) / (uFade * 0.4 * min(uResolution.x, uResolution.y));
    fade = smootherstep01(edge.x) * smootherstep01(edge.y);
  }
  alpha *= uOpacity * fade;
  outColor = vec4(color * alpha, alpha);
}
`,$t=R=>{const m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(R).trim());if(!m)return[1,1,1];const L=m[1].length===3?m[1].replace(/./g,b=>b+b):m[1];return[0,2,4].map(b=>parseInt(L.slice(b,b+2),16)/255)},gt=R=>{const m=Math.min(1,Math.max(0,R));return m*m*m*(m*(m*6-15)+10)},pe=R=>{const L=R-1;return 1+L*L*((1.9+1)*L+1.9)},Kt=(R,m,L)=>{const b=R.createShader(m);return R.shaderSource(b,L),R.compileShader(b),b},we=({dotSize:R=5,gap:m=18,baseColor:L="#3a3446",activeColor:b="#ffffff",proximity:wt=140,strength:Jt=1,bounce:Zt=.6,tension:te=.4,returnDuration:ee=.8,shockRadius:ne=320,shockStrength:oe=5,swell:Mt=.8,stretch:At=.5,glow:Rt=.5,shape:bt="circle",fade:Ft=0,opacity:Et=1,intro:re=!0,mouseInteraction:St=!0,clickShock:ae=!0,paused:Lt=!1,dpr:ie,className:se="",style:ce})=>{const Bt=K.useRef(null),ot=K.useRef(null),_t={dotSize:R,gap:m,baseColor:L,activeColor:b,proximity:wt,strength:Jt,bounce:Zt,tension:te,returnDuration:ee,shockRadius:ne,shockStrength:oe,swell:Mt,stretch:At,glow:Rt,shape:bt,fade:Ft,opacity:Et,intro:re,mouseInteraction:St,clickShock:ae,paused:Lt,dpr:ie},F=K.useRef(_t);return F.current=_t,K.useEffect(()=>{const v=Bt.current;if(!v)return;const t=v.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return;const k=t.createProgram();if(t.attachShader(k,Kt(t,t.VERTEX_SHADER,me)),t.attachShader(k,Kt(t,t.FRAGMENT_SHADER,ve)),t.linkProgram(k),!t.getProgramParameter(k,t.LINK_STATUS))return;const E={};for(const o of["uResolution","uSize","uSwell","uStretch","uGlow","uBase","uActive","uOpacity","uFade","uShape"])E[o]=t.getUniformLocation(k,o);const dt=t.createVertexArray();t.bindVertexArray(dt);const Ot=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,Ot),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);const rt=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,rt),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,24,16),t.vertexAttribDivisor(2,1),t.bindVertexArray(null);const J=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h={width:0,height:0,left:0,top:0,ratio:1},p={count:0,cols:1,rows:1,cell:1,centerX:0,centerY:0,reach:1};let O=new Float32Array(0),s=new Float32Array(0),c=new Float32Array(0),Z=new Float32Array(0),at=new Float32Array(0),w=new Float32Array(0),mt=new Float32Array(0),P=new Float32Array(0);const e={x:0,y:0,vx:0,vy:0,time:0,inside:!1,presence:0},X=[];let S=F.current.intro&&!J?-1:null,it=!0,q=0,vt=0;const Pt=()=>{const{dotSize:o,gap:n}=F.current,r=Math.max(2,o+n),d=Math.max(1,Math.floor((h.width+n)/r)),x=Math.max(1,Math.floor((h.height+n)/r)),M=(h.width-(d*r-n))/2+o/2,A=(h.height-(x*r-n))/2+o/2,u=d*x;O=new Float32Array(u*2),s=new Float32Array(u*2),c=new Float32Array(u*2),Z=new Float32Array(u*2),at=new Float32Array(u*2),w=new Float32Array(u*4),mt=new Float32Array(u),P=new Float32Array(u*6);for(let g=0;g<x;g++)for(let f=0;f<d;f++){const B=(g*d+f)*2;O[B]=M+f*r,O[B+1]=A+g*r}Object.assign(p,{count:u,cols:d,rows:x,cell:r,centerX:h.width/2,centerY:h.height/2,reach:Math.hypot(h.width,h.height)/2}),t.bindBuffer(t.ARRAY_BUFFER,rt),t.bufferData(t.ARRAY_BUFFER,P.byteLength,t.DYNAMIC_DRAW)},Tt=()=>{var x,M;const o=v.getBoundingClientRect(),n=Math.min((M=(x=F.current.dpr)!=null?x:window.devicePixelRatio)!=null?M:1,de.maxDpr),r=Math.max(1,Math.round(o.width)),d=Math.max(1,Math.round(o.height));Object.assign(h,{width:r,height:d,left:o.left,top:o.top,ratio:n}),v.width=Math.round(r*n),v.height=Math.round(d*n),Pt(),st(performance.now())},le=(o,n)=>{const r=F.current,d=J?0:1,x=1-.85*Math.min(1,Math.max(0,r.bounce)),M=4/(x*Math.max(.2,r.returnDuration)),A=M*M,u=2*x*M,g=Math.max(1,r.proximity),f=Math.hypot(e.vx,e.vy),B=r.mouseInteraction&&e.inside?6500*Math.tanh(f/900)*r.strength*d:0,ct=f>.001?e.vx/f:0,lt=f>.001?e.vy/f:0,I=p.cell*1.4,tt=650,D=X.map(l=>{const i=(n-l.start)/1e3*tt,y=gt(1-i/Math.max(1,r.shockRadius));return{...l,front:i,amplitude:y*r.shockStrength*p.cell*.24*d}}),_=(Math.max(0,r.tension)*900)**2/(p.cell*p.cell),j=Math.sqrt(_)*.06,fe=Math.sqrt(A+8*_)+u+8*j,Gt=Math.min(24,Math.max(1,Math.ceil(o/Math.min(1/120,1.2/fe)))),xt=o/Gt;for(let l=0;l<p.count;l++){const i=l*2,y=O[i],a=O[i+1];let Q=0,W=0;if(B>0){const Y=y+s[i]-e.x,et=a+s[i+1]-e.y,z=Math.hypot(Y,et);if(z<g){const H=gt(1-z/g)*B,$=z>.001?Y/z:0,nt=z>.001?et/z:0;Q+=H*(ct+$*.6),W+=H*(lt+nt*.6)}}let U=0,V=0,N=0,G=0;for(const Y of D){if(Y.amplitude<=0)continue;const et=y-Y.x,z=a-Y.y,H=Math.hypot(et,z),$=(H-Y.front)/I;if(Math.abs($)<3&&H>.001){const nt=et/H,yt=z/H,qt=Math.exp(-$*$),ht=Y.amplitude*qt,jt=Y.amplitude*2*$*qt/I*tt;U+=nt*ht,V+=yt*ht,N+=nt*jt,G+=yt*jt,Q+=nt*ht*A*.35,W+=yt*ht*A*.35}}Z[i]=Q,Z[i+1]=W;const ft=l*4;w[ft]=U,w[ft+1]=V,w[ft+2]=N,w[ft+3]=G}const{cols:ut,rows:kt}=p,C=ut*2;for(let l=0;l<Gt;l++){for(let i=0;i<kt;i++)for(let y=0;y<ut;y++){const a=(i*ut+y)*2;let Q=Z[a]-A*s[a]-u*c[a],W=Z[a+1]-A*s[a+1]-u*c[a+1];if(_>0){let U=-4*s[a],V=-4*s[a+1],N=-4*c[a],G=-4*c[a+1];y>0&&(U+=s[a-2],V+=s[a-1],N+=c[a-2],G+=c[a-1]),y<ut-1&&(U+=s[a+2],V+=s[a+3],N+=c[a+2],G+=c[a+3]),i>0&&(U+=s[a-C],V+=s[a-C+1],N+=c[a-C],G+=c[a-C+1]),i<kt-1&&(U+=s[a+C],V+=s[a+C+1],N+=c[a+C],G+=c[a+C+1]),Q+=_*U+j*N,W+=_*V+j*G}at[a]=c[a]+Q*xt,at[a+1]=c[a+1]+W*xt}for(let i=0;i<s.length;i++)c[i]=at[i],s[i]+=c[i]*xt}for(let l=0;l<p.count;l++){const i=l*2,y=l*4;mt[l]=Math.min(1,Math.hypot(c[i]+w[y+2],c[i+1]+w[y+3])/380*.85+Math.hypot(s[i]+w[y],s[i+1]+w[y+1])/(p.cell*2.2)*.35)}for(let l=X.length-1;l>=0;l--)D[l].front>r.shockRadius+I*3&&X.splice(l,1);const Xt=1-Math.exp(-o/.08);e.vx-=e.vx*Xt,e.vy-=e.vy*Xt;const he=r.mouseInteraction&&e.inside?1:0;e.presence+=(he-e.presence)*(1-Math.exp(-o/.2))},st=o=>{const n=F.current,r=Math.max(1,n.proximity),x=(S===null?1/0:S<0?0:(o-S)/1e3)*p.reach*1.25,M=p.cell*4;for(let g=0;g<p.count;g++){const f=g*2,B=g*4,ct=O[f]+s[f]+w[B],lt=O[f+1]+s[f+1]+w[B+1];let I=mt[g];if(e.presence>.001){const _=Math.hypot(ct-e.x,lt-e.y);_<r&&(I=Math.max(I,gt(1-_/r)*.4*e.presence))}let tt=1;if(S!==null){const _=Math.hypot(O[f]-p.centerX,O[f+1]-p.centerY),j=Math.min(1,Math.max(0,(x-_)/M));tt=j>=1?1:Math.max(0,pe(j)),I=Math.max(I,Math.sin(j*Math.PI)*.6)}const D=g*6;P[D]=ct,P[D+1]=lt,P[D+2]=c[f]+w[B+2],P[D+3]=c[f+1]+w[B+3],P[D+4]=I,P[D+5]=tt}const A=$t(n.baseColor),u=$t(n.activeColor);t.viewport(0,0,v.width,v.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(k),t.uniform2f(E.uResolution,h.width,h.height),t.uniform1f(E.uSize,Math.max(.5,n.dotSize)),t.uniform1f(E.uSwell,J?0:Math.max(0,n.swell)),t.uniform1f(E.uStretch,J?0:Math.max(0,n.stretch)),t.uniform1f(E.uGlow,Math.max(0,n.glow)),t.uniform3f(E.uBase,A[0],A[1],A[2]),t.uniform3f(E.uActive,u[0],u[1],u[2]),t.uniform1f(E.uOpacity,Math.min(1,Math.max(0,n.opacity))),t.uniform1f(E.uFade,Math.min(1,Math.max(0,n.fade))),t.uniform1i(E.uShape,n.shape==="square"?1:0),t.bindVertexArray(dt),t.bindBuffer(t.ARRAY_BUFFER,rt),t.bufferSubData(t.ARRAY_BUFFER,0,P),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,p.count),t.bindVertexArray(null)},ue=o=>{if(X.length)return!1;if(S!==null){if(S<0||(o-S)/1e3<1.6)return!1;S=null}if(Math.abs(e.vx)+Math.abs(e.vy)>1)return!1;const n=F.current.mouseInteraction&&e.inside?1:0;if(Math.abs(n-e.presence)>.002)return!1;for(let r=0;r<s.length;r++)if(Math.abs(s[r])>.02||Math.abs(c[r])>.5)return!1;return!0},It=o=>{if(q=0,F.current.paused||!it)return;S!==null&&S<0&&(S=o);const n=Math.min(.05,(o-vt)/1e3||0);vt=o,le(n,o),st(o),ue(o)||(q=Wt(It))},T=()=>{q||F.current.paused||!it||(vt=performance.now(),q=Wt(It))},Dt=o=>{const n=v.getBoundingClientRect();return h.left=n.left,h.top=n.top,[o.clientX-n.left,o.clientY-n.top]},Yt=o=>{if(!F.current.mouseInteraction)return;const[n,r]=Dt(o),d=n>=0&&r>=0&&n<=h.width&&r<=h.height,x=o.timeStamp||performance.now();if(d&&e.inside&&e.time){const M=Math.max(4,x-e.time)/1e3,A=(n-e.x)/M,u=(r-e.y)/M;e.vx+=(A-e.vx)*.6,e.vy+=(u-e.vy)*.6}else e.vx=0,e.vy=0;e.x=n,e.y=r,e.time=x,(d!==e.inside||d)&&(e.inside=d,T())},pt=()=>{e.inside=!1,e.time=0,T()},zt=o=>{o.relatedTarget||pt()},Ct=o=>{if(!F.current.clickShock||J)return;const[n,r]=Dt(o);n<0||r<0||n>h.width||r>h.height||(X.push({x:n,y:r,start:performance.now()}),X.length>6&&X.shift(),T())};window.addEventListener("pointermove",Yt,{passive:!0}),window.addEventListener("pointerdown",Ct,{passive:!0}),window.addEventListener("pointerout",zt),window.addEventListener("blur",pt);const Ut=new ResizeObserver(()=>{Tt(),T()});Ut.observe(v);const Vt=new IntersectionObserver(([o])=>{it=o.isIntersecting,it&&T()});Vt.observe(v);const Nt=()=>{document.hidden?(Qt(q),q=0):T()};return document.addEventListener("visibilitychange",Nt),Tt(),T(),ot.current={rebuild:()=>{Pt(),st(performance.now()),T()},refresh:()=>{st(performance.now()),T()}},()=>{Qt(q),Ut.disconnect(),Vt.disconnect(),window.removeEventListener("pointermove",Yt),window.removeEventListener("pointerdown",Ct),window.removeEventListener("pointerout",zt),window.removeEventListener("blur",pt),document.removeEventListener("visibilitychange",Nt),t.deleteBuffer(Ot),t.deleteBuffer(rt),t.deleteVertexArray(dt),t.deleteProgram(k),ot.current=null}},[]),K.useEffect(()=>{var v;(v=ot.current)==null||v.rebuild()},[R,m]),K.useEffect(()=>{var v;(v=ot.current)==null||v.refresh()},[L,b,Mt,At,Rt,bt,Ft,Et,Lt,wt,St]),Ht.jsx("div",{className:`dot-grid ${se}`.trim(),style:ce,children:Ht.jsx("canvas",{ref:Bt,className:"dot-grid__canvas"})})};export{we as default};
