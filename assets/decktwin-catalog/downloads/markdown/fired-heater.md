# Fired heater (vertical cylindrical)

API 560 vertical-cylindrical process heater with a radiant casing on legs, buckstays, stiffener rings, and sight and access doors. Upward-firing floor burners have windboxes, air registers, a fuel gas ring and a grade-level burner management panel. It also has a snuffing-steam ring, explosion doors and draft-gauge tappings. Above the radiant section are the breeching, a convection section with bolted header-box covers and rotary sootblowers, external crossovers into the radiant section, a transition hood, a damper and an open lined stack. Platforms with caged ladders serve the sight doors, roof and damper.

- **Standards:** API 560 / ISO 13705, API 535, ASME B16.5, ISO 14122
- **Model size:** 8.21 × 8.35 × 30.48 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 2 to 6, Class 300 to 600
- **P&ID tag:** H
- **Page:** https://decktwin.com/components/fired-heater

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "fired-heater",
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
| `diameter` | `number (m)` | `4.5` | 2.5 to 10 |
| `radiantHeight` | `number (m)` | `9` | 5 to 20 |
| `stackHeight` | `number (m)` | `14` | 5 to 40 |
| `burners` | `number` | `6` | 1 to 16 |
| `passes` | `1 \| 2 \| 4` | `2` |  |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `tag` | `string` | `"H-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Process inlet (convection) | -2.025, 15.374, 0.000 | 0, 1, 0 | 6" | 600 |
| `outlet` | Process outlet (radiant) | -2.474, 3.300, 0.000 | -1, 0, 0 | 6" | 600 |
| `fuel` | Fuel gas | 0.000, 1.050, -2.850 | 0, 0, -1 | 2" | 300 |

## P&ID

A box (radiant section) with a zig-zag process coil inside, burners drawn as small flames or triangles at the floor, a tapering convection section and a stack on top; the fuel gas line goes to the burners.

tag H · ISO 10628-2 / PIP PIC001 (furnace)

Zig-zag coil inside a firebox with burners = fired heater. An electric heater has a resistance element and a terminal box; a TEG reboiler is a horizontal capsule with a fire tube.

API 560 / ISO 13705 fired heater datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Radiant section diameter | `diameter` |
| Radiant height | `radiantHeight` |
| Stack height | `stackHeight` |
| Number of burners | `burners` |
| Number of passes | `passes` |
| Coil connection size | `nps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Typical suppliers

Thermax · Struthers Wells. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
