# Magnetic level gauge

Magnetic (float) level gauge with a stainless chamber, flanged side connections (ports `upper` and `lower`), blind-flanged top and bottom with vent and drain valves, and a bicolour flag indicator with graduated scale behind a window. Options are a clamp-on magnetostrictive transmitter and up to three clamp-on level switches. The `level` prop sets the flags.

- **Standards:** IEC 62828, ASME B16.5, API RP 551
- **Model size:** 0.49 × 0.21 × 2.06 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2, Class 300
- **P&ID tag:** LG, LI
- **Page:** https://decktwin.com/components/magnetic-level-gauge

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "magnetic-level-gauge",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "transmitter": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `length` | `number (m)` | `1.2` | 0.4 to 6 |
| `nps` | `number (NPS, in)` | `2` |  |
| `chamberNps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `level` | `number` | `0.55` | 0 to 1 |
| `transmitter` | `boolean` | `false` |  |
| `switches` | `number` | `0` | 0 to 3 |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"LG-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `upper` | Upper connection | -0.250, 0.600, 0.000 | -1, 0, 0 | 2" | 300 |
| `lower` | Lower connection | -0.250, -0.600, 0.000 | -1, 0, 0 | 2" | 300 |

## P&ID

Tall narrow chamber beside the vessel with an upper and a lower side connection (isolation valves on each, vent on top, drain below), labelled with an LG or LI bubble.

tag LG · ISA LG · ISA LI · ISA 5.1 (field-mounted instrument bubble)

Same chamber with a transmitter strapped on is LG plus LT on one bridle (set transmitter). A plain glass (reflex / transparent) gauge is drawn the same and is also tagged LG; check the datasheet.

Level gauge specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Centre-to-centre | `length` |
| Process connection size | `nps` |
| Chamber size | `chamberNps` |
| Flange rating | `rating` |
| Clamp-on transmitter | `transmitter` |
| Level switches | `switches` |
| Tag number | `tag` |

## Typical suppliers

Magnetrol / Orion Instruments · Emerson (Rosemount). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
