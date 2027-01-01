# Navigation aid (lantern / fog signal)

Offshore platform marking unit to IALA R0139 on a galvanised pedestal, with a marine lantern and an electronic fog signal. The marine lantern has a Fresnel prism drum (size from the nominal range, white / yellow / red, emissive when lit), bird spikes and a lightning finial. The electronic fog signal is a stack of horn emitters with a driver box. A control / monitoring box with tag plate and cable to deck, and an earth boss, are included.

- **Standards:** IALA R0139 (O-139), IALA E-200, IEC 60529
- **Model size:** 0.90 × 0.68 × 2.17 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/navigation-aid

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "navigation-aid",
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
| `kind` | `"combined" \| "lantern" \| "foghorn"` | `"combined"` |  |
| `color` | `"white" \| "yellow" \| "red"` | `"white"` |  |
| `range` | `number (nm)` | `10` | 2 to 15 |
| `height` | `number (m)` | `1.2` | 0.6 to 4 |
| `lit` | `boolean` | `true` |  |
| `tag` | `string` | `"NAV-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On layouts: a lantern (circle) with light rays at the platform corners, labelled with its character (e.g. Mo(U) 15s, 10 nm) and a fog signal marked FOG or a horn outline.

Layout plan convention (plot plan / equipment layout); IALA R0139 marking

Not on P&IDs. Obstruction lights on stacks and cranes are smaller red lamps; status beacons on F&G layouts are alarm-beacon.

Aids to navigation specification (IALA R0139) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Light colour | `color` |
| Nominal range | `range` |
| Mounting height | `height` |
| Tag number | `tag` |

## Typical suppliers

Orga · Sealite. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
