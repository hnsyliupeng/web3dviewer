# Marine loading arm

Counterbalanced marine loading arm on a jetty riser (stand post). It has a base slewing swivel with ring gear, luffing swivel, inboard arm with its counterweight, rigid-link pantograph (lever, tie rod, apex crank) carrying the outboard counterweight, outboard arm, triple swivel, insulating flange, emergency release coupler with twin ball valves and a hydraulic QC/DC coupler. Hydraulic cylinders, a power unit, a platform with caged ladder and an earth bond are included. `luff`, `slew` and `outboard` move the arms, and the coupler hangs plumb. Stand post height and arm length follow published data per size.

- **Standards:** OCIMF Design and Construction Specification for Marine Loading Arms, EN 1474, ASME B16.5, ISO 14122
- **Model size:** 6.60 × 16.28 × 18.25 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 12, Class 150
- **P&ID tag:** MLA, XV, ZS
- **Page:** https://decktwin.com/components/marine-loading-arm

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "marine-loading-arm",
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
| `nps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `reach` | `number (m)` | `11` | 6 to 14 |
| `luff` | `number (°)` | `55` | 20 to 85 |
| `slew` | `number (°)` | `0` | -60 to 60 |
| `outboard` | `number (°)` | `30` | -15 to 90 |
| `ers` | `boolean` | `true` |  |
| `hydraulic` | `boolean` | `true` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `riser` | Riser inlet | 0.000, 1.200, -0.640 | 0, 0, -1 | 12" | 150 |

## P&ID

An articulated line from the jetty riser through swivel joints (small circles) at the base, apex and outboard end, ending in the emergency release coupling (two close bars with valves) and the ship manifold flange; a counterweight box on the inboard arm.

tag MLA · ISA XV · ISA ZS · ISO 10628-2 / PIP PIC001 / OCIMF loading arm convention

Swivels plus the ERS mark distinguish it from a hose. Truck loading arms are smaller and drawn with the truck outline. ISA codes here: XV = ERS.

Marine loading arm datasheet (OCIMF / EN 1474) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Outreach | `reach` |
| Emergency release system | `ers` |
| Hydraulic operation | `hydraulic` |
| Tag number | `tag` |

## Typical suppliers

Emco Wheaton. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
