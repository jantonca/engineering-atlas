// Project one shell at build time so every comparison works without a graphics device.
import type { APIRoute } from 'astro';

export function getStaticPaths() {
  return ['mesh', 'lit', 'coarse', 'points'].map(surface => ({ params: { surface } }));
}

type Point = { x: number; y: number; z: number };
type Face = { path: string; centre: Point; shade: number; opening: boolean };
const tau = 2 * Math.PI;

function vertex(u: number, v: number, aperture = 1): Point {
  const angle = (u - 1) * tau * 2.15 + 0.53;
  const radius = 113 * Math.exp((u - 1) * 3.2);
  const rib = 1 + .048 * Math.cos(u * 48 * tau + .8 * Math.sin(v));
  const tube = radius * .62 * aperture * rib;
  const offset = radius + tube * Math.cos(v);
  const y = offset * Math.sin(angle);
  const z = tube * .84 * Math.sin(v);
  // Tilt the specimen so the opening and the coil are both visible.
  return { x: offset * Math.cos(angle), y: .87 * y - .49 * z, z: .49 * y + .87 * z };
}

function project(segments: number, sides: number) {
  const faces: Face[] = [];
  const coords = (p: Point) => p.x.toFixed(1) + ',' + p.y.toFixed(1);

  function triangle(a: Point, b: Point, c: Point, opening = false) {
    const ab = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
    const ac = { x: c.x - a.x, y: c.y - a.y, z: c.z - a.z };
    const nx = ab.y * ac.z - ab.z * ac.y;
    const ny = ab.z * ac.x - ab.x * ac.z;
    const nz = ab.x * ac.y - ab.y * ac.x;
    if (nz <= 0) return;
    const light = (-.42 * nx - .68 * ny + .6 * nz) / Math.hypot(nx, ny, nz);
    faces.push({
      path: 'M' + coords(a) + 'L' + coords(b) + ' ' + coords(c) + 'Z',
      centre: { x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3, z: (a.z + b.z + c.z) / 3 },
      shade: Math.max(0, (light + .32) / 1.32),
      opening,
    });
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < sides; j++) {
      const a = vertex(i / segments, tau * j / sides);
      const b = vertex((i + 1) / segments, tau * j / sides);
      const c = vertex((i + 1) / segments, tau * (j + 1) / sides);
      const d = vertex(i / segments, tau * (j + 1) / sides);
      triangle(a, b, c);
      triangle(a, c, d);
    }
  }
  // Two triangles form each rim segment. A third closes the dark opening.
  for (let j = 0; j < sides; j++) {
    const v = tau * j / sides;
    const w = tau * (j + 1) / sides;
    const a = vertex(1, v), b = vertex(1, w);
    const c = vertex(1, w, .86), d = vertex(1, v, .86);
    triangle(a, c, b);
    triangle(a, d, c);
    triangle(d, vertex(1, 0, 0), c, true);
  }
  return faces.sort((a, b) => a.centre.z - b.centre.z);
}

export const GET: APIRoute = ({ params }) => {
  const { surface } = params;
  const faces = surface === 'coarse' ? project(32, 8) : project(144, 14);
  const wire = surface === 'mesh';
  const paths = faces.map(({ path, shade, opening, centre }) => {
    if (surface === 'points') {
      return '<circle cx="' + centre.x.toFixed(1) + '" cy="' + centre.y.toFixed(1) + '" r=".85" fill="hsl(44 78% ' + Math.round(40 + shade * 44) + '%)"/>';
    }
    const colour = 'hsl(' + Math.round(7 + shade * 31) + ' 78% ' + Math.round(25 + shade * 55) + '%)';
    const fill = wire ? '#214751' : opening ? '#572f33' : colour;
    return '<path d="' + path + '" fill="' + fill + '" stroke="' + (wire ? '#83c3ba' : fill) + '"/>';
  });
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-108 -113 278 219" stroke-linejoin="round" stroke-width="' + (wire ? '.38' : '.31') + '">' + paths.join('') + '</svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
