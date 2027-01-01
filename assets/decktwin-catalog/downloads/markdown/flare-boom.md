# Flare boom

Offshore inclined flare boom with a tapered tubular box truss pinned at the root with rear legs, and the flare header running up the boom axis to a vertical flare tip with windshield, retention ring and pilots. Pilot gas lines run along the chord, and it has an inclined access way with treads and rails and a grated tip platform with obstruction lights. The origin is at the boom root on the deck, and the boom rises along +X. `lit` adds an optional animated flame.

- **Standards:** API 521, API 537, ASME B16.5, ISO 14122
- **Model size:** 42.56 × 3.65 × 40.29 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 24, Class 150
- **Page:** https://decktwin.com/components/flare-boom

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "flare-boom",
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
| `length` | `number (m)` | `50` | 20 to 110 |
| `angle` | `number (°)` | `40` | 20 to 70 |
| `headerNps` | `number (NPS, in)` | `24` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `pilots` | `number` | `3` | 1 to 6 |
| `lit` | `boolean` | `false` |  |
| `flameHeight` | `number (m)` | `12` | 2 to 40 |
| `tag` | `string` | `"FL-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Flare header inlet | -3.284, 2.453, 0.000 | -1, 0, 0 | 24" | 150 |

## P&ID

On the flare P&ID: the flare header ending at a flare tip symbol (a short stack with a flame outline on top), with pilot gas and ignition lines; on layouts an inclined boom outline from the platform edge to the tip.

ISO 10628-2 / PIP PIC001 (flare tip) / layout convention for the boom

Inclined boom = offshore flare boom; a vertical stack from grade is a flare-stack. A stack with no flame symbol is a cold vent.

Flare system datasheet (API 537, API 521 radiation) fields and the props they set:

| Field | Prop |
| --- | --- |
| Boom length | `length` |
| Boom angle | `angle` |
| Header size | `headerNps` |
| Flange rating | `rating` |
| Number of pilots | `pilots` |
| Tag number | `tag` |

## Questions

### What is a flare boom?

A flare boom is an inclined steel truss that carries the flare header out from the edge of an offshore platform to a flare tip, so that relief and blowdown gas burns well away from the deck. The tip has pilots that keep it lit and a windshield, and the boom has an access way and tip platform for maintenance.

### Flare boom or flare stack?

Both burn relief gas at an elevated tip, and API 521 sets their size from the heat radiation reaching people and equipment. Onshore there is usually room for a vertical [flare stack](https://decktwin.com/components/flare-stack) with a clear area around it. On a platform the deck is small, so a boom puts the flame out to the side, away from the process area, accommodation and helideck. Some offshore installations use a vertical flare tower instead.

### What sets the length and angle?

A radiation study with the design relief rate and wind sets where the tip must be, and the boom length and inclination follow from that and from the platform layout. Set `length`, `angle` and `headerNps` to match, `pilots` for the number of pilots, and `lit` with `flameHeight` to show the flame.

### Flare boom or vent boom?

A flare boom burns the gas. A [vent boom](https://decktwin.com/components/vent-boom) releases it unburnt through a cold vent tip, and its length is set by gas dispersion instead of radiation. A [vent stack](https://decktwin.com/components/vent-stack) is the vertical cold-vent equivalent.

## Typical suppliers

Zeeco · Himech Equipments. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
