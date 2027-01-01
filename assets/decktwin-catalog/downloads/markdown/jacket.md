# Offshore steel jacket

Fixed steel jacket substructure with 4, 6 or 8 legs. Battered tubular legs with node cans are tied by horizontal frames and X or K braced faces with oversized brace stubs and crossing cans. Conductor guide framing has funnelled sleeves. Risers are clamped to the +X face with a splash-zone sheath, a seabed bend and top flanges (ports riser-1…n). A boat landing with bumpers, grating and ladder is on +Z, and barge bumpers run on the corner legs through the splash zone. Stand-off anodes, mudmats and yellow sea-level marker rings are included. The origin is the top of the jacket legs at y = 0 and the structure extends below it, with mean sea level at y = −airGap and the seabed at y = −(airGap + waterDepth). A deck-module with `legHeight` h placed at y = h sits on the jacket when its leg spacing matches `spanX` / `spanZ`.

- **Standards:** ISO 19902, API RP 2A-WSD, DNV-RP-B401, NORSOK N-004
- **Model size:** 48.77 × 31.90 × 80.25 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 12, Class 600
- **Page:** https://decktwin.com/components/jacket

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "jacket",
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
| `legs` | `4 \| 6 \| 8` | `4` |  |
| `waterDepth` | `number (m)` | `60` | 15 to 180 |
| `airGap` | `number (m)` | `20` | 8 to 35 |
| `spanX` | `number (m)` | `16` | 8 to 60 |
| `spanZ` | `number (m)` | `12` | 8 to 40 |
| `batter` | `number` | `10` | 6 to 20 |
| `legDiameter` | `number (m)` | `1.5` | 0.9 to 3 |
| `bracing` | `"X" \| "K"` | `"X"` |  |
| `conductors` | `number` | `6` | 0 to 12 |
| `risers` | `number` | `2` | 0 to 4 |
| `riserNps` | `number (NPS, in)` | `12` |  |
| `riserRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `boatLanding` | `boolean` | `true` |  |
| `anodes` | `boolean` | `true` |  |
| `seaLevelMarker` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `riser-1` | Riser 1 top | 9.400, 0.000, -0.800 | 0, 1, 0 | 12" | 600 |
| `riser-2` | Riser 2 top | 9.400, 0.000, 0.800 | 0, 1, 0 | 12" | 600 |

## P&ID

Elevation: a tapering (battered) frame from the seabed up to the deck with horizontal levels and X or K bracing, the sea level drawn as a wave line and the mudline at the bottom; in plan, circles at the leg positions.

Layout plan convention (structural / plot plan drawings) (structural elevation); ISO 19902 / API RP 2A

Not on P&IDs. Risers and conductors are drawn along the jacket face; the deck above is deck-module.

Jacket structural drawing / design basis (ISO 19902, API RP 2A-WSD) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of legs | `legs` |
| Water depth | `waterDepth` |
| Air gap | `airGap` |
| Leg spacing X (top) | `spanX` |
| Leg spacing Z (top) | `spanZ` |
| Leg batter | `batter` |
| Leg diameter | `legDiameter` |
| Bracing pattern | `bracing` |
| Conductors | `conductors` |
| Risers | `risers` |
| Riser size | `riserNps` |
| Riser rating | `riserRating` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
