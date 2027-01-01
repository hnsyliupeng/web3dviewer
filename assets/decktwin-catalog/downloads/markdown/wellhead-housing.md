# Wellhead (casing head and spools)

Surface wellhead without a tree, on a conductor and landing plate. It has a casing head plus casing and tubing head spools (one to three sections by height), studded annulus outlets with gate valves, B16.5 crossovers and gauges on one side and VR-plugged blind outlets on the other, hanger lockdown screws, secondary-seal test ports and the SCSSV control-line exit. The top is either a blind flange with a bleed valve and gauge, or an open ring-joint face ready for a tree or BOP. The `annulus-*` ports are numbered from the tubing head down.

- **Standards:** API 6A, API 6B / 6BX, ASME B16.5
- **Model size:** 1.30 × 1.16 × 2.04 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2, Class 1500
- **P&ID tag:** WH, W, PI, PT
- **Page:** https://decktwin.com/components/wellhead-housing

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "wellhead-housing",
  "position": [
    0,
    0,
    0
  ]
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `pressureRating` | `5000 \| 10000` | `5000` |  |
| `wellheadHeight` | `number (m)` | `1.1` | 0.5 to 2 |
| `top` | `"blind" \| "open"` | `"blind"` |  |
| `tag` | `string` | `"WH-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `annulus-a` | A annulus | 0.773, 0.838, 0.000 | 1, 0, 0 | 2" | 1500 |
| `annulus-b` | B annulus | 0.547, 0.284, -0.547 | 0.71, 0, -0.71 | 2" | 1500 |

## P&ID

A stack of rectangles (casing head at the bottom, casing and tubing head spools above) on the conductor, each with side annulus outlets carrying gate valves and gauges; a blind flange or tree adapter on top.

tag WH · tag W · ISA PI · ISA PT · ISO 10628-2 / PIP PIC001 valves; API 6A / API RP 14C wellhead conventions

Only annulus side outlets and no wing / choke means a wellhead without a tree (suspended well, or below a BOP). With a valve stack and choke on top it is a christmas-tree. ISA codes here: PI = annulus; PT = annulus.

Wellhead datasheet (API 6A) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated working pressure | `pressureRating` |
| Top connection | `top` |
| Tag number | `tag` |

## Typical suppliers

Sentry Wellhead Systems · Baker Hughes (Vetco Gray) · SLB (Cameron). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
