# Shale shaker (linear motion)

Linear-motion shale shaker sized on a 4-panel unit (3.3 × 2.0 m, 1.17 × 0.66 m pretensioned panels, about 3.1 m² of screen, first panel flat then inclined by `deckAngle`). The spring-mounted basket has wedge clamps and optional stacked scalping decks (`decks`), with two counter-rotating vibrator motors on an inclined beam giving a 45° line of action. The basket vibrates when `running`. A fixed possum-belly feeder has a weir, mud level, bypass gate and flanged feed nozzle, and the unit has an underflow pan draining through the tank-top opening, a discharge lip and a starter panel. The origin is on the mud tank top.

- **Standards:** API RP 13C, ISO 13501 (screen testing), IEC 60079 (Ex motors)
- **Model size:** 3.80 × 2.12 × 1.40 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 10, Class 150
- **Page:** https://decktwin.com/components/shale-shaker

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "shale-shaker",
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
| `panels` | `number` | `4` | 3 to 5 |
| `decks` | `number` | `1` | 1 to 3 |
| `deckAngle` | `number (°)` | `5` | -1 to 7 |
| `feedNps` | `number (NPS, in)` | `10` |  |
| `color` | `string` | `"#2f7d4f"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"SS-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `feed` | Feed (flowline) | -1.890, 0.420, 0.000 | -1, 0, 0 | 10" | 150 |

## P&ID

A box with a sloping dashed screen deck: returns from the flowline enter one end, cuttings leave off the low end of the screen, and the cleaned mud drops through to the tank below; vibrator motors drawn on the basket.

Drilling mud system flow sheet convention (API RP 13C)

Dashed sloping screen = shaker. Desanders and desilters on the mud system are cyclones (cones); a degasser is a vessel.

Shale shaker datasheet (API RP 13C screens) fields and the props they set:

| Field | Prop |
| --- | --- |
| Screen panels | `panels` |
| Decks | `decks` |
| Deck angle | `deckAngle` |
| Feed size | `feedNps` |
| Tag number | `tag` |

## Typical suppliers

NOV (Brandt) · Derrick. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
