# Offshore cargo basket

Open-top offshore cargo basket with a welded RHS 200 × 100 base frame, channel cross members and a checker-plate or hardwood floor with drain holes. Two guarded fork-pocket tunnels run across the width, so a forklift enters from the long side. SHS corner posts carry the top rail, with lighter intermediate posts, a mid rail, kick plates and expanded-metal mesh infill. `door` hangs a framed door with hinges and slide bolts in the +X end. It has floor lashing rings, tag-line rings, a stencilled marking board on each side (number, MGW, tare and payload) and data plates. Four pad eyes on the corner posts point at the lifting centre and carry bow shackles and a 4-leg wire sling set at about 45° to a master link; `forerunner` adds a top leg and top link. Length runs along X. The tare shown is an estimate from the size.

- **Standards:** DNV 2.7-1, EN 12079-1, ISO 10855-1
- **Model size:** 6.10 × 1.28 × 4.31 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/cargo-basket

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "cargo-basket",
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
| `length` | `number (m)` | `6` | 2 to 12 |
| `width` | `number (m)` | `1.2` | 1.2 to 3 |
| `height` | `number (m)` | `1` | 0.6 to 2.4 |
| `color` | `string` | `"#e8641c"` |  |
| `swl` | `number (t)` | `8` | 1 to 25 |
| `door` | `boolean` | `true` |  |
| `floor` | `"plate" \| "timber"` | `"plate"` |  |
| `liftingSet` | `boolean` | `true` |  |
| `forerunner` | `boolean` | `false` |  |
| `tag` | `string` | `"CB-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: an open-topped frame with mesh sides hanging from a four-leg sling set to a master link; in plan, a long rectangle in the laydown area.

Layout plan convention (lifting / materials-handling study)

Open top and mesh sides distinguish it from a closed container. Not on P&IDs.

Offshore container certificate (DNV 2.7-1 / EN 12079-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Height | `height` |
| Safe working load | `swl` |
| Lifting set | `liftingSet` |
| Tag number | `tag` |

## Questions

### What is an offshore cargo basket?

An offshore cargo basket is an open-top steel container used to ship pipe, tools, hoses and loose equipment between a supply boat and an offshore installation. It is lifted by the [pedestal crane](https://decktwin.com/components/pedestal-crane) on a 4-leg sling set and has fork pockets for handling on deck.

### Which standards apply?

Offshore containers are designed, tested and certified to [DNV 2.7-1](https://decktwin.com/standards/dnv-2-7-1-en-12079) (now DNV-ST-E271) or EN 12079-1, and their slings to EN 12079-2. ISO 10855-1 is the matching international standard. Each unit carries a data plate showing its maximum gross mass, tare and certification, and is inspected at set intervals.

### What other offshore cargo units are there?

Closed cargo goes in a closed container, similar to an ISO [shipping container](https://decktwin.com/components/shipping-container) but certified for offshore lifts, and chemicals go in a [tote tank](https://decktwin.com/components/tote-tank). Set `length`, `width` and `height` for the basket size (6 m by 1.2 m and 2.4 m square are common), `swl` for the maximum gross mass, and `liftingSet` to show the slings.

### Who supplies offshore cargo baskets?

Baskets are usually rented or bought from offshore container companies such as OEG, Byrne Group and Simmonds Equipment, which supply them certified with their sling sets. Deck Twin is not a supplier. This is a generic 3D model for laydown plans, lifting studies and digital twins. Its source is in the higher plans.

## Typical suppliers

OEG · Byrne Group · Simmonds Equipment. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
