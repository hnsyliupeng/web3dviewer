# Temperature gauge

Bimetal dial thermometer with an every-angle (hinged, back-connected) stainless case on a one-piece flanged thermowell with lagging extension and union. The origin and port are on the thermowell flange face, pointing down.

- **Standards:** EN 13190, ASME B40.200, ASME PTC 19.3 TW, ASME B16.5
- **Model size:** 0.15 × 0.15 × 0.63 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1-1/2, Class 600
- **P&ID tag:** TG, TI, TW
- **Page:** https://decktwin.com/components/temperature-gauge

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "temperature-gauge",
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
| `nps` | `number (NPS, in)` | `1.5` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `insertion` | `number (m)` | `0.25` | 0.1 to 0.6 |
| `extension` | `number (m)` | `0.08` | 0.05 to 0.3 |
| `dial` | `0.1 \| 0.125 \| 0.15` | `0.125` |  |
| `max` | `100 \| 150 \| 200 \| 300 \| 400` | `200` |  |
| `tag` | `string` | `"TI-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Thermowell flange | 0.000, 0.000, 0.000 | 0, -1, 0 | 1-1/2" | 600 |

## P&ID

Field bubble marked TI (or TG) on a thermowell pocket in the pipe; no signal line.

tag TG · ISA TI · ISA TG · ISA TW · ISA 5.1 (field-mounted instrument bubble)

Same as the temperature transmitter but with TI / TG. A test thermowell with no instrument is a TW bubble alone.

Bimetal thermometer + thermowell specification forms (ISA-TR20.00.01; ASME B40.200) fields and the props they set:

| Field | Prop |
| --- | --- |
| Thermowell flange size | `nps` |
| Flange rating | `rating` |
| Insertion length (U) | `insertion` |
| Lagging extension (T) | `extension` |
| Dial size | `dial` |
| Range (max) | `max` |
| Tag number | `tag` |

## Typical suppliers

WIKA. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
