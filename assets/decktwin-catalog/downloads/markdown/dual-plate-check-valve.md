# Dual-plate check valve (wafer)

API 594 Type A dual-plate wafer check valve with a short body centred by the flange studs, two half plates on a central hinge pin with a stop pin, retainer plugs, lifting eye, nameplate and flow arrow. `open` swings the plates up to about 80°. Set `companionFlanges` to draw the pipe flanges, gaskets and through-studs around it; leave it off inside a plant, where the line supplies them.

- **Standards:** API 594 Type A, ASME B16.34, ASME B16.5
- **Model size:** 0.54 × 0.32 × 0.34 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** CHV, NRV
- **Page:** https://decktwin.com/components/dual-plate-check-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "dual-plate-check-valve",
  "at": 0.5,
  "props": {
    "open": 0.5,
    "companionFlanges": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `open` | `number` | `0` | 0 to 1 |
| `companionFlanges` | `boolean` | `false` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.049, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |
| `B` | Outlet | 0.049, 0.000, 0.000 | 1, 0, 0 | 6" | 300 |

## P&ID

Non-return symbol (a triangle pointing at a bar across the line) squeezed between two flange marks, because the wafer body sits between the pipe flanges. Many legends use the general check-valve bow-tie with one half filled.

tag CHV · tag NRV · ISO 14617-8 non-return symbol / PIP PIC001

Wafer-type (API 594) is usually only visible from the valve code or a "W" / "DP" note. Treat any check-valve symbol on a line ≥ NPS 3 in water or gas service with a wafer valve code as this component; otherwise use swing-check-valve.

Wafer check valve datasheet (API 594 Type A) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Typical suppliers

Crane (DuoChek) · Stockham. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
