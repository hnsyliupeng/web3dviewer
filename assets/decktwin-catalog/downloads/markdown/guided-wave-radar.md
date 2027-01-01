# Guided wave radar level transmitter

Guided wave radar (TDR) level transmitter with a single rigid probe, process seal, neck and Ex d head with LCD on a flanged top connection (port `process`, facing down, origin on the flange face). With `chamber: true` it sits on an external cage with two flanged side connections (ports `upper` and `lower`), a blind bottom with drain valve and a side vent, and `length` is then the centre-to-centre of the connections.

- **Standards:** IEC 62828, IEC 60079-1, ASME B16.5, API RP 551
- **Model size:** 0.20 × 0.17 × 1.27 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 300
- **P&ID tag:** LT, LIT, LE
- **Page:** https://decktwin.com/components/guided-wave-radar

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "guided-wave-radar",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "length": 1
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `chamber` | `boolean` | `false` |  |
| `length` | `number (m)` | `1.5` | 0.3 to 6 |
| `nps` | `number (NPS, in)` | `2` |  |
| `chamberNps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"LT-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Process connection | 0.000, 0.000, 0.000 | 0, -1, 0 | 2" | 300 |

## P&ID

LT / LIT field bubble on top of an external chamber (cage) bolted to the vessel by an upper and a lower connection, with a probe line hanging down inside the chamber; or the bubble sits directly on a vessel top nozzle.

ISA LT · ISA LIT · ISA LE · ISA 5.1 (field-mounted instrument bubble)

A bridle (vertical standpipe) carrying several instruments is common: the LT, an LG (magnetic-level-gauge) and LSHH / LSLL switches all hang off it. Non-contact radar uses the same LT bubble without a probe. Interface level is LT with the service written beside it.

Level transmitter specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| External chamber | `chamber` |
| Probe length | `length` |
| Process connection size | `nps` |
| Chamber size | `chamberNps` |
| Flange rating | `rating` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Typical suppliers

Emerson (Rosemount). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
