# Lighting mast / pole

Area-lighting structure, available as a flood mast or a pole. `style: flood-mast` is a tapered galvanised mast on a gusseted base plate with anchor bolts, inspection door, cable entry and lightning finial, with a head frame carrying up to eight Ex floodlights on yokes (front and back rows) aimed down by `tilt`. Access is base-hinged or fixed. `access: hinged` has a bolted flange as a gravity lock, a hinge pin and a hydraulic counterbalance ram with hand pump, and `lowered` swings the head down onto a rest for ground-level maintenance. `access: ladder` has a caged ladder and fall-arrest rail. `style: pole` is a short galvanised pole with linear LED bulkhead fittings on arms and a base junction box. Lenses glow when `lit`, which is emissive only and adds no light sources.

- **Standards:** EN 40-3, IEC 60598-2-5, IEC 60079-0 / -1 / -7, ISO 14122-4
- **Model size:** 2.20 × 1.39 × 9.60 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/lighting-mast

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "lighting-mast",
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
| `style` | `"flood-mast" \| "pole"` | `"flood-mast"` |  |
| `height` | `number (m)` | `9` | 2.5 to 20 |
| `count` | `number` | `4` | 1 to 8 |
| `tilt` | `number (°)` | `30` | 0 to 70 |
| `access` | `"hinged" \| "ladder"` | `"hinged"` |  |
| `lowered` | `boolean` | `false` |  |
| `lit` | `boolean` | `true` |  |
| `tag` | `string` | `"LM-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On lighting layouts: the lamp symbol (circle with ×) for each floodlight, drawn on a mast or pole with its mounting height noted; floodlights sometimes add an arrow or wedge for the aiming direction.

IEC 60617 (lamp: circle with ×) / lighting layout convention

Circle with × is the generic IEC lamp; a status beacon on F&G layouts uses a similar lamp with rays (alarm-beacon). Lighting is not shown on P&IDs.

Lighting mast / floodlight datasheet (EN 40-3, IEC 60598-2-5) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mast style | `style` |
| Mounting height | `height` |
| Number of floodlights | `count` |
| Aiming tilt | `tilt` |
| Head access | `access` |
| Tag number | `tag` |

## Questions

### Is this a lightning mast?

No. This is an area-lighting mast with floodlights. It has a lightning finial at the top, but it is not designed as part of a lightning protection system. For a free-standing air-termination mast to IEC 62305 and NFPA 780, see the [lightning protection mast](https://decktwin.com/components/lightning-protection-mast).

### Why use a base-hinged mast?

With `access: hinged` the whole head lowers to the ground with a hydraulic ram, so lamps can be changed without climbing. That avoids work at height and a caged ladder. `access: ladder` gives the fixed-ladder version.

## Typical suppliers

Glamox · Abacus Lighting. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
