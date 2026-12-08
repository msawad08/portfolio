import * as THREE from "three";

type Point = [number, number, number];
type Hotspot = { label: string; position: Point; description: string };

export const productStudio = {
  finishes: [
    {
      label: "Forest enamel",
      color: "#284738",
      roughness: 0.26,
      metalness: 0.26,
      coat: 0.78,
    },
    {
      label: "Brushed brass",
      color: "#bd9060",
      roughness: 0.34,
      metalness: 0.85,
      coat: 0.15,
    },
    {
      label: "Chalk ceramic",
      color: "#e5d7bd",
      roughness: 0.49,
      metalness: 0,
      coat: 0.26,
    },
  ],
  accessories: [
    { id: "none", label: "None" },
    { id: "tray", label: "Walnut catchall" },
    { id: "diffuser", label: "Frosted diffuser" },
  ],
  cameras: [
    { label: "Studio", position: [4, 3.05, 5.6], target: [0, 0.65, 0] },
    { label: "Side profile", position: [5.4, 1.8, 0.75], target: [0, 0.7, 0] },
    {
      label: "Shade detail",
      position: [2.2, 2.1, 2.7],
      target: [0.43, 1.48, 0],
    },
  ] satisfies { label: string; position: Point; target: Point }[],
  hotspots: {
    editing: {
      label: "Shade",
      position: [0.85, 1.9, 0.48],
      description: "The shade and base share the selected finish.",
    },
    collaboration: {
      label: "Accessory",
      position: [-1.05, 0.15, 0.68],
      description:
        "Accessory visibility and its interface control come from the same configuration.",
    },
    ownership: {
      label: "Hinge",
      position: [-0.2, 0.94, 0.43],
      description: "This inspection point is attached to the articulated stem.",
    },
  } as Readonly<Record<string, Hotspot>>,
};

export function createProductStudio(map: THREE.Group) {
  const finish = new THREE.MeshPhysicalMaterial({ clearcoatRoughness: 0.24 });
  finish.name = "Lamp finish";
  const hardware = new THREE.MeshStandardMaterial({
    color: "#ab8d65",
    metalness: 0.84,
    roughness: 0.3,
  });
  const ceramic = new THREE.MeshStandardMaterial({
    color: "#c5b49d",
    roughness: 0.82,
  });

  function place(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    position: Point,
  ) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    map.add(mesh);
    return mesh;
  }

  const lathe = (profile: [number, number][]) =>
    new THREE.LatheGeometry(
      profile.map(([x, y]) => new THREE.Vector2(x, y)),
      64,
    );

  place(
    new THREE.CylinderGeometry(2.12, 2.18, 0.19, 64),
    ceramic,
    [0, -0.4, 0],
  );
  place(
    lathe([
      [0, 0],
      [0.48, 0],
      [0.53, 0.04],
      [0.52, 0.12],
      [0.46, 0.16],
      [0, 0.16],
    ]),
    finish,
    [-0.34, -0.3, 0],
  );
  place(
    new THREE.CylinderGeometry(0.15, 0.17, 0.07, 40),
    hardware,
    [-0.34, -0.11, 0],
  );

  for (const [start, end] of [
    [new THREE.Vector3(-0.34, -0.1, 0), new THREE.Vector3(-0.28, 0.96, 0)],
    [new THREE.Vector3(-0.28, 0.96, 0), new THREE.Vector3(0.48, 1.84, 0)],
  ]) {
    const direction = end.clone().sub(start);
    const midpoint = start.clone().add(end).multiplyScalar(0.5);
    const stem = place(
      new THREE.CylinderGeometry(0.049, 0.055, direction.length(), 24),
      hardware,
      [midpoint.x, midpoint.y, midpoint.z],
    );
    stem.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize(),
    );
  }
  const hinge = place(
    new THREE.CylinderGeometry(0.126, 0.126, 0.17, 32),
    hardware,
    [-0.28, 0.96, 0],
  );
  hinge.rotation.x = Math.PI / 2;
  place(
    lathe([
      [0.57, 0],
      [0.56, 0.04],
      [0.44, 0.15],
      [0.29, 0.26],
      [0.13, 0.31],
      [0, 0.31],
      [0, 0.28],
      [0.13, 0.28],
      [0.54, 0],
      [0.57, 0],
    ]),
    finish,
    [0.48, 1.54, 0],
  );
  place(
    new THREE.SphereGeometry(0.135, 32, 16),
    new THREE.MeshStandardMaterial({
      color: "#fff1d3",
      emissive: "#ffc97c",
      emissiveIntensity: 0.65,
    }),
    [0.48, 1.53, 0],
  );

  const accessories = {
    tray: place(
      lathe([
        [0, 0],
        [0.35, 0],
        [0.4, 0.08],
        [0.37, 0.1],
        [0.31, 0.04],
        [0, 0.04],
      ]),
      new THREE.MeshStandardMaterial({ color: "#775038", roughness: 0.58 }),
      [-1.07, -0.3, 0.58],
    ),
    diffuser: place(
      new THREE.CylinderGeometry(0.52, 0.52, 0.035, 64),
      new THREE.MeshPhysicalMaterial({
        color: "#f0e8d7",
        roughness: 0.52,
        emissive: "#d8a861",
        emissiveIntensity: 0.2,
      }),
      [0.48, 1.53, 0],
    ),
  };
  accessories.tray.name = "Walnut catchall";
  accessories.diffuser.name = "Frosted diffuser";

  return {
    setFinish(index: number) {
      const option = productStudio.finishes[index];
      finish.color.set(option.color);
      finish.roughness = option.roughness;
      finish.metalness = option.metalness;
      finish.clearcoat = option.coat;
    },
    setAccessory(index: number) {
      const { id } = productStudio.accessories[index];
      accessories.tray.visible = id === "tray";
      accessories.diffuser.visible = id === "diffuser";
    },
  };
}
