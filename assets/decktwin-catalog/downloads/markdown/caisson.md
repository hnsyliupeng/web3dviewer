# Deck-hung caisson

Deck-hung caisson for seawater lift, produced-water disposal or open-drain sump service. The large-bore pipe hangs off a gusseted collar on the deck, with a blind top cover with lifting lug, a padded side inlet (port inlet) and a vent nozzle (port vent). Guide clamps with stand-off brackets run back to jacket steel at −Z, and the caisson has stand-off anodes and a slotted open bottom. The origin is on the caisson axis at deck level (y = 0). It rises `stickUp` above the deck and hangs `length` below it by design, in the same way as a jacket.

- **Standards:** ISO 19902, NORSOK P-001, ASME B16.5, DNV-RP-B401
- **Model size:** 1.11 × 2.00 × 26.57 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 6, Class 150
- **Page:** https://decktwin.com/components/caisson

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "caisson",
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
| `nps` | `number (NPS, in)` | `24` |  |
| `length` | `number (m)` | `25` | 3 to 60 |
| `stickUp` | `number (m)` | `1.4` | 0.9 to 3 |
| `inletNps` | `number (NPS, in)` | `6` |  |
| `ventNps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `guideSpacing` | `number (m)` | `8` | 2 to 20 |
| `anodes` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | 0.494, 0.650, 0.000 | 1, 0, 0 | 6" | 150 |
| `vent` | Vent | -0.469, 1.150, 0.000 | -1, 0, 0 | 2" | 150 |

## P&ID

A long vertical pipe or open-bottom vessel hanging from the deck through the sea-level line, with the inlet or pump column entering at the top; labelled as seawater lift, firewater, disposal or sump caisson.

ISO 10628-2 / P&ID convention for deck-hung caissons

Pumps drawn inside it are vertical-turbine-pump or diesel-firewater-pump. A riser is a pipe line (with ESDV) that continues to a subsea pipeline, not an open-ended caisson.

Caisson datasheet / structural drawing (NORSOK P-001, ISO 19902) fields and the props they set:

| Field | Prop |
| --- | --- |
| Caisson size | `nps` |
| Length | `length` |
| Stick-up above deck | `stickUp` |
| Inlet nozzle size | `inletNps` |
| Vent nozzle size | `ventNps` |
| Flange rating | `rating` |
| Guide spacing | `guideSpacing` |
| Anodes | `anodes` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
