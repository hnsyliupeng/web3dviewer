# Globe valve

Flanged raised-face globe valve with a globular body whose inlet belly and outlet shoulder show the S-pattern flow path. It has a body neck, a round bolted bonnet with studs and nuts, a cast yoke, a gland flange on two eyebolts, and a threaded rising stem that carries the handwheel up with it (bevel gear with a stem cover from NPS 10). Includes cast flow arrows on both sides, a drain plug and a nameplate. Face-to-face follows ASME B16.10 for the class, and `open` lifts the stem and handwheel by the disc lift.

- **Standards:** API 623, BS 1873, ASME B16.34, ASME B16.10, ASME B16.5
- **Model size:** 0.36 × 0.32 × 0.60 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 300
- **P&ID tag:** HV, HCV
- **Page:** https://decktwin.com/components/globe-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "globe-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `operator` | `"auto" \| "handwheel" \| "gear"` | `"auto"` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.178, 0.000, 0.000 | -1, 0, 0 | 4" | 300 |
| `B` | Outlet | 0.178, 0.000, 0.000 | 1, 0, 0 | 4" | 300 |

## P&ID

Bow-tie across the line with a solid black dot at the centre where the triangles meet, and a handwheel stem with a T. Often found as the bypass around a control valve or as a throttling valve.

tag HV · tag HCV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Solid dot = globe; open circle = ball; plain bow-tie = gate. A bow-tie with a dome actuator is a control valve, which is a globe body too: the actuator decides.

Globe valve datasheet (API 623 / BS 1873 / ASME B16.34) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Operator | `operator` |
| Tag number | `tag` |

## Questions

### What is a globe valve?

A globe valve is a linear-motion valve. A disc on the end of the stem moves straight onto or off a seat set across the flow. The flow turns through an S-shaped path inside the round body, which gives the valve its name. This model is a flanged globe valve with outside screw and yoke and a rising stem.

### Globe valve or gate valve?

A globe valve is good at throttling and closes tightly, but its flow path causes a higher pressure drop. A [gate valve](https://decktwin.com/components/gate-valve) has a straight-through bore and low pressure drop, but it should be fully open or fully closed. Globe valves suit bypasses, drains, vents and flow regulation by hand. Automated throttling uses a [control valve](https://decktwin.com/components/control-valve).

### Which standard applies?

API 623 covers steel globe valves for the petroleum and natural gas industries, and BS 1873 is the older British standard. Pressure-temperature ratings come from ASME B16.34 and face-to-face from ASME B16.10. Set `nps`, `rating` and `operator` to match the datasheet; larger sizes switch to a bevel gear.

## Typical suppliers

Velan. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
