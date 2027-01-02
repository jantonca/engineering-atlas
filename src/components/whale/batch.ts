import { shelves } from './shelves.ts'
// Positions, texture coordinates, light, coverage. Sprites and strips of
// bent cloth share the same indexed batch in painter's order.
import { poleAt, type Pole, type Point } from './geometry.ts'
export type Art = Record<
  string,
  { x: number; y: number; w: number; h: number; u: number; v: number; W: number; H: number }
>
export type School = (
  x: number,
  y: number,
  w: number,
  h: number,
  t: number,
  p: number,
  sequential: boolean,
  night: number,
  flip: number,
) => void
export type Brush = Awaited<ReturnType<typeof batch>>
const frame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve))
export async function batch(gl: WebGL2RenderingContext) {
  let art: Art, width: number, height: number
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const program = gl.createProgram()
  function shader(type: number, src: string) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, '#version 300 es\n' + src)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  shader(
    gl.VERTEX_SHADER,
    `
    layout(location=0) in vec2 xy;
    layout(location=1) in vec2 st;
    layout(location=2) in vec2 light;
    uniform vec4 scale;
    out vec2 uv;
    out vec2 shade;
    void main() {
      gl_Position=vec4(xy*scale.xy+vec2(-1.,1.),0.,1.);
      uv=st.x>=4096. ? vec2((4096.-st.x)/2048.,st.y/${shelves.height}.) : st*scale.zw;
      shade=light;
    }`,
  )
  shader(
    gl.FRAGMENT_SHADER,
    `
    precision highp float;
    uniform sampler2D pigment, props;
    in vec2 uv;
    in vec2 shade;
    out vec4 color;
    void main(){
      vec4 c=uv.x<0. ? texture(props,abs(uv),-.4) : texture(pigment,uv,-.4);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
      vec3 light=mix(vec3(.16,.27,.44)*c.a,c.rgb,shade.x);
      color=vec4(light+.042*grain*c.a,c.a)*shade.y;
    }`,
  )
  gl.linkProgram(program)
  // Reading either compile status before linking would serialize the work.
  while (parallel && gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR) === false) {
    if (gl.isContextLost()) throw Error('Context lost during shader compilation')
    await frame()
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) ?? 'Could not link')
  gl.useProgram(program)
  const scale = gl.getUniformLocation(program, 'scale')
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)

  // Firefox checks a cropped ImageBitmap against the original image size.
  // Give WebGL an exact-size canvas and copy at most 2 MiB per frame.
  async function strips(image: ImageBitmap, unit: number, top: number, current = () => true) {
    const { width, height } = image
    const rows = Math.floor(524288 / width)
    const strip = document.createElement('canvas')
    strip.width = width
    strip.height = rows
    const ctx = strip.getContext('2d')
    if (!ctx) throw Error('Could not prepare the parade texture')
    try {
      for (let y = 0; y < height; y += rows) {
        await frame()
        if (!current() || gl.isContextLost()) return
        if (height - y < rows) strip.height = height - y
        // Replace transparent pixels too, including after a canvas resize.
        ctx.globalCompositeOperation = 'copy'
        ctx.drawImage(image, 0, y, width, strip.height, 0, 0, width, strip.height)
        gl.activeTexture(unit)
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, top + y, gl.RGBA, gl.UNSIGNED_BYTE, strip)
        gl.activeTexture(gl.TEXTURE0)
      }
      gl.activeTexture(unit)
      gl.generateMipmap(gl.TEXTURE_2D)
    } finally {
      gl.activeTexture(gl.TEXTURE0)
      strip.width = 0
    }
  }

  // Texture coordinates at 4096 or higher select the second sampler.
  // The street stays resident. The second texture has four shelves,
  // filled independently as the reader approaches each lesson.
  const extra: Art = {}
  let sheet: WebGLTexture | null = null
  const props = gl.getUniformLocation(program, 'props')
  async function extend(image: ImageBitmap, boxes: Art, top: number) {
    if (image.width !== 2048 || top + image.height > shelves.height)
      throw Error('Props exceed the sheet')
    gl.activeTexture(gl.TEXTURE1)
    if (!sheet) {
      sheet = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, sheet)
      gl.texStorage2D(gl.TEXTURE_2D, 4, gl.RGBA8, 2048, shelves.height)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 3)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.uniform1i(props, 1)
    }
    gl.activeTexture(gl.TEXTURE0)
    await strips(image, gl.TEXTURE1, top)
    for (const [name, p] of Object.entries(boxes))
      extra[name] = { ...p, u: p.u + 4096, v: p.v + top }
    if (art) Object.assign(art, extra)
  }

  let texture: WebGLTexture | null = null
  async function upload(image: ImageBitmap, boxes: Art, current = () => true) {
    art = { ...boxes, ...extra }
    width = image.width
    height = image.height
    if (Math.max(width, height) > gl.getParameter(gl.MAX_TEXTURE_SIZE))
      throw Error('The parade texture is too large for this device')
    gl.deleteTexture(texture)
    texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texStorage2D(gl.TEXTURE_2D, 4, gl.RGBA8, width, height)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 3)
    await strips(image, gl.TEXTURE0, 0, current)
    if (!current()) return
    await frame()
    if (current() && gl.getError() !== gl.NO_ERROR)
      throw Error('Could not upload the parade texture')
  }
  const verts = new Float32Array(26000 * 6),
    indices = new Uint16Array(26000 * 6)
  const geometry = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, geometry)
  gl.bufferData(gl.ARRAY_BUFFER, verts.byteLength, gl.DYNAMIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices.byteLength, gl.DYNAMIC_DRAW)
  for (let i = 0; i < 3; i++) {
    gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i, 2, gl.FLOAT, false, 24, 8 * i)
  }
  let v = 0,
    n = 0,
    light = 1,
    alpha = 1
  // Keep faces and round objects in proportion on short screens.
  let origin = 0,
    stretch = 1
  function portrait(x?: number) {
    origin = x ?? 0
    stretch =
      x === undefined
        ? 1
        : Math.max(0.71, Math.min(1.29, (aspect * gl.drawingBufferHeight) / gl.drawingBufferWidth))
  }
  let aspect = 1,
    margin = 0
  let dx = 0,
    dy = 0,
    sx = 1,
    sy = 1,
    lesson = false
  function group(x: number, y: number, k: number, paint: () => void, h = k) {
    const a = dx,
      b = dy,
      c = sx,
      d = sy
    dx += sx * x
    dy += sy * y
    sx *= k
    sy *= h
    paint()
    dx = a
    dy = b
    sx = c
    sy = d
  }
  function vertex(x: number, y: number, u: number, w: number, l = light) {
    verts[v++] = lesson ? dx + sx * x : margin + origin + (x - origin) * stretch
    verts[v++] = lesson ? dy + sy * y : y
    verts[v++] = u
    verts[v++] = w
    verts[v++] = l
    verts[v++] = alpha
  }
  function quad(a: number, b: number, c: number, d: number) {
    indices[n++] = a
    indices[n++] = b
    indices[n++] = d
    indices[n++] = a
    indices[n++] = d
    indices[n++] = c
  }
  function sprite(name: string, x: number, y: number, s = 1, angle = 0, sy = s, cx = 0, cy = 0) {
    const local = !lesson && stretch === 1 && /^(face|shoe|shirt|shorts|hand|wave|drop)/.test(name)
    if (local) portrait(x)
    const p = art[name],
      co = Math.cos(angle),
      si = Math.sin(angle)
    const a = v / 6,
      dx = (p.x - cx) * s,
      dy = (p.y - cy) * sy
    const X = x + dx * co - dy * si,
      Y = y + dy * co + dx * si
    const u = p.u,
      w = p.v,
      du = p.W,
      dv = p.H
    const ax = p.w * s * co,
      ay = p.w * s * si,
      bx = -p.h * sy * si,
      by = p.h * sy * co
    vertex(X, Y, u, w)
    vertex(X + ax, Y + ay, u + du, w)
    vertex(X + bx, Y + by, u, w + dv)
    vertex(X + ax + bx, Y + ay + by, u + du, w + dv)
    quad(a, a + 1, a + 2, a + 3)
    if (local) portrait()
  }
  function mesh(
    name: string,
    cols: number,
    rows: number,
    f: (x: number, y: number, i: number) => Point,
    sheen = 0,
  ) {
    const p = art[name]
    for (let i = 0; i <= cols; i++) {
      const x = p.x + (p.w * i) / cols,
        u = p.u + (p.W * i) / cols
      const shine = light + sheen * 0.062 * Math.sin((6 * i) / cols - sheen)
      for (let j = 0; j <= rows; j++) {
        const y = p.y + (p.h * j) / rows
        const [X, Y] = f(x, y, i)
        const a = v / 6
        vertex(X, Y, u, p.v + (p.H * j) / rows, shine)
        if (i && j) quad(a - rows - 2, a - 1, a - rows - 1, a)
      }
    }
  }
  function line(name: string, a: Point, b: Point, w: number) {
    const x = b[0] - a[0],
      y = b[1] - a[1]
    sprite(name, a[0], a[1], Math.hypot(x, y) / 100, Math.atan2(y, x), w)
  }
  function spar(p: Pole, s: number) {
    const dx = p.bottom[0] - p.top[0],
      dy = p.bottom[1] - p.top[1]
    const count = Math.abs(p.bend) > 25 ? 13 : 6
    const q = art.pole
    for (let j = 0; j <= count; j++) {
      const t = j / count,
        [x, y] = poleAt(p, t)
      const tx = dx + (4 - 8 * t) * p.bend
      const k = (8 * s) / Math.max(1, Math.sqrt(tx * tx + dy * dy))
      const a = v / 6
      vertex(x - dy * k, y + tx * k, q.u, q.v + q.H * t)
      vertex(x + dy * k, y - tx * k, q.u + q.W, q.v + q.H * t)
      if (j) quad(a - 2, a - 1, a, a + 1)
    }
  }

  // Reuse the index of every shared corner, including those being lifted.
  function panels(
    name: string,
    points: number[][],
    positions: Point[],
    faces: number[][],
    glow: number[],
  ) {
    const p = art[name],
      first = v / 6
    for (let i = 0; i < positions.length; i++) {
      const [x, y] = points[i]
      vertex(...positions[i], p.u + ((x - p.x) * p.W) / p.w, p.v + ((y - p.y) * p.H) / p.h, glow[i])
    }
    for (const face of faces) for (const index of face) indices[n++] = first + index
  }
  function crop(
    name: string,
    left: number,
    top: number,
    w: number,
    h: number,
    x: number,
    y: number,
    W: number,
    H: number,
  ) {
    const p = art[name],
      a = v / 6
    for (const j of [0, 1])
      for (const i of [0, 1])
        vertex(x + W * i, y + H * j, p.u + (left + w * i) * p.W, p.v + (top + h * j) * p.H)
    quad(a, a + 1, a + 2, a + 3)
  }
  function begin(w: number, h: number, scene = false) {
    lesson = scene
    // Reveal the side streets on a tablet instead of stretching the hill.
    const span =
      !lesson && w < h
        ? Math.min(1340, Math.max(w, (h * 0.84 * gl.drawingBufferWidth) / gl.drawingBufferHeight))
        : w
    margin = (span - w) * 0.5
    aspect = span / h
    v = n = 0
    light = alpha = 1
    gl.uniform4f(scale, 2 / span, -2 / h, 1 / width, 1 / height)
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.clearColor(1, 0.94, 0.8, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
  }
  function flush() {
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, verts, 0, v)
    gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, indices, 0, n)
    gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0)
    n = v = 0
  }
  let school: School | undefined
  let preparing: Promise<void> | undefined
  function prepareSchool() {
    return (preparing ??= import('./instances.ts').then(async (m) => {
      school = await m.school(gl)
      gl.bindBuffer(gl.ARRAY_BUFFER, geometry)
    }))
  }
  // Suspend the cloth batch only at the shoal's depth in the scene.
  function fish(t: number, p: number, sequential = false, night = 0, flip = 0) {
    if (!school) throw Error('Shoal not prepared')
    flush()
    const w = 2 / gl.drawingBufferWidth,
      h = -2 / gl.drawingBufferHeight
    school(dx * w - 1, 1 + dy * h, sx * w, sy * h, t, p, sequential, night, flip)
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, geometry)
  }
  return {
    group,
    fish,
    prepareSchool,
    panels,
    crop,
    extend,
    size: () => [gl.drawingBufferWidth, gl.drawingBufferHeight],
    portrait,
    sprite,
    spar,
    line,
    mesh,
    begin,
    flush,
    upload,
    shade: (level = 1) => {
      light = level
    },
    opacity: (coverage = 1) => {
      alpha = coverage
    },
  }
}
