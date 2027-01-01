# Platform link bridge

Bridge-linked platform walkway with two Warren through-trusses and a bar-grating deck. The trusses use CHS or HEB members with bolted node gussets, and IPE cross beams and channel stringers carry the bar grating. Top cross struts with X laterals and walkway lights, bottom plan bracing and ISO 14122 handrails on both edges are included. Outriggers carry a ladder cable tray on +Z and a pipe shelf on −Z. A pinned bearing sits at −X and a guided PTFE / stainless sliding bearing at +X, with a hinged transition flap over the expansion gap. The flap extends past x = +length/2 and rests 2 mm above y = 0 on the next deck. The walkway top is at y = 0, spanning x = −length/2 to +length/2 along X. The bearing masonry plates sit about 0.5 m below the walkway at x = ±(length/2 − 0.25) and must rest on the platform steel.

- **Standards:** EN 1993-2, ISO 14122-2, EN 1337 (bearings), NORSOK N-004
- **Model size:** 40.55 × 4.81 × 3.74 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/bridge

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "bridge",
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
| `length` | `number (m)` | `40` | 8 to 100 |
| `width` | `number (m)` | `1.5` | 0.8 to 4 |
| `depth` | `number (m)` | `3.2` | 2.4 to 6 |
| `truss` | `"chs" \| "heb"` | `"chs"` |  |
| `cableTrays` | `boolean` | `true` |  |
| `pipeShelf` | `boolean` | `true` |  |
| `lights` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: two horizontal chords joined by a zig-zag Warren truss, with a pinned support (triangle) at one end and a sliding support (roller circle) at the other; in plan, two parallel lines between the platform outlines labelled with the bridge name.

Layout plan convention (structural / plot plan drawings) (structural elevation)

On P&IDs a bridge appears only as off-page arrows "via bridge to RP" on lines that cross it. The sliding end is what lets the platforms move relative to each other.

Bridge structural drawing (EN 1993-2) fields and the props they set:

| Field | Prop |
| --- | --- |
| Span | `length` |
| Walkway width | `width` |
| Truss depth | `depth` |
| Truss type | `truss` |
| Cable trays | `cableTrays` |
| Pipe shelf | `pipeShelf` |
| Walkway lights | `lights` |

## Typical suppliers

Fabricated to project specification · Fluorocarbon (bearings) · mageba (bearings). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
