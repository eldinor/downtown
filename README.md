# Downtown Shader Lab

Assets: [Downtown City MegaKit by Quaternius](https://quaternius.com/packs/downtowncitymegakit.html) (CC0).

An interactive Babylon.js 9.39.0 test scene for the Downtown City MegaKit. It
validates view-dependent window interiors, authored material wear, and
post-rain PBR reflections before the same systems are used to assemble a
configuration-driven 3×3 city center.

Fake HDRI interiors give flat window surfaces the illusion of rooms with depth.
The shader traces the camera's view ray into a virtual box and samples an HDR
room cubemap, creating parallax as you move past each window without adding
interior geometry. Room dimensions, orientation, and brightness are adjustable.

This creates the illusion of occupied buildings, adds depth to city streets, and makes night scenes much more believable — all without the performance cost of actual interior geometry, lighting, and furniture.

Wetness and wear layer weathering onto the existing PBR materials. Vertex colors
control where each effect appears: inverted red (`1 - R`) masks wear, while
inverted green (`1 - G`) masks wetness. Wear adds color variation, roughness,
and damage normals; wetness darkens surfaces and lowers roughness for stronger
reflections. Procedural patterns add variation and puddles, with shared controls
to adjust the effects across the scene.

## Run locally

```bash
npm install
npm run dev
```

## Building builder

Open [builder.html](builder.html) through the running app to assemble a building
from the pack's reusable facade modules. Choose ground-floor walls, windows,
shopfronts, and entrances, then customize the upper-floor pattern, facade
material, and floor count. Presets provide starting layouts, and the 3D preview
updates as you edit. Drag to orbit the building and use the mouse wheel to zoom.

## Asset preparation

`scripts/prepare-assets.mjs` runs automatically before development and production
builds, or manually with `npm run prepare:assets`. It reads the pack's existing
glTF exports from `source-assets/megakit/Exports/glTF (Godot)` and textures from
`source-assets/megakit/Textures`. Extract the pack into `source-assets/megakit`
before regenerating assets; the script does not unpack the ZIP.

The script rebuilds `public/assets/megakit` with 36 selected buildings, roads,
sidewalks, doors, and modular pieces, copying their binary buffers and referenced
images. It also copies three HDR interior maps, a damage normal map, a drip/noise
texture, and the reflection environment from `vendor-assets/babylon`.

Some meshes store authored vertex-color masks in `COLOR_1`, while `COLOR_0`
contains only white placeholder values. The script detects these cases and
redirects `COLOR_0` to the painted accessor so the weathering shader can use it.
This changes only the exported glTF metadata; binary geometry and color data
remain intact, and the source files stay untouched.

Finally, `manifest.json` records runtime paths, material names, referenced images,
and color remaps. If the extracted source folders are unavailable, the script
uses the committed prepared assets when their manifest exists.

## Commands

```bash
npm run prepare:assets
npm test
  npm run build
```

## Rendering systems

- `FakeInteriorMaterial` replaces only `MI_FakeInterior_1` through `_4` with
  three shared HDR-backed ray-box materials. `MI_Glass` remains transparent PBR.
- `SurfaceWeatheringPlugin` consumes vertex colors as data without allowing
  Babylon's default vertex-color albedo multiplication.
- Red carries wear (`1 - R`) and green carries wetness (`1 - G`). White color
  buffers are preserved for future painting and receive configurable uniform
  or procedural fallback effects.
- The prepared glTF files redirect the five meaningful `COLOR_1` primitives in
  `Building_Small_1`, `Door_2`, and `Door_3` to `COLOR_0`; their BIN data is not
  rewritten.
- Wet materials combine PBR roughness changes with the locally bundled Babylon
  `environmentSpecular.env`; SSR is available from the UI and defaults to off.

## City foundation

`src/city/cityCenterConfig.ts` defines deterministic block data for a 3×3 city
center. Runtime assets are loaded through `AssetRegistry`, while materials,
textures, interior cubes, and global weather controls remain shared so later
city assembly can use instances and LODs without changing shader interfaces.
