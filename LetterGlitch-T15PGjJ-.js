import{a as K,j as at}from"./anim-CqEVJmPp.js";import{f as Bt,a as st,Q as ct}from"./index-DEWnU6Zf.js";import"./react-Tk722dZx.js";const it="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789",lt="ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace",Ot=["#ffffff","#61dca3"],Gt=["#18181b","#0f9f6e"],Fe=8,Wt=1.4,Ht=.2,Nt=.1,qt=48,Yt=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,zt=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uAtlas;
uniform sampler2D uState;
uniform ivec2 uCell;
uniform ivec2 uGrid;
uniform int uAtlasColumns;
uniform vec2 uResolution;
uniform vec2 uOrigin;
uniform vec3 uBase;
uniform float uBaseOpacity;
uniform vec3 uColors[8];
uniform float uEdge;
uniform float uCenter;
uniform vec2 uPointer;
uniform float uRadius;
uniform float uPresence;
uniform float uReveal;
uniform float uTime;
uniform float uFlow;
uniform float uFlowScale;
uniform vec4 uBackground;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float smoother(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) - uOrigin;
  ivec2 q = ivec2(floor(frag));
  ivec2 cell = q / uCell;
  vec4 color = vec4(0.0);
  if (all(greaterThanEqual(q, ivec2(0))) && all(lessThan(cell, uGrid))) {
    vec4 state = texelFetch(uState, cell, 0);
    int glyph = int(state.r * 255.0 + 0.5);
    ivec2 texel = ivec2(glyph % uAtlasColumns, glyph / uAtlasColumns) * uCell + (q - cell * uCell);
    float coverage = texelFetch(uAtlas, texel, 0).a;
    if (coverage > 0.0) {
      vec2 center = vec2(cell * uCell) + vec2(uCell) * 0.5 + uOrigin;
      float mask = 1.0;
      if (uEdge > 0.0) {
        vec2 edge = min(center, uResolution - center) / uEdge;
        mask = smoother(edge.x) * smoother(edge.y);
      }
      if (uCenter > 0.0) {
        vec2 room = max(abs(center - uResolution * 0.5) - uResolution * vec2(0.3, 0.24), 0.0);
        float soft = min(uResolution.x, uResolution.y) * 0.24;
        mask *= 1.0 - uCenter * (1.0 - smoother(length(room) / soft));
      }
      float seed = hash(vec2(cell) + 17.0);
      float rest = state.g * uBaseOpacity * (0.8 + 0.2 * sin(uTime * (0.5 + 1.2 * seed) + seed * 40.0));
      if (uFlow > 0.0) {
        vec2 p = center / uFlowScale;
        float n = 0.65 * noise(p + vec2(uTime * 0.05, uTime * 0.03)) + 0.35 * noise(p * 2.03 - vec2(uTime * 0.04, -uTime * 0.06));
        rest *= mix(1.0, 0.1 + 1.7 * smoothstep(0.25, 0.8, n), uFlow);
      }
      if (uPresence > 0.0) {
        float d = length(center - uPointer) / uRadius;
        float f = clamp(1.0 - d * d, 0.0, 1.0);
        rest = mix(rest, max(rest, uReveal * step(0.004, state.g)), f * f * uPresence);
      }
      float heat = state.b;
      rest = min(rest, 1.0) * (1.0 - heat);
      vec3 tint = uColors[int(state.a * 255.0 + 0.5)];
      float weight = coverage * mask;
      color = vec4((uBase * rest + tint * heat) * weight, (rest + heat) * weight);
    }
  }
  outColor = color + uBackground * (1.0 - color.a);
}`,_=(f,y,P)=>Math.min(P,Math.max(y,f)),Vt=f=>{const y=_(f,0,1);return y*y*y*(y*(y*6-15)+10)},ut=(f,y,P)=>{const M=f.createShader(y);return M?(f.shaderSource(M,P),f.compileShader(M),f.getShaderParameter(M,f.COMPILE_STATUS)?M:(f.deleteShader(M),null)):null},$t=f=>{const y=ut(f,f.VERTEX_SHADER,Yt),P=ut(f,f.FRAGMENT_SHADER,zt),M=f.createProgram();if(!y||!P||!M)return null;if(f.attachShader(M,y),f.attachShader(M,P),f.linkProgram(M),f.deleteShader(y),f.deleteShader(P),!f.getProgramParameter(M,f.LINK_STATUS))return f.deleteProgram(M),null;const re={},xe=f.getProgramParameter(M,f.ACTIVE_UNIFORMS);for(let Q=0;Q<xe;Q++){const ae=f.getActiveUniform(M,Q);if(!ae)continue;const se=ae.name.replace(/\[0\]$/,"");re[se]=f.getUniformLocation(M,se)}return{program:M,uniforms:re}},Zt=({glitchColors:f,baseColor:y,characters:P=it,fontFamily:M=lt,fontSize:re=14,spacing:xe=.6,density:Q=.9,baseOpacity:ae=.16,glitchAmount:se=.5,speed:ft=1,smooth:ht=!0,interactive:mt=!0,cursorRadius:dt=140,clickEffect:pt="tear",flow:gt=.5,edgeFade:Mt=0,centerFade:xt=0,intro:vt=!0,lightMode:Pe=!1,backgroundColor:wt,dpr:yt,className:Le="",style:Et,...Tt})=>{const De=K.useRef(null),Ie=K.useRef(null),J=K.useRef(null),Ue={colors:((Array.isArray(f)&&f.length?f:null)||(Pe?Gt:Ot)).slice(0,Fe),baseColor:y||(Pe?"#18181b":"#ffffff"),characters:P||it,fontFamily:M||lt,fontSize:_(re,6,96),spacing:_(xe,0,2),density:_(Q,0,1),baseOpacity:_(ae,0,1),glitchAmount:_(se,0,1),speed:Math.max(0,ft),smooth:ht,interactive:mt,cursorRadius:Math.max(0,dt),clickEffect:pt,flow:_(gt,0,1),edgeFade:_(Mt,0,.5),centerFade:_(xt,0,1),intro:vt,backgroundColor:wt,dpr:yt},E=K.useRef(Ue);return E.current=Ue,K.useEffect(()=>{var nt,ot,Me,rt;const L=De.current,x=Ie.current,o=x==null?void 0:x.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!L||!x||!o)return;const ce=$t(o);if(!ce)return;const d=ce.uniforms,Xe=o.createVertexArray(),ke=()=>{const t=o.createTexture();return o.bindTexture(o.TEXTURE_2D,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),t},ve=ke(),we=ke(),Rt=o.getParameter(o.MAX_TEXTURE_SIZE),ie=document.createElement("canvas"),D=ie.getContext("2d"),G=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(!D)return;const Be=new Map,ye=t=>{const n=String(t),e=Be.get(n);if(e)return e;let r=[1,1,1];if(G){G.clearRect(0,0,1,1),G.fillStyle="#ffffff",G.fillStyle=n,G.fillRect(0,0,1,1);const[i,s,l]=G.getImageData(0,0,1,1).data;r=[i/255,s/255,l/255]}return Be.set(n,r),r},X=(ot=(nt=window.matchMedia)==null?void 0:nt.call(window,"(prefers-reduced-motion: reduce)").matches)!=null?ot:!1,v={width:1,height:1,ratio:1},a={cols:0,rows:0,cellW:0,cellH:0,originX:0,originY:0,atlasColumns:1},c={x:0,y:0,sx:0,sy:0,inside:!1,presence:0,stir:0,fresh:!0},k=[],le=new Float32Array(Fe*3),Oe=new Set;let Z=[0],ue="",Ge="",fe=1,R=0,w=new Uint8Array(0),W=new Float32Array(0),H=new Float32Array(0),U=new Float32Array(0),ee=new Float32Array(0),te=new Float32Array(0),N=new Float32Array(0),he=new Float32Array(0),Ee=new Float32Array(0),q=new Float32Array(0),B=new Int32Array(0),Y=new Int32Array(0),z=0,me=E.current.intro&&!X,We=0,He=0,Te=-1,Re=0,Ae=0,Ce=0,b=!0,ne=0,V=0,de=!0,Ne=!0;const oe=()=>Z[Math.random()*Z.length|0],O=()=>Math.random()*fe|0,be=(t,n=1)=>he[t]<E.current.density?Math.round(Ee[t]*255*n):0,pe=(t,n)=>{const e=Math.floor((t-a.originX)/a.cellW),r=Math.floor((n-a.originY)/a.cellH);return e<0||r<0||e>=a.cols||r>=a.rows?-1:r*a.cols+e},$=(t,n,e,r,i,s=0)=>{if(B[t]<0){B[t]=z,Y[z++]=t,W[t]=0,U[t]=e,H[t]=n,ee[t]=r,te[t]=0,N[t]=s,w[t*4+3]=i;return}W[t]<.15&&(w[t*4+3]=i),H[t]=U[t]>0?Math.max(H[t],n):n,U[t]=Math.max(U[t],e),ee[t]=Math.max(ee[t],r),N[t]=Math.min(N[t],s)},At=t=>{const n=Y[t],e=Y[--z];Y[t]=e,B[e]=t,B[n]=-1,W[n]=0,w[n*4+2]=0},Ct=()=>{var F;const t=E.current,n=t.fontSize*v.ratio,e=`${n}px ${t.fontFamily}`,r=Array.from(t.characters),i=Array.from(new Set(r)).slice(0,256);D.font=e;let s=1;i.forEach(S=>{s=Math.max(s,D.measureText(S).width)});const l=D.measureText("M"),p=Math.max(2,Math.ceil(s+n*t.spacing)),T=Math.max(2,Math.ceil(n*(.95+t.spacing))),u=Math.max(1,Math.min(i.length,Math.floor(Rt/p)));ie.width=u*p,ie.height=Math.ceil(i.length/u)*T,D.font=e,D.textAlign="center",D.textBaseline="alphabetic",D.fillStyle="#ffffff";const m=T/2+(l.actualBoundingBoxAscent-l.actualBoundingBoxDescent)/2;i.forEach((S,j)=>{D.fillText(S,j%u*p+p/2,Math.floor(j/u)*T+m)}),o.bindTexture(o.TEXTURE_2D,ve),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,ie);const h=new Map(i.map((S,j)=>[S,j])),g=r.map(S=>h.get(S)).filter(S=>S!==void 0),A=g.length!==Z.length||g.some((S,j)=>S!==Z[j]);Z=g.length?g:[0];const C=p!==a.cellW||T!==a.cellH;return a.cellW=p,a.cellH=T,a.atlasColumns=u,!Oe.has(e)&&((F=document.fonts)!=null&&F.load)&&(Oe.add(e),document.fonts.load(e,t.characters).then(()=>{Ne&&(ue="",I())}).catch(()=>{})),{resized:C,charsChanged:A}},bt=(t,n,e,r)=>{const i=(t+.5)/e-.5,s=(n+.5)/r-.5,l=Math.min(1,Math.hypot(i,s*.8)*1.6);return Wt*(.3*l+.7*Math.random()**1.3)},qe=()=>{const t=Math.ceil(x.width/a.cellW)+1,n=Math.ceil(x.height/a.cellH)+1;if(a.originX=Math.floor((x.width-t*a.cellW)/2),a.originY=Math.floor((x.height-n*a.cellH)/2),t===a.cols&&n===a.rows)return;const e=t*n,r=new Uint8Array(e*4),i=new Float32Array(e),s=new Float32Array(e),l=new Float32Array(e),p=Math.floor((a.cols-t)/2),T=Math.floor((a.rows-n)/2);for(let u=0;u<n;u++)for(let m=0;m<t;m++){const h=u*t+m,g=m+p,A=u+T;if(g>=0&&A>=0&&g<a.cols&&A<a.rows){const C=A*a.cols+g;r[h*4]=w[C*4],r[h*4+1]=w[C*4+1],i[h]=he[C],s[h]=Ee[C],l[h]=q[C]}else r[h*4]=oe(),i[h]=Math.random(),s[h]=.55+.45*Math.random(),l[h]=me?bt(m,u,t,n):-1}a.cols=t,a.rows=n,R=e,w=r,he=i,Ee=s,q=l,W=new Float32Array(e),H=new Float32Array(e),U=new Float32Array(e),ee=new Float32Array(e),te=new Float32Array(e),N=new Float32Array(e),B=new Int32Array(e).fill(-1),Y=new Int32Array(e),z=0,k.length=0;for(let u=0;u<e;u++)w[u*4+1]=q[u]>=0?0:be(u);Te=E.current.density,o.bindTexture(o.TEXTURE_2D,we),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,t,n,0,o.RGBA,o.UNSIGNED_BYTE,w),b=!1},Ye=()=>{const t=E.current,n=`${t.fontSize*v.ratio}|${t.fontFamily}|${t.spacing}|${t.characters}`;if(n===ue)return;ue=n;const{resized:e,charsChanged:r}=Ct();if((e||!a.cols)&&qe(),r){for(let i=0;i<R;i++)w[i*4]=oe();b=!0}},St=()=>{var e;const t=E.current,n=t.colors.join(",");if(n!==Ge){Ge=n,fe=Math.max(1,t.colors.length);for(let r=0;r<Fe;r++){const i=ye((e=t.colors[Math.min(r,fe-1)])!=null?e:"#ffffff");le[r*3]=i[0],le[r*3+1]=i[1],le[r*3+2]=i[2]}for(let r=0;r<R;r++)w[r*4+3]>=fe&&(w[r*4+3]=O());b=!0}},Se=t=>{k.length<qt&&k.push({carry:0,after:0,wiggle:0,branch:0,...t})},_t=(t,n)=>{const e=pe(t,n);if(e<0)return;const r=Math.floor(e/a.cols),i=a.cols*a.cellW;for(let s=-2;s<=2;s++){const l=r+s;if(l<0||l>=a.rows)continue;const p=1-Math.abs(s)/3;if(s!==0&&Math.random()>.3+.6*p)continue;const T=O(),u=a.originY+(l+.5)*a.cellH,m=(Math.random()-.5)*6*a.cellW*(1-p);[0,Math.PI].forEach(h=>{const g=i*(.12+.5*p*(.4+.6*Math.random()));Se({x:t+m,y:u,angle:h,life:g,span:g,speed:(2200+Math.random()*1200)*v.ratio,after:Math.abs(s)*.035+Math.random()*.03,color:T})})}},Ft=(t,n)=>{const e=Math.min(v.width,v.height)*v.ratio,r=5+(Math.random()*3|0),i=Math.random()*Math.PI*2;for(let s=0;s<r;s++){const l=e*(.25+Math.random()*.3);Se({x:t,y:n,angle:i+s/r*Math.PI*2+(Math.random()-.5)*.4,life:l,span:l,speed:(700+Math.random()*400)*v.ratio,wiggle:.2,branch:.03,color:O()})}},Pt=(t,n)=>{const e=pe(t,n);e<0||($(e,1,.08,.8,O()),E.current.clickEffect==="burst"?Ft(t,n):_t(t,n))},Lt=t=>{for(let n=k.length-1;n>=0;n--){const e=k[n];if(e.after>0){e.after-=t;continue}const r=Math.max(1,Math.abs(Math.cos(e.angle))*a.cellW+Math.abs(Math.sin(e.angle))*a.cellH*.6);for(e.carry+=e.speed*t;e.carry>=r&&e.life>0;){e.carry-=r,e.life-=r,e.angle+=(Math.random()-.5)*e.wiggle,e.x+=Math.cos(e.angle)*r,e.y+=Math.sin(e.angle)*r;const i=pe(e.x,e.y);if(i<0){e.life=0;break}const s=e.life/e.span;if($(i,.5+.5*s,.03+Math.random()*.05,.5+.5*s,e.color),e.branch&&Math.random()<e.branch){const l=Math.random()<.5?-1:1,p=e.life*(.45+Math.random()*.3);Se({x:e.x,y:e.y,angle:e.angle+l*(.5+Math.random()*.5),life:p,span:e.span,speed:e.speed,wiggle:e.wiggle,color:e.color})}}e.life<=0&&k.splice(n,1)}},Dt=t=>{const n=E.current;if(X||n.speed<=0||!R)return;Re+=R*Ht*n.speed*t;let e=Math.min(R,Re|0);for(Re-=e;e-- >0;){const s=Math.random()*R|0;B[s]<0&&(w[s*4]=oe(),b=!0)}const r=Math.max(n.speed,.2);Ae+=R*n.glitchAmount**1.6*Nt*n.speed*t;let i=Math.min(R,Ae|0);for(Ae-=i;i-- >0;){const s=Math.random()*R|0,l=O(),p=.45+.55*Math.random(),T=(.04+Math.random()*.26)/r,u=(.45+Math.random()*.6)/r,m=Math.random();if(m<.24){const h=s%a.cols,g=m<.015,A=Math.min(a.cols-h,g?10+(Math.random()*24|0):2+(Math.random()*7|0)),C=(g?.012:.028)/r;for(let F=0;F<A;F++)$(s+F,p,T,u,l,F*C)}else $(s,p,T,u,l)}},It=t=>{const n=E.current;if(c.presence<.02||X||!R)return;const e=n.cursorRadius*v.ratio;if(e<1)return;const r=Math.max(0,Math.floor((c.sx-e-a.originX)/a.cellW)),i=Math.min(a.cols-1,Math.floor((c.sx+e-a.originX)/a.cellW)),s=Math.max(0,Math.floor((c.sy-e-a.originY)/a.cellH)),l=Math.min(a.rows-1,Math.floor((c.sy+e-a.originY)/a.cellH)),p=c.presence*(3+9*c.stir)*t;for(let m=s;m<=l;m++){const h=(a.originY+(m+.5)*a.cellH-c.sy)/e;for(let g=r;g<=i;g++){const A=(a.originX+(g+.5)*a.cellW-c.sx)/e,C=A*A+h*h;if(C>=1)continue;const F=m*a.cols+g;B[F]<0&&Math.random()<(1-C)*(1-C)*p&&(w[F*4]=oe(),b=!0)}}const T=Math.PI*e*e/(a.cellW*a.cellH);Ce+=T*c.presence*(.15+4*c.stir)*t;let u=Math.min(512,Ce|0);for(Ce-=u;u-- >0;){const m=Math.random()*Math.PI*2,h=Math.sqrt(Math.random()),g=(1-h*h)**2;if(Math.random()>g)continue;const A=pe(c.sx+Math.cos(m)*h*e,c.sy+Math.sin(m)*h*e);A<0||$(A,(.3+.7*Math.random())*(.45+.55*c.stir),.02+Math.random()*.08,.35+Math.random()*.4,O())}},Ut=t=>{const n=E.current,e=Math.max(n.speed,.5),r=1-Math.exp(-t/.05);for(let i=0;i<z;){const s=Y[i];if(N[s]>0){N[s]-=t,i++;continue}let l=W[s];if(U[s]>0?(U[s]-=t,l=n.smooth?l+(H[s]-l)*r:H[s]):l=n.smooth?l*Math.exp(-t*4/Math.max(ee[s],.05)):0,l<.012&&U[s]<=0){At(i),b=!0;continue}W[s]=l,te[s]-=t,te[s]<=0&&(w[s*4]=oe(),te[s]=(.045+.45*(1-l)*(1-l))*(.6+.8*Math.random())/e),w[s*4+2]=Math.round(l*255),b=!0,i++}},Xt=t=>{if(!me)return;const n=E.current;let e=!1;for(let r=0;r<R;r++){const i=q[r];if(i<0)continue;const s=We-i;if(s<0){e=!0;continue}s<t&&Math.random()<(he[r]<n.density?.45:.12)&&$(r,.4+.5*Math.random(),.02,.35+Math.random()*.35,O());const l=n.smooth?Vt(s/.35):1;w[r*4+1]=be(r,l),l>=1?q[r]=-1:e=!0}b=!0,e||(me=!1)},ze=t=>{if(ne=0,_e&&(_e=!1,kt()),!de||document.hidden)return;const n=E.current,e=V?_((t-V)/1e3,5e-4,.05):1/60;if(V=t,We+=e,X||(He+=e*n.speed),Ye(),St(),n.density!==Te){Te=n.density;for(let u=0;u<R;u++)q[u]<0&&(w[u*4+1]=be(u));b=!0}const r=n.interactive&&c.inside&&!X?1:0;c.presence+=(r-c.presence)*(1-Math.exp(-e/.25)),Math.abs(r-c.presence)<.002&&(c.presence=r);const i=c.sx,s=c.sy,l=1-Math.exp(-e/.07);c.sx+=(c.x-c.sx)*l,c.sy+=(c.y-c.sy)*l;const p=Math.hypot(c.sx-i,c.sy-s)/v.ratio/e;if(c.stir+=(_(p/1400,0,1)-c.stir)*(1-Math.exp(-e/.12)),c.stir<.001&&(c.stir=0),Xt(e),Dt(e),It(e),Lt(e),Ut(e),o.viewport(0,0,x.width,x.height),o.disable(o.BLEND),o.useProgram(ce.program),o.bindVertexArray(Xe),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,we),b&&(o.texSubImage2D(o.TEXTURE_2D,0,0,0,a.cols,a.rows,o.RGBA,o.UNSIGNED_BYTE,w),b=!1),o.uniform1i(d.uState,1),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,ve),o.uniform1i(d.uAtlas,0),o.uniform2i(d.uCell,a.cellW,a.cellH),o.uniform2i(d.uGrid,a.cols,a.rows),o.uniform1i(d.uAtlasColumns,a.atlasColumns),o.uniform2f(d.uResolution,x.width,x.height),o.uniform2f(d.uOrigin,a.originX,a.originY),o.uniform3fv(d.uBase,ye(n.baseColor)),o.uniform1f(d.uBaseOpacity,n.baseOpacity),o.uniform3fv(d.uColors,le),o.uniform1f(d.uEdge,n.edgeFade*Math.min(x.width,x.height)),o.uniform1f(d.uCenter,n.centerFade),o.uniform2f(d.uPointer,c.sx,c.sy),o.uniform1f(d.uRadius,Math.max(1,n.cursorRadius*v.ratio)),o.uniform1f(d.uPresence,c.presence),o.uniform1f(d.uReveal,Math.min(1,n.baseOpacity*3.5)),o.uniform1f(d.uTime,He),o.uniform1f(d.uFlow,n.flow),o.uniform1f(d.uFlowScale,Math.max(x.width,x.height)*.32),n.backgroundColor){const[u,m,h]=ye(n.backgroundColor);o.uniform4f(d.uBackground,u,m,h,1)}else o.uniform4f(d.uBackground,0,0,0,0);o.drawArrays(o.TRIANGLES,0,3),!X&&n.speed>0||z>0||k.length>0||me||c.presence!==0&&c.presence!==1||c.stir>0?ne=st(ze):V=0};function I(){!ne&&de&&!document.hidden&&(ne=st(ze))}let _e=!1;const kt=()=>{const t=E.current;v.width=Math.max(1,L.clientWidth),v.height=Math.max(1,L.clientHeight),v.ratio=Math.min(t.dpr||window.devicePixelRatio||1,ct.maxDpr)*Math.max(.75,ct.bgRes),x.width=Math.max(1,Math.round(v.width*v.ratio)),x.height=Math.max(1,Math.round(v.height*v.ratio)),Ye(),a.cols&&qe()},Ve=()=>{_e=!0,I()},$e=t=>{const n=L.getBoundingClientRect(),e=t.clientX-n.left,r=t.clientY-n.top;c.inside=e>=0&&r>=0&&e<=n.width&&r<=n.height,c.x=e*v.ratio,c.y=r*v.ratio,(c.fresh||c.presence<.02)&&(c.sx=c.x,c.sy=c.y,c.fresh=!1)},je=t=>{$e(t),I()},Ke=t=>{$e(t);const n=E.current;!c.inside||n.clickEffect==="none"||X||!R||(Pt(c.x,c.y),I())},ge=t=>{t.pointerType!=="mouse"&&(c.inside=!1)},Qe=()=>{c.inside=!1,I()},Je=()=>{V=0,I()},Ze=()=>{ue="",I()},et=new ResizeObserver(Ve);et.observe(L);const tt=new IntersectionObserver(t=>{de=t.some(n=>n.isIntersecting),de&&(V=0,I())});return tt.observe(L),window.addEventListener("pointermove",je,{passive:!0}),window.addEventListener("pointerdown",Ke,{passive:!0}),window.addEventListener("pointerup",ge,{passive:!0}),window.addEventListener("pointercancel",ge,{passive:!0}),document.documentElement.addEventListener("pointerleave",Qe),document.addEventListener("visibilitychange",Je),(rt=(Me=document.fonts)==null?void 0:Me.addEventListener)==null||rt.call(Me,"loadingdone",Ze),Ve(),J.current=I,()=>{var t,n,e;Ne=!1,Bt(ne),J.current=null,et.disconnect(),tt.disconnect(),window.removeEventListener("pointermove",je),window.removeEventListener("pointerdown",Ke),window.removeEventListener("pointerup",ge),window.removeEventListener("pointercancel",ge),document.documentElement.removeEventListener("pointerleave",Qe),document.removeEventListener("visibilitychange",Je),(n=(t=document.fonts)==null?void 0:t.removeEventListener)==null||n.call(t,"loadingdone",Ze),o.deleteTexture(ve),o.deleteTexture(we),o.deleteVertexArray(Xe),o.deleteProgram(ce.program),x.isConnected||(e=o.getExtension("WEBGL_lose_context"))==null||e.loseContext()}},[]),K.useEffect(()=>{var L;(L=J.current)==null||L.call(J)}),at.jsx("div",{ref:De,className:`letter-glitch${Le?` ${Le}`:""}`,style:Et,...Tt,children:at.jsx("canvas",{ref:Ie,className:"letter-glitch-canvas","aria-hidden":"true"})})};export{Zt as default};
