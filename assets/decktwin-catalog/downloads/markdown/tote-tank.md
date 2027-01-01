# Offshore chemical tote tank

Portable offshore chemical tank in a painted SHS lifting frame. The stainless tank is sized from its capacity, and the frame has an RHS base, two fork-pocket tunnels, tank bearers and side and rear diagonals. The tank has a clamped manway, a vent with flame arrestor, a fill cap and a sight-glass level gauge. The bottom outlet is a 2" ball valve with a lever, ending in a Class 150 weld-neck flange inside the frame (port outlet, utility). It carries a DNV data plate, a tag plate, padeyes, shackles and a 4-leg sling set.

- **Standards:** DNV 2.7-1, EN 12079-1, ASME B16.5
- **Model size:** 1.51 × 1.51 × 2.81 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 150
- **P&ID tag:** IBC
- **Page:** https://decktwin.com/components/tote-tank

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "tote-tank",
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
| `volume` | `number (L)` | `1500` | 500 to 6000 |
| `color` | `string` | `"#2d5fa8"` |  |
| `tag` | `string` | `"TT-101"` |  |
| `liftingSet` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `outlet` | Bottom outlet | 0.000, 0.280, 0.676 | 0, 0, 1 | 2" | 150 |

## P&ID

Layout: a near-square frame with the tank outline inside, in the chemical laydown; on P&IDs a small vessel or "tote" box with a hose connection to the chemical injection skid suction.

tag IBC · Layout plan convention (lifting / materials-handling study) / P&ID (temporary chemical supply)

A permanent chemical tank is part of the chemical-injection-skid. Totes are temporary, hose-connected supplies.

Portable tank certificate (DNV 2.7-1 / EN 12079-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Capacity | `volume` |
| Lifting set | `liftingSet` |
| Tag number | `tag` |

## Questions

### What is an offshore tote tank?

An offshore tote tank is a portable tank inside a steel lifting frame, used to carry chemicals, fuel or other liquids to offshore installations. The frame protects the tank, carries the padeyes and fork pockets, and lets the crane lift it from a supply boat like any other cargo unit.

### How is it different from an IBC?

A standard IBC is not designed for offshore lifts. An offshore tote tank is designed, tested and certified as an offshore container to DNV 2.7-1 (now DNV-ST-E271) or EN 12079-1, with a certified lifting set and a data plate. Dangerous goods may also need transport approval for the tank itself.

### How is it used on the platform?

Totes are often hooked up directly to a [chemical injection skid](https://decktwin.com/components/chemical-injection-skid) to top up its tank. Set `volume` for the capacity in litres; the tank and frame size follow it. The bottom outlet ends in a Class 150 flange.

## Typical suppliers

OEG · Suretank · IKM. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
