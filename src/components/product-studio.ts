import * as THREE from "three";

type Point = [number, number, number];
type Hotspot = { label: string; position: Point; description: string };

export const productStudio = {
  finishes: [
    {
      label: "Forest green",
      color: "#335947",
      roughness: 0.31,
      metalness: 0.42,
      coat: 0.42,
    },
    {
      label: "Graphite",
      color: "#3a4048",
      roughness: 0.38,
      metalness: 0.54,
      coat: 0.2,
    },
    {
      label: "Warm ivory",
      color: "#e3d6bb",
      roughness: 0.42,
      metalness: 0.16,
      coat: 0.3,
    },
  ],
  accessories: [
    { id: "none", label: "No accessory", preview: "×" },
    { id: "mic", label: "Boom microphone", preview: "↳" },
    { id: "cable", label: "Braided cable", preview: "∿" },
  ],
  cameras: [
    {
      label: "Three-quarter view",
      preview: "◩",
      position: [2.8, 2.12, 5.35],
      target: [0, 0.83, 0],
    },
    {
      label: "Front view",
      preview: "▣",
      position: [0, 1.6, 5.4],
      target: [0, 0.84, 0],
    },
    {
      label: "Ear cup detail",
      preview: "⊕",
      position: [3.3, 1.58, 2.1],
      target: [0.65, 0.68, 0],
    },
  ] satisfies {
    label: string;
    preview: string;
    position: Point;
    target: Point;
  }[],
  hotspots: {
    editing: {
      label: "Ear cup finish",
      position: [1.06, 0.68, 0.29],
      description:
        "Both outer cups and the headband share the selected finish.",
    },
    collaboration: {
      label: "Accessory port",
      position: [-1.03, 0.37, 0.32],
      description:
        "The boom microphone and cable use the same mount. Their visibility updates when you change the accessory.",
    },
    ownership: {
      label: "Headband",
      position: [0, 1.91, 0.13],
      description:
        "The metal band and soft inner padding use separate materials.",
    },
  } as Readonly<Record<string, Hotspot>>,
};

export function createProductStudio(map: THREE.Group) {
  const finish = new THREE.MeshPhysicalMaterial({ clearcoatRoughness: 0.24 });
  finish.name = "Headphone finish";
  const metal = new THREE.MeshStandardMaterial({
    color: "#9b9388",
    metalness: 0.88,
    roughness: 0.31,
  });
  const padding = new THREE.MeshStandardMaterial({
    color: "#272523",
    roughness: 0.9,
  });
  const fabric = new THREE.MeshStandardMaterial({
    color: "#393735",
    roughness: 1,
  });
  const base = new THREE.MeshStandardMaterial({
    color: "#b7a388",
    roughness: 0.85,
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

  function tube(points: Point[], radius: number, material: THREE.Material) {
    const curve = new THREE.CatmullRomCurve3(
      points.map((point) => new THREE.Vector3(...point)),
    );
    return place(
      new THREE.TubeGeometry(curve, 36, radius, 10, false),
      material,
      [0, 0, 0],
    );
  }

  place(new THREE.CylinderGeometry(1.68, 1.75, 0.18, 64), base, [0, 0.03, 0]);
  const band = place(
    new THREE.TorusGeometry(0.89, 0.063, 20, 72, Math.PI),
    finish,
    [0, 0.94, 0],
  );
  band.scale.z = 2.2;
  const lining = place(
    new THREE.TorusGeometry(0.82, 0.055, 16, 56, Math.PI),
    padding,
    [0, 0.94, 0],
  );
  lining.scale.z = 1.9;

  for (const side of [-1, 1]) {
    const slider = place(
      new THREE.CylinderGeometry(0.068, 0.079, 0.34, 24),
      metal,
      [side * 0.89, 0.91, 0],
    );
    slider.rotation.z = -side * 0.09;
    const shell = place(
      new THREE.CylinderGeometry(0.37, 0.405, 0.24, 56),
      finish,
      [side * 0.93, 0.63, 0],
    );
    shell.rotation.z = (-side * Math.PI) / 2;
    shell.scale.x = 1.18;
    const trim = place(new THREE.TorusGeometry(0.374, 0.017, 12, 64), metal, [
      side * 1.047,
      0.63,
      0,
    ]);
    trim.rotation.y = Math.PI / 2;
    trim.scale.y = 1.15;
    const cushion = place(
      new THREE.TorusGeometry(0.294, 0.109, 20, 56),
      padding,
      [side * 0.755, 0.63, 0],
    );
    cushion.rotation.y = Math.PI / 2;
    cushion.scale.y = 1.17;
    const speaker = place(
      new THREE.CylinderGeometry(0.23, 0.23, 0.035, 40),
      fabric,
      [side * 0.76, 0.63, 0],
    );
    speaker.rotation.z = Math.PI / 2;
    speaker.scale.x = 1.13;
  }

  const mic = tube(
    [
      [-1.02, 0.34, 0.18],
      [-1.06, 0.27, 0.49],
      [-0.9, 0.27, 0.74],
      [-0.57, 0.32, 0.9],
    ],
    0.026,
    metal,
  );
  mic.name = "Boom microphone";
  const micTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.053, 20, 12),
    fabric,
  );
  micTip.position.set(-0.57, 0.32, 0.9);
  micTip.scale.set(1.5, 0.8, 0.8);
  mic.add(micTip);
  const cable = tube(
    [
      [-1.02, 0.34, 0.18],
      [-1.12, 0.15, 0.37],
      [-0.97, 0.16, 0.76],
      [-0.54, 0.15, 1.06],
      [-0.1, 0.15, 1.05],
      [0.18, 0.15, 0.88],
    ],
    0.023,
    padding,
  );
  cable.name = "Braided cable";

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
      mic.visible = id === "mic";
      cable.visible = id === "cable";
    },
  };
}
