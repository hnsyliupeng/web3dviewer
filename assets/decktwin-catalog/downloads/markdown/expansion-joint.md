# Bellows expansion joint

Metallic bellows expansion joint with weld-neck flanged ends and pipe nipples. Stainless bellows with formed convolutions (count, pitch and height scale with the size) and reinforcing collars on the cuffs. `kind` selects the hardware: single (unrestrained), tied (tie rods, gusseted lugs, spherical washers and nuts), hinged (a hinge pair with pins), gimbal (a gimbal ring with two pin pairs at 90°) or in-line pressure-balanced (two line bellows and a larger balancing bellows on an intermediate spool, tied end to end). Optional internal flow liner and external cover.

- **Standards:** EJMA 10th ed. (typical), ASME B31.3 Appendix X, ASME B16.5
- **Model size:** 0.65 × 0.34 × 0.45 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 8, Class 150
- **P&ID tag:** EJ, XJ
- **Page:** https://decktwin.com/components/expansion-joint

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "expansion-joint",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kind` | `"single" \| "tied" \| "hinged" \| "gimbal" \| "pressure-balanced"` | `"tied"` |  |
| `nps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `convolutions` | `number` | `8` | 2 to 20 |
| `liner` | `boolean` | `true` |  |
| `cover` | `boolean` | `false` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.324, 0.000, 0.000 | -1, 0, 0 | 8" | 150 |
| `B` | End B | 0.324, 0.000, 0.000 | 1, 0, 0 | 8" | 150 |

## P&ID

A short section of the line drawn with a zig-zag (convoluted) outline between two flange bars; tie rods, hinges or gimbals are noted as EJ type, often tagged EJ or XJ.

tag EJ · tag XJ · ISO 10628-2 / PIP PIC001 (compensator / bellows)

Zig-zag outline in the line = bellows; a flexible hose is drawn as a wavy line. Found on exhaust ducts, cooling water, compressor and turbine connections.

Expansion joint datasheet (EJMA) fields and the props they set:

| Field | Prop |
| --- | --- |
| Joint type | `kind` |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Convolutions | `convolutions` |
| Internal liner | `liner` |
| External cover | `cover` |

## Typical suppliers

U.S. Bellows. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
