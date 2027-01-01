# Aspirating smoke detector

Very early warning aspirating smoke detector for E-houses, LERs and switchrooms. Wall-mounted unit with status LEDs, smoke bar graph and airflow display, four pipe inlets (unused ones plugged), exhaust stub and field cable. Red 25 mm ABS sampling pipe rises to pipeHeight, sweeps into a horizontal run of length per branch with labelled sampling holes every spacing, push-fit sockets every 3 m, wall clips and a drilled end cap. Pipes are hollow. branches 2 adds a run the other way.

- **Standards:** EN 54-20, NFPA 72, BS 5839-1
- **Model size:** 3.38 × 0.21 × 2.60 m (length × width × height) at the starting settings
- **P&ID tag:** ASD, SD, VESDA
- **Page:** https://decktwin.com/components/aspirating-smoke-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "aspirating-smoke-detector",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "pipeHeight": 2.6,
    "length": 3,
    "spacing": 1
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `height` | `number (m)` | `1.5` | 0.8 to 2.5 |
| `pipeHeight` | `number (m)` | `3` | 2 to 8 |
| `length` | `number (m)` | `8` | 0.5 to 50 |
| `spacing` | `number (m)` | `2` | 0.3 to 8 |
| `branches` | `number` | `1` | 1 to 2 |
| `tag` | `string` | `"ASD-9101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

A detector box marked ASD (or VESDA) with a sampling pipe running across the ceiling plan and the sampling holes marked as dots or short ticks along it.

tag ASD · tag SD · tag VESDA · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); EN 54-20

A pipe line with sampling holes from a box = aspirating system; point smoke detectors are individual circles with S.

Aspirating smoke detector design (EN 54-20) fields and the props they set:

| Field | Prop |
| --- | --- |
| Unit mounting height | `height` |
| Pipe height | `pipeHeight` |
| Pipe length | `length` |
| Hole spacing | `spacing` |
| Branches | `branches` |
| Tag number | `tag` |

## Typical suppliers

Xtralis (VESDA) · Honeywell. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
