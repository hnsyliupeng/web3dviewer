# Elbow

Butt-welding elbow in 90° and 180° return forms with long (1.5D) or short (1.0D) radius, and in 45° long radius. Centre-to-end dimensions follow ASME B16.9, with machined B16.25 weld bevels or welded-on weld-neck flanges. The work point (tangent intersection) is the origin, and `turn` sets whether end B goes up, down or sideways.

- **Standards:** ASME B16.9, ASME B16.25, ASME B16.5, MSS SP-75
- **Model size:** 0.31 × 0.17 × 0.31 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6
- **Page:** https://decktwin.com/components/elbow

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "elbow",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `angle` | `90 \| 45 \| 180` | `90` |  |
| `radius` | `"LR" \| "SR"` | `"LR"` |  |
| `ends` | `"butt-weld" \| "flanged"` | `"butt-weld"` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `turn` | `"up" \| "down" \| "side"` | `"up"` |  |
| `service` | `"none" \| "oil" \| "gas" \| "multiphase" \| "water" \| "seawater" \| "firewater" \| "steam" \| "air" \| "nitrogen" \| "chemical" \| "flare" \| "drain" \| "fuel-gas" \| "diesel" \| "potable" \| "cooling"` | `"none"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.229, 0.000, 0.000 | -1, 0, 0 | 6" |  |
| `B` | End B | 0.000, 0.229, 0.000 | 0, 1, 0 | 6" |  |

## P&ID

On P&IDs a change of direction is a corner in the line; elbows are only drawn on isometrics and GA drawings, as a bend or a corner with a short tick at each weld.

ISO 6412 / isometric convention (fittings are not shown individually on P&IDs)

Take the angle and radius (LR / SR) from the isometric or the piping class, not the P&ID. Treat a P&ID corner as an elbow only when building a 3D route.

Piping class / isometric bill of materials (ASME B16.9) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Wall schedule | `schedule` |
| Angle | `angle` |
| Radius (LR / SR) | `radius` |
| End connection | `ends` |
| Flange rating | `rating` |
| Service code | `service` |

## Questions

### What is a 3D elbow?

A 3D (or 3R) elbow bends on a radius of three times the nominal pipe size, so an NPS 6 3D elbow has an 18 in radius. Here D means the NPS in inches, not the actual outside diameter. ASME B16.9 lists 3D elbows from NPS 3/4 to 48 (Table 6.1-6 in the 2018 edition). For NPS 1 and up, a long radius (LR) elbow bends at 1.5 x NPS and a short radius (SR) elbow at 1 x NPS.

### What are the 3D elbow dimensions?

For a 90° 3D elbow the centre-to-end A equals the bend radius, 3 x NPS: NPS 2 is 152 mm (6 in), NPS 4 is 305 mm (12 in), NPS 6 is 457 mm (18 in) and NPS 12 is 914 mm (36 in). A 45° 3D elbow has a centre-to-end B of A x tan 22.5°, so NPS 6 is 189 mm (7.44 in). For comparison, an NPS 6 LR 90° elbow is 229 mm (9 in). Use the full B16.9 table for fabrication.

### Can this model draw a 3D elbow?

No. `radius` offers `LR` and `SR` only, with centre-to-end from the B16.9 tables, and 45° elbows and flanged 180° returns are always LR. `angle` picks 90°, 45° or 180°, `ends` picks butt-weld bevels or flanges, and `turn` sets which way end B points.

### Elbow or pipe bend?

Elbows are factory fittings with set radii. Larger radii, such as 3D and 5D, are also made as pipe bends, either cold bent or hot induction bent; ASME B16.49 covers induction bends for pipelines. Long-radius bends are used where pigs must pass or where a lower pressure drop is wanted.

## Typical suppliers

Weldbend. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
