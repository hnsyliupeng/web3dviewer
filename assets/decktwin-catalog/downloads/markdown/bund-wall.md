# Bund wall (concrete tank bund)

Reinforced-concrete secondary containment bund around storage tanks. The walls stand on a footing toe and have a coping and sealed panel joints. The floor slab is laid to a 1 in 200 fall across the width into a gully along one wall, which leads to a grated corner sump. A gravity drain runs from the sump through a puddle collar in the wall to a locked, normally-closed gate valve on a kerbed apron outside; its outlet flange is the `drain` port. `lining` sets the protection on the floor and inner wall faces: a chemical-resistant coating, a welded membrane liner with a termination bar, or bare concrete. `pads` adds tank ring foundations (concrete ring beam and crowned bitumen-sand pad) to show where the tanks stand; `padDiameter` sizes them, or 0 fits them to the bund. Step-over stairs (outside flight, landing over the wall, inside flight) are to ISO 14122, and a capacity sign is included. `complete` builds the full rectangle (length × width); otherwise it is a single straight wall segment along X. `gate` adds a vehicle access opening with a ramp, closed by a full-height containment gate: a hinged steel flood gate with seals and clamping dogs, or demountable aluminium stop logs in steel guides with a spare-log rack.

- **Standards:** NFPA 30, API 2610, API 650, EN 1992-3, EI 19, ISO 14122
- **Model size:** 30.77 × 26.67 × 2.70 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 4, Class 150
- **P&ID tag:** BW
- **Page:** https://decktwin.com/components/bund-wall

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "bund-wall",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "pads": 2
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `complete` | `boolean` | `true` |  |
| `length` | `number (m)` | `30` | 3 to 120 |
| `width` | `number (m)` | `22` | 3 to 120 |
| `height` | `number (m)` | `1.5` | 0.4 to 4 |
| `thickness` | `number (m)` | `0.3` | 0.2 to 0.6 |
| `stairs` | `boolean` | `true` |  |
| `drainNps` | `number (NPS, in)` | `4` |  |
| `gate` | `"none" \| "swing" \| "stoplog"` | `"none"` |  |
| `gateWidth` | `number (m)` | `3.5` | 1 to 6 |
| `lining` | `"coating" \| "membrane" \| "none"` | `"coating"` |  |
| `pads` | `number` | `0` | 0 to 6 |
| `padDiameter` | `number (m)` | `0` | 0 to 60 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `drain` | Bund drain | 15.469, 0.134, 9.800 | 1, 0, 0 | 4" | 150 |

## P&ID

Plot plan: a double-line rectangle (the wall thickness) enclosing the tank outline, with the bund drain sump in a corner and a normally closed drain valve outside the wall; the bund capacity and wall height are noted.

tag BW · Layout plan convention (plot plan containment)

A double-line enclosure around tanks = bund. On P&IDs only the bund drain line and its locked-closed valve appear.

Secondary containment design (NFPA 30 / EI 19, EN 1992-3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Wall height | `height` |
| Wall thickness | `thickness` |
| Access stairs | `stairs` |
| Drain size | `drainNps` |
| Containment gate | `gate` |
| Gate width | `gateWidth` |
| Tag number | `tag` |

## Questions

### What is a bund wall?

A bund wall, also called a bund, bunding or a dike, is a secondary containment wall around storage tanks or process equipment. If a tank leaks or fails, the bund holds the liquid and stops it from reaching drains, soil or watercourses. This model is a reinforced-concrete bund with a lined floor falling to a sump, a normally-closed bund drain valve and step-over stairs. Set `pads` to show the tank ring foundations inside it.

### What is a bund wall lining?

Concrete alone is not fully liquid-tight, so the floor and the inner wall faces are usually protected. Common choices are a chemical-resistant coating applied to the concrete, or a welded membrane liner fixed to the wall with a termination bar. Joints get water stops and sealant. Set `lining` to `coating`, `membrane` or `none`.

### How big should a bund be?

Common rules ask for at least 110 % of the largest tank, or 25 % of the total stored volume if that is greater, but the figure depends on the code and the regulator. NFPA 30 and EI 19 give the rules for flammable liquids. Wall height also allows for firefighting foam and rainwater. Set `length`, `width` and `height` to the design; the capacity sign shows the result.

### How do vehicles and people get into a bund?

Most bunds use step-over stairs, as here. Where vehicles or equipment need access, the wall has an opening closed by a containment gate that rises to full wall height, so the bund keeps its capacity. Set `gate` to `swing` for a hinged steel flood gate with seals and clamping dogs, or to `stoplog` for demountable aluminium stop logs in steel guides with a storage rack. `gateWidth` sets the clear opening.

### Why is the bund drain valve normally closed?

Rainwater collects in the bund and must be let out, but an open drain would also let out any spilled product. The drain valve stays closed and locked, and an operator checks the water for oil before opening it. Some sites route bund drains to an [oily water separator](https://decktwin.com/components/oily-water-separator).

### How is a concrete bund wall designed and lined?

A concrete bund is designed as a liquid-retaining structure. The walls must hold the full head of liquid with the bund full, and the walls, floor and joints must stay liquid-tight, so the reinforcement is set to limit crack width, for example to EN 1992-3. Joints get waterstops and sealant. Where the stored product attacks or soaks into concrete, the floor and the inside of the walls are coated or lined with a resistant material. In the UK, CIRIA C736 is the usual guide for containment design. `height` and `thickness` set the wall in the model, which is not a structural design.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
