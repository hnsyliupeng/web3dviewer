# Access platform

Free-standing elevated access platform for valves and instruments. SHS legs stand on anchored base plates with gussets, with X-braced faces and a channel-framed bar-grating deck with an ISO 14122 guard rail and toe plates. Access is by a caged ladder on the +Z face (self-closing gate, staggered flights with rest platforms above 10 m) or by a straight ISO 14122-3 stair arriving at the −X edge. Base plates sit on y = 0 and the walking surface (top of grating) is at y = `height`. When chosen, the stair extends beyond x = −length/2.

- **Standards:** ISO 14122-2, ISO 14122-3, ISO 14122-4, EN 10210
- **Model size:** 3.05 × 2.95 × 4.12 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/access-platform

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "access-platform",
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
| `length` | `number (m)` | `3` | 1.2 to 12 |
| `width` | `number (m)` | `2` | 1 to 6 |
| `height` | `number (m)` | `3` | 0.6 to 15 |
| `access` | `"ladder" \| "stair" \| "none"` | `"ladder"` |  |
| `leg` | `"SHS 100x100x6.3" \| "SHS 150x150x8" \| "SHS 200x200x10" \| "HEB 160" \| "HEB 200"` | `"SHS 150x150x8"` |  |
| `frame` | `"UPN 160" \| "UPN 200" \| "UPN 240"` | `"UPN 200"` |  |
| `finish` | `"galvanised" \| "painted"` | `"galvanised"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a rectangle (often partly hatched to show grating) with the leg positions marked at the corners and the ladder or stair access drawn at one edge, labelled with its top-of-grating elevation (TOG EL +…).

Layout plan convention (structural / plot plan drawings); ISO 14122-2

On P&IDs an access platform is sometimes noted beside a valve as "accessible from platform", not drawn. A larger outline with grid lines is a deck-module.

Platform / access structure drawing (ISO 14122-2/3/4) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Top of grating height | `height` |
| Access | `access` |
| Leg section | `leg` |
| Frame section | `frame` |

## Questions

### What is an access platform?

An access platform is a raised working floor that gives safe, permanent access to valves, instruments and equipment that cannot be reached from the deck. This one is free-standing, with braced steel legs and a grating deck inside a guard rail. `length`, `width` and `height` size it, with the walking surface at `height`, from 0.6 to 15 m.

### Which standards apply?

The ISO 14122 series covers permanent means of access to machinery: part 2 for working platforms and walkways, part 3 for stairs and guard rails, and part 4 for fixed ladders. A guard rail to ISO 14122-3 has a top rail at least 1100 mm high and a toe plate at least 100 mm high. Legs and frames are usually hollow sections to EN 10210 or rolled beams.

### Should it have a ladder or a stair?

A stair is easier and safer for frequent visits or for carrying tools, but it takes more room. A caged ladder fits where space is tight. `access: ladder` gives a caged ladder with a self-closing gate, split into staggered flights with rest platforms above 10 m. `access: stair` gives a straight stair at the −X edge, and `access: none` leaves the platform for you to connect. See also [ladder](https://decktwin.com/components/ladder), [stair](https://decktwin.com/components/stair) and [handrail](https://decktwin.com/components/handrail).

### What can I change?

`leg` picks SHS or HEB legs, `frame` the UPN channel around the deck, and `finish` galvanised or painted steel. The deck is bar [grating](https://decktwin.com/components/grating-panel) with toe plates.

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
