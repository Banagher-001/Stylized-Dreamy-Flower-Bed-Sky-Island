import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, Euler, Float32BufferAttribute,
  Matrix4, Mesh, MeshBasicMaterial, Quaternion, SphereGeometry, Vector3,
} from 'three';
import { lightingConfig } from '../config/lighting';
import { layoutConfig } from '../config/layout';

type Point = [number, number, number];

/** Two tiny, hand-posed figures. Bake the flat facets into one vertex-coloured batch. */
export function createTravellers() {
  const positions: number[] = [], colors: number[] = [];
  const sun = new Vector3(...lightingConfig.sun.position).normalize();
  const up = new Vector3(0, 1, 0);
  const shade = new Color('#80729c');
  const cube = new BoxGeometry(), round = new SphereGeometry(1, 10, 7);
  const parent = new Matrix4();
  const normal = new Vector3(), a = new Vector3(), b = new Vector3(), c = new Vector3();
  const tint = new Color();

  function piece(shape: BufferGeometry, color: string, point: Point, size: Point, rotation = new Quaternion()) {
    const matrix = new Matrix4().compose(new Vector3(...point), rotation, new Vector3(...size)).premultiply(parent);
    const vertices = shape.getAttribute('position'), indices = shape.index!;
    const base = new Color(color);
    for (let i = 0; i < indices.count; i += 3) {
      a.fromBufferAttribute(vertices, indices.getX(i)).applyMatrix4(matrix);
      b.fromBufferAttribute(vertices, indices.getX(i + 1)).applyMatrix4(matrix);
      c.fromBufferAttribute(vertices, indices.getX(i + 2)).applyMatrix4(matrix);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      normal.crossVectors(b.sub(a), c.sub(a)).normalize();
      const light = normal.dot(sun);
      tint.copy(base);
      if (light < .12) tint.multiply(shade).lerp(base, normal.y > 0 ? .48 : .20);
      else if (light > .72) tint.multiplyScalar(1.22);
      for (let j = 0; j < 3; j++) colors.push(tint.r, tint.g, tint.b);
    }
  }
  function box(color: string, center: Point, size: Point, tilt = 0) {
    piece(cube, color, center, size, new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), tilt));
  }
  function oval(color: string, center: Point, radii: Point) {
    piece(round, color, center, radii);
  }
  function limb(color: string, from: Point, to: Point, start: number, end = start) {
    const vector = new Vector3(...to).sub(new Vector3(...from));
    const length = vector.length();
    const center = vector.clone().multiplyScalar(.5).add(new Vector3(...from));
    const shape = new CylinderGeometry(end, start, length, 8);
    piece(shape, color, center.toArray(), [1, 1, 1], new Quaternion().setFromUnitVectors(up, vector.normalize()));
    shape.dispose();
  }

  const skin = '#ffc793', ink = '#302037', cream = '#fff0cf', brass = '#ffc458';
  const leather = '#794137', coat = '#364870', scarf = '#ce4e45';
  function head(height: number, hood: boolean) {
    const saved = parent.clone();
    parent.multiply(new Matrix4().makeTranslation(0, height, 0))
      .multiply(new Matrix4().makeRotationFromEuler(new Euler(-.32, hood ? -.23 : .26, hood ? .10 : -.07)));
    const hair = hood ? '#e49a49' : '#ab3f25';
    oval(hood ? '#9caed6' : '#782333', [0, .016, -.045], [.215, .235, .196]);
    oval(skin, [0, -.021, .033], [.166, .169, .158]);
    for (const sign of [-1, 1]) {
      box(ink, [sign * .064, -.033, .177], [.032, .053, .018]);
      box(cream, [sign * .064, -.019, .188], [.013, .014, .007]);
      box('#f38e77', [sign * .102, -.069, .146], [.042, .016, .016]);
      oval(hair, [sign * .159, -.008, .089], [.044, .138, .052]);
      if (hood) {
        limb('#8598c2', [sign * .13, .14, -.04], [sign * .188, .31, -.11], .09, .012);
        limb('#f4e9d4', [sign * .171, .078, .077], [sign * .202, -.182, .041], .042, .035);
      } else {
        oval('#9b3222', [sign * .153, -.064, -.042], [.064, .155, .138]);
      }
    }
    box('#b3524b', [0, -.096, .171], [.037, .012, .012]);
    oval(hood ? '#b5c6df' : '#bf4825', [0, .113, -.011], [.222, .144, .21]);
    for (let i = -2; i <= 2; i++) {
      const x = i * .062;
      limb(hair, [x, .111, .13], [x - .031, .015 + .012 * (i % 2), .189 - x * x * 2.6], .053, .009);
    }
    if (!hood) {
      oval('#a5341d', [0, .107, -.214], [.12, .105, .105]);
      box(brass, [.157, .105, .133], [.052, .084, .027], -.38);
    }
    parent.copy(saved);
  }

  // Facing out from the eastern coping, with boots suspended above the grass.
  const pond = layoutConfig.fountain;
  const seat = pond.baseHeight + pond.rimHeight;
  parent.makeRotationY(1.19).setPosition(pond.position[0] + 2.36, seat, .028);
  limb('#553752', [0, .035, 0], [0, .32, -.044], .163, .123);
  limb(ink, [0, .008, 0], [0, .083, 0], .19, .17);
  for (const sign of [-1, 1]) {
    const x = sign * .085, ankle = sign > 0 ? .278 : .352;
    limb(coat, [x, .067, .03], [x, .055, .313], .087, .064);
    limb(ink, [x, .065, .307], [x, -.231, ankle], .064, .043);
    limb(leather, [x, -.127, ankle], [x, -.28, ankle], .067, .052);
    oval('#552f32', [x, -.28, ankle + .052], [.064, .067, .113]);
    limb('#8d3045', [sign * .12, .326, -.041], [sign * .21, .191, -.066], .075, .054);
    limb(skin, [sign * .21, .19, -.066], [sign * .23, .045, -.052], .048, .031);
    oval(skin, [sign * .23, .036, -.03], [.052, .038, .063]);
  }
  limb(brass, [0, .323, -.033], [0, .386, -.033], .132, .102);
  head(.528, false);

  // A hooded walker with a field journal, just clear of the pillar inscription.
  const pillar = layoutConfig.columns[1].position;
  parent.makeRotationY(-.36).setPosition(pillar[0] - .39, 0, pillar[2] + .73);
  for (const sign of [-1, 1]) {
    const x = sign * .084, z = sign < 0 ? .062 : -.044;
    limb(ink, [x, .065, z], [x, .57, 0], .054, .079);
    limb(leather, [x, .054, z], [x, .234, z], .056, .077);
    oval('#593238', [x, .061, z + .036], [.069, .061, .119]);
    limb(cream, [x, .215, z], [x, .25, z], .078, .072);
  }
  limb(coat, [0, .39, 0], [0, .86, 0], .201, .125);
  limb(cream, [0, .413, 0], [0, .45, 0], .204, .191);
  limb('#8598c2', [0, .656, -.032], [0, .879, 0], .228, .123);
  limb(scarf, [0, .811, 0], [0, .913, 0], .151, .132);
  box(leather, [0, .672, .172], [.237, .167, .057], -.15);
  box(cream, [0, .68, .18], [.203, .152, .059], -.15);
  for (const sign of [-1, 1]) {
    limb(coat, [sign * .153, .719, .037], [sign * .181, .578, .119], .068, .052);
    limb(cream, [sign * .181, .578, .119], [sign * .075, .65, .213], .051, .038);
    oval(skin, [sign * .075, .65, .218], [.041, .047, .041]);
  }
  head(1.054, true);
  cube.dispose();
  round.dispose();
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  const material = new MeshBasicMaterial({ vertexColors: true });
  const mesh = new Mesh(geometry, material);
  mesh.name = 'courtyard-travellers';
  mesh.castShadow = true;
  return { mesh, dispose() { geometry.dispose(); material.dispose(); } };
}
