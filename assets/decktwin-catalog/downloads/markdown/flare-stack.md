# Flare stack (self-supported, guyed or derrick)

Onshore elevated flare with a riser on a concrete plinth, self-supported (flared base shell with anchor chairs), derrick-supported (three-leg lattice tower with riser guides) or guyed. It has a molecular (or internal velocity) purge seal, a flare tip with windshield and pilots, pilot and ignition lines from a grade-level ignition panel, caged ladders, split into equal staggered flights with rest platforms when the climb is more than 10 m, a top platform, aviation lights and day-marking bands. `lit` adds an optional animated flame.

- **Standards:** API 521, API 537, ASME B16.5, ISO 14122, ICAO Annex 14
- **Model size:** 8.40 × 7.37 × 40.23 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 24, Class 150
- **Page:** https://decktwin.com/components/flare-stack

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "flare-stack",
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
| `height` | `number (m)` | `40` | 15 to 120 |
| `support` | `"self" \| "derrick" \| "guyed"` | `"derrick"` |  |
| `headerNps` | `number (NPS, in)` | `24` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `pilots` | `number` | `3` | 1 to 6 |
| `seal` | `"molecular" \| "velocity"` | `"molecular"` |  |
| `lit` | `boolean` | `false` |  |
| `flameHeight` | `number (m)` | `12` | 2 to 40 |
| `tag` | `string` | `"FS-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Flare header inlet | -0.807, 1.600, 0.000 | -1, 0, 0 | 24" | 150 |

## P&ID

A tall vertical stack with a flame outline at the tip and the flare header entering at the base, often with the molecular or velocity seal drawn as a bulge below the tip and pilot lines alongside.

ISO 10628-2 / PIP PIC001 (flare tip)

With a flame at the top it is a flare; without one it is a cold vent stack. A ground flare is a box or fence enclosure with burners.

Flare system datasheet (API 537, API 521) fields and the props they set:

| Field | Prop |
| --- | --- |
| Stack height | `height` |
| Support type | `support` |
| Header size | `headerNps` |
| Flange rating | `rating` |
| Number of pilots | `pilots` |
| Purge seal type | `seal` |
| Tag number | `tag` |

## Questions

### What is a flare stack?

A flare stack is an elevated vertical flare. A riser carries relief and blowdown gas from the flare header up to a flare tip, where it burns high enough that the heat at grade stays within safe limits. Pilots keep the tip lit, an ignition panel at grade lights the pilots, and a purge seal stops air getting into the stack. API 521 covers the design and API 537 the flare tip and its parts.

### Self-supported, guyed or derrick-supported?

A self-supported stack stands on its own foundation and needs the least ground, but its shell gets very heavy as it gets taller, so it suits shorter stacks. A guyed stack is held by tiers of guy wires, which is often the cheapest structure for medium heights but needs a wide area for the guy anchors. A derrick-supported stack hangs the riser in a lattice tower; it suits the tallest stacks and takes less ground than a guyed one, but costs more. Set `support` to `self`, `guyed` or `derrick` to compare them.

### Molecular seal or velocity seal?

Both reduce the purge gas needed to keep air out of the stack. A molecular (density) seal is a vessel below the tip with internal baffles that trap the light purge gas. A velocity seal is a baffle inside the tip that keeps air from flowing down at a lower purge rate. Set `seal` to `molecular` or `velocity`.

### Flare stack, flare boom or vent stack?

Offshore, where the deck is small, a [flare boom](https://decktwin.com/components/flare-boom) carries the tip out over the sea instead of standing a stack on the deck. A [vent stack](https://decktwin.com/components/vent-stack) or [vent boom](https://decktwin.com/components/vent-boom) releases gas unburnt, and it is sized for dispersion rather than radiation.

## Typical suppliers

Zeeco · Argo Flare. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
