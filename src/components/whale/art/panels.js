// Collapse one edge at a time. Interior edges cost their length; on a
// hem, charge for the area cut off so that the fluke keeps both tips.
function simplify(points, faces, target) {
  const area = ([a, b, c]) =>
    (points[b][0] - points[a][0]) * (points[c][1] - points[a][1]) -
    (points[b][1] - points[a][1]) * (points[c][0] - points[a][0])
  while (faces.length > target) {
    const edges = new Map()
    for (const f of faces)
      f.forEach((a, j) => {
        const b = f[(j + 1) % 3],
          key = [a, b].sort().join()
        if (edges.has(key)) edges.get(key).outer = false
        else edges.set(key, { a, b, outer: true })
      })
    const hem = new Map()
    for (const { a, b, outer } of edges.values())
      if (outer) {
        hem.set(a, [...(hem.get(a) || []), b])
        hem.set(b, [...(hem.get(b) || []), a])
      }
    let best = Infinity,
      next
    for (const { a, b, outer } of edges.values())
      for (const [u, v] of [
        [a, b],
        [b, a],
      ]) {
        if (hem.has(u) && !outer) continue
        const cost =
          Math.hypot(...points[u].map((z, i) => z - points[v][i])) +
          (outer ? Math.sqrt(Math.abs(area([u, ...hem.get(u)]))) * 4 : 0)
        if (cost >= best) continue
        const moved = faces.map((f) => (f.includes(u) ? f.map((i) => (i === u ? v : i)) : f))
        if (moved.some((f, i) => area(f) * area(faces[i]) < 0)) continue
        const valid = moved.filter((f) => new Set(f).size === 3)
        if (valid.length < target) continue
        next = valid
        best = cost
      }
    if (!next) throw Error('No safe edge left')
    faces = next
  }
  return faces
}
export function pattern(panels) {
  const data = {}
  for (const [part, target] of Object.entries({ body: 23, tail: 10, fin: 7 })) {
    const nodes = [],
      fine = panels
        .filter((p) => p.part === part)
        .map((p) =>
          p.vertices.map((v) => {
            if (!nodes.includes(v)) nodes.push(v)
            return nodes.indexOf(v)
          }),
        )
    const points = nodes.map((v) => v.hem ?? v.xy)
    const hem = nodes
      .map((v, i) => (v.uv[1] === 1 ? i : -1))
      .filter((i) => i >= 0)
      .sort((a, b) => points[a][0] - points[b][0])
    data[part] = { points, hem, fine, simple: simplify(points, fine, target) }
  }
  return data
}
