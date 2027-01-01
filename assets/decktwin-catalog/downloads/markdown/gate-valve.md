# Gate valve

Flanged raised-face gate valve with a flexible wedge, oval bolted bonnet, packing gland with gland studs, outside screw and yoke with a greased yoke sleeve, and a rising stem. Available with a handwheel, or a bevel gear with a stem protector. The `open` value lifts the wedge and stem through the full stroke. Face-to-face follows ASME B16.10 for the selected class.

- **Standards:** API 600, ASME B16.34, ASME B16.10, ASME B16.5
- **Model size:** 0.40 × 0.34 × 1.13 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** HV, XV (manual)
- **Page:** https://decktwin.com/components/gate-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "gate-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `operator` | `"handwheel" \| "gear"` | `"handwheel"` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.202, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |
| `B` | End B | 0.202, 0.000, 0.000 | 1, 0, 0 | 6" | 300 |

## P&ID

Two triangles meeting at their points (bow-tie) across the line, unfilled. A short stem with a T on top marks the handwheel; a gear operator is sometimes drawn as a small box on the stem.

tag HV · tag XV (manual) · ISO 10628-2 / ISO 14617-8 / PIP PIC001

A filled dot at the centre means globe; a circle means ball; a bar through the centre means butterfly. A fully black bow-tie is the same valve normally closed (NC). LO / CSO / LC / CSC written beside it are locked or car-sealed positions, not a different valve.

Valve datasheet (API 600 / ASME B16.34) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Operator | `operator` |
| Tag number | `tag` |

## Typical suppliers

Velan. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
