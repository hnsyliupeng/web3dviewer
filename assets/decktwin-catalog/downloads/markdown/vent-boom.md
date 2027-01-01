# Vent boom (cold vent)

Offshore cold vent boom: an inclined lattice boom pinned at the deck edge that carries the vent line out to a vertical tip, with an end-of-line deflagration arrester or a plain velocity tip. It has a flanged vent inlet, a low-point drain, a nitrogen purge, a snuffing line to the tip, an ISO 14122 walkway from a root landing to a tip platform, and an obstruction light. Unlike the flare boom it has no flare tip, pilots or flame, and unlike the vent stack it cantilevers off the platform edge. `length`, `angle`, `nps`, `arrestor` and `walkway` matter most.

- **Standards:** API 521, ISO 16852, ASME B16.5, ISO 14122, ICAO Annex 14
- **Model size:** 33.93 × 2.40 × 13.79 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 2 to 12, Class 150
- **P&ID tag:** VS
- **Page:** https://decktwin.com/components/vent-boom

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vent-boom",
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
| `length` | `number (m)` | `30` | 10 to 120 |
| `angle` | `number (°)` | `15` | 0 to 45 |
| `nps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `arrestor` | `boolean` | `true` |  |
| `walkway` | `boolean` | `true` |  |
| `tag` | `string` | `"VS-A400"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Vent header inlet | -3.249, 0.800, 0.588 | -1, 0, 0 | 12" | 150 |
| `purge` | Nitrogen purge | -2.549, 1.212, 0.588 | 0, 1, 0 | 2" | 150 |
| `drain` | Low-point drain | -1.999, 0.338, 0.588 | 0, -1, 0 | 2" | 150 |
| `snuffing` | Snuffing (CO2 / N2) | -2.849, 1.200, 0.366 | -1, 0, 0 | 2" | 150 |

## P&ID

On the vent P&ID: the cold vent header ending at an open vent tip with an arrow or "TO ATM", often with a flame arrester (box with parallel lines) at the tip, a nitrogen purge tie-in and a low-point drain at the base; on layouts an inclined boom outline running out from the platform edge to the tip.

tag VS · ISO 10628-2 / PIP PIC001 (vent to atmosphere, flame arrester) / layout convention for the boom

No flame symbol and no pilot or ignition lines: a cold vent, not a flare boom. A vertical stack standing on the deck is a vent-stack; a boom cantilevered off the deck edge is this vent-boom.

Vent system datasheet (API 521 dispersion, ISO 16852 flame arrester) fields and the props they set:

| Field | Prop |
| --- | --- |
| Boom length | `length` |
| Boom angle | `angle` |
| Vent line size | `nps` |
| Flange rating | `rating` |
| Flame arrester | `arrestor` |
| Walkway | `walkway` |
| Tag number | `tag` |

## Questions

### What is a vent boom?

A vent boom is a steel boom that carries a cold vent line out from the edge of an offshore platform, so released gas disperses away from the deck, air intakes and people. Platforms that vent rather than flare, or that need a cold vent for blowdown or low-pressure gas, use one. There is no flame in normal service. The 3D model here lets you set the length, angle and line size.

### How is a vent boom different from a flare boom?

A [flare boom](https://decktwin.com/components/flare-boom) burns the gas at a flare tip with pilots and an ignition system, and its length is set by heat radiation. A vent boom releases the gas unburnt through a vent tip, often with a flame arrester, and its length is set by dispersion, so that the gas cloud stays below its lower flammable limit at places people can reach. API 521 covers both. A [vent stack](https://decktwin.com/components/vent-stack) does the same job as a vertical stack on the deck.

### What if the vent ignites?

A vent can be ignited by lightning or static. Thermocouples at the tip detect a flame, and a snuffing line injects nitrogen or CO2 to put it out. A nitrogen purge keeps air out of the vent line, and a low-point drain removes liquid.

### How long is a vent boom?

Dispersion studies set the length, typically 15 to 60 m, and some large platforms have booms over 100 m. Set `length` and `angle` to match, `nps` for the vent line, and `walkway` for the access walkway and tip platform used for maintenance.

## Typical suppliers

Zeeco · Argo Flares · Heerema Fabrication Group (fabricator). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
