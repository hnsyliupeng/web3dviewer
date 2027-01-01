# Life jacket box (lifejacket storage)

Deck lifejacket chest at muster stations and lifeboat embarkation points. Hollow GRP body with gel-coat lining, rolled rim and drain plug on galvanised skids with bolted lashing lugs; hinged lid with downstand lip, hasps and staples, piano-hinge knuckles and two gas stays. open lifts the lid to show folded orange lifejackets with retro-reflective patches stacked in columns; capacity sets the number of jackets and the box length (typical: ≈1.18 m for 15, ≈1.48 m for 24). Lifejacket sign and tag on the front; orange or white gel coat.

- **Standards:** SOLAS LSA Code 2.2, IMO A.1116, ISO 12402-2
- **Model size:** 1.57 × 0.83 × 1.60 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/lifejacket-box

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "lifejacket-box",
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
| `capacity` | `number` | `24` | 6 to 60 |
| `open` | `number` | `0.6` | 0 to 1 |
| `colour` | `"orange" \| "white"` | `"orange"` |  |
| `tag` | `string` | `"LJ-0501"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Escape and lifesaving plans: a box (rectangle) with a lifejacket outline or LJ mark at each muster station and lifeboat embarkation point, with the number of jackets stored written beside it.

Lifesaving appliance plan convention; SOLAS LSA Code, ISO 7010 sign

Only on lifesaving appliance plans. A ring is a lifebuoy (life-ring); a boat outline is a lifeboat.

Lifesaving appliance schedule (SOLAS LSA Code 2.2) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of lifejackets | `capacity` |
| Colour | `colour` |
| Tag number | `tag` |

## Questions

### What is a life jacket box?

A life jacket box is a weatherproof deck chest that keeps spare lifejackets ready at muster stations and lifeboat embarkation points. It is usually glass-reinforced plastic (GRP), which does not corrode, with a hinged lid and a lifejacket sign. `capacity` sets how many jackets it holds and how long the box is.

### Why are extra lifejackets kept on deck?

Each person has a lifejacket in the cabin, but in an emergency people may not be able to go back for it. The SOLAS and MODU Code rules therefore ask for additional lifejackets stowed where they are easy to reach, such as muster and embarkation areas and places where people stand watch. The lifejackets themselves meet the IMO LSA Code.

### What can I change in the model?

`open` lifts the lid to show the folded jackets, `colour` gives an orange or white gel coat, and `tag` sets the label. Makers of GRP lifejacket boxes include Viking Life-Saving Equipment (Jo Bird), Ocean Safety and SHM Group. See also the [lifebuoy station](https://decktwin.com/components/life-ring) and the [lifeboat and davit](https://decktwin.com/components/lifeboat-davit).

## Typical suppliers

Viking Life-Saving Equipment (Jo Bird) · Ocean Safety · SHM Group. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
