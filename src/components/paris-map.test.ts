import { afterEach, describe, expect, it, vi } from "vitest";
import { loadParisCoreBuildings } from "./paris-map";

afterEach(() => vi.unstubAllGlobals());

describe("Paris building snapshot", () => {
  const footprint = {
    id: 1,
    geometry: [
      { lat: 48.85, lon: 2.29 },
      { lat: 48.85, lon: 2.3 },
      { lat: 48.86, lon: 2.3 },
      { lat: 48.85, lon: 2.29 },
    ],
  };

  it("loads the bundled dataset and filters malformed geometries", async () => {
    const request = vi
      .fn()
      .mockResolvedValue(
        Response.json([
          footprint,
          { id: 2, geometry: [{ lat: "bad", lon: 2 }] },
        ]),
      );
    vi.stubGlobal("fetch", request);

    await expect(loadParisCoreBuildings()).resolves.toEqual([footprint]);
    expect(request).toHaveBeenCalledWith(
      `${import.meta.env.BASE_URL}paris-core-buildings.json`,
    );
  });

  it("rejects a successful response with no usable footprints", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json([])));
    await expect(loadParisCoreBuildings()).rejects.toThrow(
      "no valid buildings",
    );
  });

  it("reports a missing snapshot", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 404 })),
    );
    await expect(loadParisCoreBuildings()).rejects.toThrow("HTTP 404");
  });
});
