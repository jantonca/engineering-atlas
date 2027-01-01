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
float seed(float x){return fract(sin(x)*4761.376);}
void main(){
  float id=float(gl_InstanceID);
  float t=play.x;
  uv=corner;
  vec2 pos;
  if(play.w>0.){
    float a=seed(id+17.54), b=seed(id*4.19+31.5);
    float u=fract(id*.618034+t*(.017+a*.023));
    float q=6.283185*u;
    float layer=mod(id,5.);
    float r=(b-.5)*(.08+.22*pow(abs(sin(q*3.+layer+t*.3)),2.));
    float angle=q+.27*sin(3.*q+layer*.5+t*.38);
    vec2 stream=vec2(.5+(.425+r*.7)*cos(angle),.48+(.32+r)*sin(angle)
      +.098*sin(2.*angle+t*.31+layer*.63));
    vec2 paper=vec2(u,.15+.56*a+.08*sin(14.*u+t+a));
    pos=mix(paper,stream,play.y)+uv*vec2(.0023,.0044)*(.18+b*b)*play.w;
    dye=mix(vec3(.25,.83,.98),vec3(1.,.79,.34),step(.53,a))*(.54+.46*sin(t*2.+id));
  }else{
    float done=play.z>0.?smoothstep(-.045,0.,play.y-id/500.):play.y;
    float theta=mix(loose.z,home.z,done);
    vec2 p=mix(loose.xy,home.xy,done);
    p.y+=sin(t*2.-p.x*.009)*6.+sin(t*3.+id)*1.6;
    // In the hat scene the very last fish is in the designer's hands.
    bool hat=flip<0.;
    float wave=hat?-flip-1.:flip;
    float turn=cos(smoothstep(.14*fract(id*.73),.82+.14*fract(id*.73),wave)*3.14159);
    if(hat && gl_InstanceID==499)turn=0.;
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
uniform vec4 play;
out vec4 color;
void main(){
  if(play.w>0.){
    float a=max(0.,1.-length(uv));
    color=vec4(dye*a,a*.87);
  }else{
    float v=abs(uv.y);
    float edge=max(min((uv.x+.95)*1.25,(.56-uv.x)*.94),min((uv.x-.26)*1.22,(1.-uv.x)*5.));
    if(v>edge)discard;
    vec3 c=uv.y<0.?mix(dye,vec3(1.,.96,.8),.32):dye;
    if(uv.y>.04&&uv.x<.2)c*=.73;
    if(uv.x>-.1&&uv.x<uv.y*.4&&uv.y>0.)c=mix(dye,vec3(.7,1.,1.),.62);
    if(edge-v<.09)c=vec3(.03,.14,.27);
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
