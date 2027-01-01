# Lightning mast (lightning protection mast)

Free-standing air-termination mast for shielding tank farms, substations and loading areas, either a tapered galvanised tube with slip joints or a tapered angle lattice with a pole top. It stands on a concrete pad with grout, base plate and anchor bolts, carries a stepped air rod, and has a clipped copper or aluminium tape down conductor, a test joint box at 1.5 m, a conductor guard over the bottom run and an earth inspection pit beside the base. `zone` shows the rolling-sphere protected volume for the chosen `lpl` (sphere radius 20, 30, 45 or 60 m), which stops at the sphere radius on masts taller than it (a ring on the mast marks that height, above which the mast is open to side flashes), and `obstructionLight` adds an aviation red light. This is a lightning protection mast, not the area floodlighting `lighting-mast`.

- **Standards:** IEC 62305-3, EN 62561-1 / -2 / -4 / -5, EN 40-3-1, EN 1991-1-4, NFPA 780, ICAO Annex 14
- **Model size:** 1.00 × 1.76 × 12.00 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/lightning-protection-mast

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "lightning-protection-mast",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "height": 12
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `height` | `number (m)` | `20` | 6 to 40 |
| `style` | `"tubular" \| "lattice"` | `"tubular"` |  |
| `lpl` | `"I" \| "II" \| "III" \| "IV"` | `"II"` |  |
| `zone` | `boolean` | `false` |  |
| `conductor` | `"copper" \| "aluminium"` | `"copper"` |  |
| `obstructionLight` | `boolean` | `false` |  |
| `tag` | `string` | `"LPM-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On earthing and lightning protection layouts: the mast base as a small square or circle at its plot position, an arrow or zig-zag flash marking the air terminal, the down conductor running to an earth pit (an earth symbol or a square marked E or EP), and a dashed circle for the protected radius at grade with the rod height and LPL noted.

Earthing and lightning protection layout convention (IEC 62305-3 plan with protection radii)

Layout-only: lightning masts and their earthing are not shown on P&IDs. The dashed protection circle on the plan is the rolling-sphere (or protective-angle) radius at the reference plane, so check the LPL and height in the drawing notes. A circle with a cross is a floodlight (lighting-mast), not an air terminal.

Lightning protection mast / LPS schedule (IEC 62305-3, EN 62561) fields and the props they set:

| Field | Prop |
| --- | --- |
| Height above grade | `height` |
| Mast type | `style` |
| Lightning protection level | `lpl` |
| Down conductor material | `conductor` |
| Obstruction light | `obstructionLight` |
| Tag number | `tag` |

## Questions

### What is a lightning protection mast?

A free-standing mast with an air-termination rod at the top, a down conductor and an earth electrode. It intercepts lightning strikes and carries the current safely to earth, so that tanks, substations, loading areas and process plant inside its protected zone are not struck. It is different from a [lighting mast](https://decktwin.com/components/lighting-mast), which carries floodlights.

### How is the protected zone worked out?

IEC 62305-3 uses the rolling sphere method. A sphere of radius 20, 30, 45 or 60 m, for lightning protection levels I to IV, is rolled over the structure and the ground, and anything the sphere cannot touch is protected. Set `lpl` and switch on `zone` to see the protected volume around the mast.

### What are the parts at the base?

The down conductor runs in clips down the mast to a test joint about 1.5 m above grade, where it can be disconnected to measure earth resistance. A guard covers the conductor near the ground, and the conductor ends in an earth electrode inside an inspection pit with a marked cover. Components follow the EN 62561 series.

### Who makes lightning protection masts?

Suppliers of masts and lightning protection components include DEHN, nVent ERICO and ABB (Furse). Mast height, foundation and conductor material come from the lightning risk assessment and the site's wind loading.

## Typical suppliers

DEHN · ABB (Furse) · nVent ERICO. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
