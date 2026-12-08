import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { caseStudies } from "../content/case-studies";
import { createProductStudio, productStudio } from "./product-studio";

describe("product studio", () => {
  it("binds all inspection hotspots to case-study features", () => {
    const editor = caseStudies.find(({ id }) => id === "webgl-editor");
    expect(Object.keys(productStudio.hotspots).sort()).toEqual(
      editor?.features.map(({ id }) => id).sort(),
    );
  });

  it("updates the shared finish material using each preset", () => {
    const group = new THREE.Group();
    const scene = createProductStudio(group);
    const parts = group.children.filter(
      (part) =>
        part instanceof THREE.Mesh && part.material.name === "Headphone finish",
    ) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>[];
    expect(parts).toHaveLength(3);
    expect(parts.every(({ material }) => material === parts[0].material)).toBe(
      true,
    );

    productStudio.finishes.forEach((preset, index) => {
      scene.setFinish(index);
      expect(parts[0].material.color.getHexString()).toBe(
        preset.color.slice(1),
      );
      expect(parts[0].material.metalness).toBe(preset.metalness);
      expect(parts[0].material.roughness).toBe(preset.roughness);
      expect(parts[0].material.clearcoat).toBe(preset.coat);
    });
  });

  it("shows only the accessory selected in the configuration", () => {
    const group = new THREE.Group();
    const scene = createProductStudio(group);
    const mic = group.getObjectByName("Boom microphone");
    const cable = group.getObjectByName("Braided cable");
    expect(mic).toBeDefined();
    expect(cable).toBeDefined();

    productStudio.accessories.forEach(({ id }, index) => {
      scene.setAccessory(index);
      expect(mic?.visible).toBe(id === "mic");
      expect(cable?.visible).toBe(id === "cable");
    });
  });
});
