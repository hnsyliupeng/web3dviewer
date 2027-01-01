# Gas cylinder quad (cylinder bundle)

Offshore cylinder bundle ("quad") of 50 L seamless cylinders in a 2.2 m lifting frame. The frame has an RHS base with fork pockets, a checker-plate floor, SHS posts and top frame, angle clamp rails with rubber strips and guard bars over the valves. Each cylinder has an EN 1089-3 shoulder colour for the gas, a neck, valve and handwheel, and a pigtail to its row header. The headers feed a collector with a master valve, a gauge and an outlet in a guard. The bundle is marked with the gas name, a class 2 diamond, a DNV plate and a tag, and has padeyes, shackles and a 4-leg sling. `count` sets the cylinders (default 16, 4 × 4).

- **Standards:** DNV 2.7-1, EN 12079-1, ISO 10961, EN 1089-3, IMCA D 043
- **Model size:** 1.63 × 1.36 × 3.30 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/gas-cylinder-quad

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "gas-cylinder-quad",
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
| `count` | `number` | `16` | 4 to 25 |
| `gas` | `"nitrogen" \| "oxygen" \| "air" \| "helium" \| "argon" \| "co2"` | `"nitrogen"` |  |
| `color` | `string` | `"#d9a21b"` |  |
| `tag` | `string` | `"GQ-101"` |  |
| `liftingSet` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Layout: a square frame filled with small circles (the cylinders). On P&IDs a bottle rack is drawn as one or more small capsules joined to a manifold with a regulator (PCV) on the outlet.

Layout plan convention (lifting / materials-handling study) / P&ID (bottle rack)

Nitrogen back-up racks and calibration gas bottles use the same drawing; read the gas name. A nitrogen generator package is a separate item.

Cylinder bundle certificate (EN 12079-1 / ISO 10961) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of cylinders | `count` |
| Gas | `gas` |
| Lifting set | `liftingSet` |
| Tag number | `tag` |

## Questions

### What is a gas cylinder quad?

A cylinder quad, or gas cylinder bundle, is a group of high-pressure gas cylinders held in a steel lifting frame and joined by a manifold to one outlet valve. It is moved and used as one unit, so a site gets a large gas supply without handling single cylinders. Offshore quads commonly hold 12 or 16 cylinders of 50 litres each, and larger packs are also made. `count` sets the number of cylinders.

### How much gas does a quad hold?

Sixteen 50 litre cylinders have 800 litres of water volume. Filled to 200 bar, that is about 150 cubic metres of nitrogen measured at atmospheric pressure. Bundles filled to 300 bar hold more.

### Which gases come in quads, and how are they marked?

`gas` selects nitrogen, oxygen, air, helium, argon or CO2. The cylinder shoulder colour follows EN 1089-3: black for nitrogen, white for oxygen, brown for helium, dark green for argon and grey for carbon dioxide. The bundle also carries the gas name and a class 2 hazard diamond.

### What is a quad used for offshore, and which standards apply?

Nitrogen quads purge and pressure-test piping and vessels and back up a [nitrogen generator](https://decktwin.com/components/nitrogen-generator). Helium is used for leak testing, and air and gas mixes for diving. Offshore the frame is a lifting unit certified to [DNV 2.7-1](https://decktwin.com/standards/dnv-2-7-1-en-12079) or EN 12079-1, and ISO 10961 covers the design and testing of cylinder bundles. Suppliers include Linde, Wilhelmsen Ships Service, Uniteam, Unique Group and SMP.

## Typical suppliers

Linde · Wilhelmsen Ships Service · Uniteam · Unique Group · SMP. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
