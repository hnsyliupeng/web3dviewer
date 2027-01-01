# Electrochlorination (hypochlorite) package

Seawater electrochlorination skid with tubular electrolyser cells, a degassing tank, hydrogen-dilution blowers and dosing pumps. It has an inlet ball valve, a motorised auto-backwash strainer with DP gauges and flush valve, and an electromagnetic flowmeter (low-flow trip). A rack of tubular electrolyser cells runs in series with U-bends, DC terminals and busbars, fed from a louvred transformer-rectifier cabinet. A GRP degassing tank has level instruments, a manway and an H2 / air vent stack. Duty / standby hydrogen-dilution blowers have ducts, and duty / standby dosing pumps deliver to the hypochlorite outlet. An LCP and cable tray are included. `cells` sets the stack height.

- **Standards:** NORSOK M-001 (materials), ASME B16.5, IEC 60146 (rectifiers)
- **Model size:** 6.34 × 2.91 × 3.54 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 2 to 4, Class 150
- **P&ID tag:** X, A, CL, FT, FSL, AT
- **Page:** https://decktwin.com/components/hypochlorite-generator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hypochlorite-generator",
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
| `cells` | `number` | `4` | 2 to 8 |
| `tankDiameter` | `number (m)` | `1.2` | 0.8 to 2 |
| `tankHeight` | `number (m)` | `1.8` | 1.2 to 2.6 |
| `seawaterNps` | `number (NPS, in)` | `3` |  |
| `hypoNps` | `number (NPS, in)` | `2` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"X-6500"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `seawater-in` | Seawater in | -3.100, 0.768, -0.850 | -1, 0, 0 | 3" | 150 |
| `hypo-out` | Hypochlorite out | 3.100, 0.918, 0.950 | 1, 0, 0 | 2" | 150 |
| `vent` | H2 / air vent | 1.750, 3.518, -0.450 | 0, 1, 0 | 4" | 150 |

## P&ID

Dash-dot package boundary with a seawater strainer, electrolyser cells (boxes with parallel electrode plates) fed from a DC rectifier (square with diagonal, ~ / =), a degassing tank venting hydrogen, and hypochlorite dosing out to the seawater caissons.

tag X · tag A · tag CL · ISA FT · ISA FSL · ISA AT · ISO 10628-2 / PIP PIC001 (package boundary with contents) + IEC 60617 rectifier

Electrolyser cells plus a rectifier identify it; a chemical-injection-skid has a tank and metering pumps instead. ISA codes here: AT = H2.

Electrochlorination package datasheet (IEC 60146 rectifier) fields and the props they set:

| Field | Prop |
| --- | --- |
| Electrolyser cells | `cells` |
| Degassing tank diameter | `tankDiameter` |
| Degassing tank height | `tankHeight` |
| Seawater inlet size | `seawaterNps` |
| Hypochlorite outlet size | `hypoNps` |
| Tag number | `tag` |

## Typical suppliers

De Nora (SEACLOR) · Evoqua (OSEC / Chloropac) · Chlory Technology · OCEANCHLOR. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
