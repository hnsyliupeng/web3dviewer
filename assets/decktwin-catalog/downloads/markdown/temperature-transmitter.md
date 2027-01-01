# Temperature transmitter

Head-mounted temperature transmitter on a one-piece flanged thermowell, with a tapered stem below the raised face, lagging extension, union and nipple, and a dual-compartment Ex d housing with LCD. The origin and port are on the flange face, pointing down. `insertion` and `extension` set the lengths.

- **Standards:** ASME PTC 19.3 TW, IEC 60751, IEC 60079-1, ASME B16.5
- **Model size:** 0.18 × 0.15 × 0.60 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1-1/2, Class 600
- **P&ID tag:** TT, TIT, TE, TW
- **Page:** https://decktwin.com/components/temperature-transmitter

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "temperature-transmitter",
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
| `extension` | `number (m)` | `0.1` | 0.05 to 0.3 |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"TT-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Thermowell flange | 0.000, 0.000, 0.000 | 0, -1, 0 | 1-1/2" | 600 |

## P&ID

TT or TIT field bubble joined to a thermowell (a short U-shaped pocket pushed into the pipe, sometimes tagged TW), on the pipe or vessel.

ISA TT · ISA TIT · ISA TE · ISA TW · ISA 5.1 (field-mounted instrument bubble)

TE (element) plus TT (transmitter) of the same loop are one physical item. TI / TG with no transmitter is a dial thermometer (temperature-gauge). A TW bubble on its own is a spare or test thermowell.

Temperature transmitter + thermowell specification forms (ISA-TR20.00.01; ASME PTC 19.3 TW) fields and the props they set:

| Field | Prop |
| --- | --- |
| Thermowell flange size | `nps` |
| Flange rating | `rating` |
| Insertion length (U) | `insertion` |
| Lagging extension (T) | `extension` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Typical suppliers

Emerson (Rosemount). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
