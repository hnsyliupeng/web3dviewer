# Windsock

Helideck windsock on a tilting galvanised mast. The mast has a gusseted base plate with anchors, a hinge with pivot and locking bolts, a swivel head with mouth hoop and internal floodlight (or two external floodlights) and a red obstruction lamp. The banded sock is 1.2 m colour/white/colour by default, with 5 bands when longer. It droops in light air and stands out from about 12 m/s. `windFrom` turns the head downwind and `flutter` animates it.

- **Standards:** ICAO Annex 14 Vol II, CAP 437, FAA AC 150/5345-27
- **Model size:** 1.87 × 0.46 × 4.67 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/windsock

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "windsock",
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
| `height` | `number (m)` | `4` | 2 to 12 |
| `windFrom` | `number (°)` | `270` | 0 to 360 |
| `windSpeed` | `number (m/s)` | `8` | 0 to 25 |
| `length` | `number (m)` | `1.2` | 1.2 to 3.6 |
| `colour` | `"orange" \| "red"` | `"orange"` |  |
| `lighting` | `"internal" \| "external"` | `"internal"` |  |
| `lit` | `boolean` | `true` |  |
| `flutter` | `boolean` | `true` |  |
| `tag` | `string` | `"WS-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On helideck and platform layouts: a mast with a truncated cone (the sock) streaming from it, sometimes only a small circle at the mast position labelled WS.

Layout plan convention; CAP 437 / ICAO Annex 14 helideck marking

Located clear of the helideck obstacle-free sector, visible from the approach. Not shown on P&IDs.

Helideck windsock specification (CAP 437 / ICAO Annex 14 Vol II) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mast height | `height` |
| Sock length | `length` |
| Colour | `colour` |
| Lighting | `lighting` |
| Tag number | `tag` |

## Questions

### What is a helideck windsock?

A windsock, or wind sleeve, is a fabric cone on a mast that shows the pilot the wind direction and roughly its strength. CAP 437 calls for one at offshore [helidecks](https://decktwin.com/components/helideck), coloured to give the most contrast with its background. `colour` offers orange or red, `length` sets the sock length and `windFrom` and `windSpeed` set how it flies.

### Where should the windsock go?

CAP 437 says it should show the free-stream wind at the installation. Placing it as close to the helideck as possible is often wrong, because it may infringe the obstacle-protected surfaces, become an obstacle itself, or sit in turbulence from the structure. Some installations add a second windsock to show the local wind over the deck.

### Does the windsock need to be lit at night?

Yes. CAP 437 says the windsock should be illuminated for night operations, and it is part of the helideck lighting that should run from emergency power and a UPS. `lighting` chooses an internal floodlight or two external floodlights, and `lit` turns them on.

### Why does the mast tilt?

CAP 437 notes that a hinged pole can be lowered in bad weather to protect the sock from damage. This model has a hinge with pivot and locking bolts low on the mast, and `height` sets the mast height.

## Typical suppliers

Orga · Signalight. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
