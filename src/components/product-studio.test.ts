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
        part instanceof THREE.Mesh && part.material.name === "Lamp finish",
    ) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>[];
    expect(parts).toHaveLength(2);
    expect(parts[0].material).toBe(parts[1].material);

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
    const tray = group.getObjectByName("Walnut catchall");
    const diffuser = group.getObjectByName("Frosted diffuser");
    expect(tray).toBeDefined();
    expect(diffuser).toBeDefined();

    productStudio.accessories.forEach(({ id }, index) => {
      scene.setAccessory(index);
      expect(tray?.visible).toBe(id === "tray");
      expect(diffuser?.visible).toBe(id === "diffuser");
    });
  });
});
