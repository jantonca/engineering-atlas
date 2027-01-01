import shape from './plates/fish.json' with { type: 'json' }
import { fish, lights } from './acts.ts'
import type { School } from './batch.ts'

// One quad per fish. The paper pattern has two sets of coordinates,
// exported from sketch B. The night sky needs no position buffer.
const vertex = `#version 300 es
layout(location=3) in vec2 corner;
layout(location=0) in vec4 home;
layout(location=1) in vec4 loose;
layout(location=2) in vec3 paint;
uniform vec4 box, play;
uniform float flip;
out vec2 uv;
out vec3 dye;
flat out float depth;
vec2 route(float s){
 // First rise across the back, then turn around the fluke, run under
 // the belly and swing towards the viewer.
 float a=min(1.,s/.44);
 vec2 p=vec2(-.14+1.045*a,.61-.449*sin(a*2.57)-.062*a);
 if(s>.44){
   float q=min(1.,(s-.44)/.38);
   p=vec2(.905+.122*sin(q*6.28318)-.597*smoothstep(.025,.93,q),
          .305+.659*smoothstep(0.,.86,q)+.081*sin(q*6.28318));
   if(s>.82){
     float u=(s-.82)/.18;
     p=vec2(.308-.257*u-.329*u*u,.964-.124*sin(u*3.5)+.159*u);
   }
 }
 return p;
}
float seed(float x){return fract(sin(x)*4761.376);}
void main(){
  float id=float(gl_InstanceID);
  float t=play.x;
  uv=corner;
  vec2 pos;
  depth=0.;
  if(play.w>0.){
    float a=seed(id*.821+17.54), b=seed(id*4.19+31.5);
    float lane=mod(id,7.);
    float s=fract(id*.618034+t*(.077+.004*lane+.014*a));
    // Quantise arc length into separated schools, then close the gaps.
    float offset=.055*sin(5.*lane+t*.41+s*19.);
    float broken=(floor(s*8.)+.48+.47*(fract(8.*s)-.5))*.125;
    s=mix(broken,s,play.y);
    vec2 path=route(s);
    vec2 along=normalize(route(s+.001)-path);
    vec2 across=vec2(-along.y,along.x);
    float fold=sin(lane*3.4+s*16.+t*.71);
    float width=.064+.038*sin(s*27.+t*.69)+.092*s*s;
    float wave=width*(.47*fold+.57*(b-.5)) + offset*(1.-play.y);
    vec2 c=path+across*wave;
    c.y+=.018*sin(s*57.+t*.84+lane)+flip*flip*(.71+.64*a);
    c.x+=flip*.071*sin(b*14.+flip*7.);
    float bright=step(.964,a);
    float foremost=step(.993,a);
    depth=bright+foremost;
    float scale=mix(.00165+.00145*b,.0058+.0031*b,bright)+foremost*(.004+.024*s*s);
    scale*=play.w*(.79+.39*s);
    vec2 d=vec2(-corner.x,corner.y)*scale;
    // Keep the larger fish on the outside of the bend.
    c+=across*foremost*width*(b>.5?.87:-.87);
    if(foremost>0.)d*=1.21;
    pos=c+along*d.x+across*d.y*mix(1.37,.73,bright);
    float warm=step(.46,fract(lane*.68+b*.13));
    vec3 gold=mix(vec3(1.,.39,.07),vec3(1.,.97,.65),b);
    vec3 aqua=mix(vec3(.06,.62,.97),vec3(.38,1.,.87),b);
    dye=mix(aqua,gold,warm)*(.84+.21*sin(t*3.+id));
  }else{
    float done=play.z>0.?smoothstep(-.045,0.,play.y-id/500.):play.y;
    float theta=mix(loose.z,home.z,done);
    vec2 p=mix(loose.xy,home.xy,done);
    p.y+=sin(t*2.-p.x*.009)*6.+sin(t*3.+id)*1.6;
    // One fish stays at its string while the shoal wheels around.
    bool hat=flip<0.;
    float wave=hat?-flip-1.:flip;
    float turn=cos(smoothstep(.14*fract(id*.73),.82+.14*fract(id*.73),wave)*3.14159);
    if(hat){
      float spin=3.14159*smoothstep(0.,1.,wave);
      float x=p.x-401.;
      p.x=401.+x*cos(spin)+sin(spin)*(p.y-300.)*.74;
      p.y+=sin(spin)*(x*.21+43.*sin(id*.25));
      theta*=cos(spin);
      if(gl_InstanceID==499)turn=0.;
    }
    vec2 d=uv*vec2(17.2*turn,8.75)*home.w;
    pos=p+mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*d;
    dye=paint;
  }
  gl_Position=vec4(box.xy+pos*box.zw,0.,1.);
}`
const fragment = `#version 300 es
precision highp float;
in vec2 uv;
in vec3 dye;
flat in float depth;
uniform vec4 play;
out vec4 color;
void main(){
  if(play.w>0.&&depth<.5){
    float a=max(0.,1.-length(uv));
    color=vec4(dye*a*1.37,a*.85);
  }else{
    float v=abs(uv.y);
    float edge=max(min((uv.x+.95)*1.25,(.56-uv.x)*.94),min((uv.x-.26)*1.22,(1.-uv.x)*5.));
    if(v>edge)discard;
    vec3 c=uv.y<0.?mix(dye,vec3(1.,.96,.8),.32):dye;
    if(uv.y>.04&&uv.x<.2)c*=.73;
    if(uv.x>-.1&&uv.x<uv.y*.4&&uv.y>0.)c=mix(dye,vec3(.7,1.,1.),.62);
    if(edge-v<.09)c=play.w>0. ? dye*1.65 : vec3(.03,.14,.27);
    float eye=length((uv-vec2(-.48,-.12))*vec2(1.,.53));
    if(eye<.12)c=vec3(1.,.98,.83);
    if(eye<.07)c=vec3(.04,.11,.2);
    color=vec4(c,1.);
  }
}`
export async function school(gl: WebGL2RenderingContext): Promise<School> {
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const program = gl.createProgram()
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  while (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    if (gl.isContextLost()) throw Error('Lost device')
    await new Promise(requestAnimationFrame)
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) ?? 'Fish shader failed')
  const vao = gl.createVertexArray(),
    nightVao = gl.createVertexArray()
  const quad = gl.createBuffer()
  for (const array of [nightVao, vao]) {
    gl.bindVertexArray(array)
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(3)
    gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 0, 0)
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.flat()), gl.STATIC_DRAW)
  for (let i = 0; i < 3; i++) {
    gl.vertexAttribPointer(i, i === 2 ? 3 : 4, gl.FLOAT, false, 44, i * 16)
    gl.enableVertexAttribArray(i)
    gl.vertexAttribDivisor(i, 1)
  }
  gl.bindVertexArray(null)
  const box = gl.getUniformLocation(program, 'box'),
    play = gl.getUniformLocation(program, 'play'),
    turn = gl.getUniformLocation(program, 'flip')
  return (x, y, w, h, time, progress, sequential, night, flip) => {
    gl.useProgram(program)
    gl.bindVertexArray(night ? nightVao : vao)
    gl.uniform4f(box, x, y, w, h)
    gl.uniform4f(play, time, progress, Number(sequential), night)
    gl.uniform1f(turn, flip)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, night ? lights : fish)
    gl.bindVertexArray(null)
  }
}
