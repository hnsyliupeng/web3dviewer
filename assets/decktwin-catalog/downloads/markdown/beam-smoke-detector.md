# Reflective beam smoke detector

Reflective optical beam smoke detector for large open volumes such as warehouses, turbine halls and module roofs. Transceiver head (lens, alignment LEDs, pan/tilt yoke with adjuster knobs) at one end, cube-corner prism reflector at the other (one prism up to 50 m, a 2 × 2 array beyond), facing each other along X across separation. The head is cabled to a low-level controller with signal display and status LEDs. On walls or stanchions; beam draws the IR path.

- **Standards:** EN 54-12, UL 268, BS 5839-1
- **Model size:** 6.01 × 0.20 × 3.13 m (length × width × height) at the starting settings
- **P&ID tag:** BSD, SD
- **Page:** https://decktwin.com/components/beam-smoke-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "beam-smoke-detector",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "separation": 6,
    "height": 3,
    "beam": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `mount` | `"wall" \| "pole"` | `"wall"` |  |
| `separation` | `number (m)` | `30` | 5 to 100 |
| `height` | `number (m)` | `4` | 2.2 to 25 |
| `beam` | `boolean` | `false` |  |
| `tag` | `string` | `"SDB-9201"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

A transceiver symbol at one end and a reflector (square with a cross) at the other, joined by a beam line (often double-headed or a pair of lines) across a large open space.

tag BSD · tag SD · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); EN 54-12

Reflector at one end (no receiver electronics) = reflective beam smoke detector. A transmitter / receiver pair with a single beam on a process area is an open-path gas detector.

Beam smoke detector datasheet (EN 54-12) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Beam length | `separation` |
| Mounting height | `height` |
| Tag number | `tag` |

## Typical suppliers

Fire Fighting Enterprises (Fireray) · Bosch. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
