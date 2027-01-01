# Y-strainer

Flanged cast-steel Y-strainer with integral raised-face flanges, a 45° screen leg pointing downstream, a bolted screen cap with a quarter-turn blowdown valve, drain plug, cast flow arrows and nameplate. Face-to-face and screen-leg length follow typical vendor tables for class 150 / 300 (about 3 x NPS face-to-face at class 150). The blow-off is 1 in at NPS 2, rising to 2 in from NPS 6.

- **Standards:** ASME B16.34, ASME B16.5
- **Model size:** 0.81 × 0.42 × 0.71 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** SP, STR, PDI
- **Page:** https://decktwin.com/components/y-strainer

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "y-strainer",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `mesh` | `number` | `40` | 10 to 200 |
| `blowdown` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.254, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |
| `B` | Outlet | 0.254, 0.000, 0.000 | 1, 0, 0 | 6" | 300 |

## P&ID

A Y-shaped leg slanting down from the line with a dashed line inside it for the screen, sometimes tagged SP / Y-STR with a blow-down valve on the end of the leg.

tag SP · tag STR · ISA PDI · ISO 10628-2 / PIP PIC001 (piping)

A basket or temporary cone strainer is drawn as a box or cone in the line with a dashed screen. A PDI / PDT across it monitors blockage. ISA codes here: PDI = across.

Special piping item datasheet (ASME B16.34) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Screen mesh | `mesh` |
| Blow-down valve | `blowdown` |

## Typical suppliers

Eaton. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
