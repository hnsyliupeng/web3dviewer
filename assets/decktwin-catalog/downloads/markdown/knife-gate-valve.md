# Knife gate valve

One-piece lug-type knife gate valve with a thin body drilled through for the flange studs, a bevelled stainless gate plate that rises through a packing gland into a two-post yoke, a rising stem and a handwheel. Suited to slurry, produced sand and utility service. `open` lifts the gate. Face-to-face is typical of MSS SP-81.

- **Standards:** MSS SP-81, ASME B16.34, ASME B16.5 drilling
- **Model size:** 0.47 × 0.47 × 1.17 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 8, Class 150
- **P&ID tag:** HV
- **Page:** https://decktwin.com/components/knife-gate-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "knife-gate-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `8` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.035, 0.000, 0.000 | -1, 0, 0 | 8" | 150 |
| `B` | End B | 0.035, 0.000, 0.000 | 1, 0, 0 | 8" | 150 |

## P&ID

Gate-valve bow-tie with a thin slab (two close parallel bars) drawn through the centre, standing proud of the body, and a handwheel stem.

tag HV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Legends vary: some show a knife gate as a plain gate bow-tie with "KG" written beside it. A single bar through the centre is a butterfly. Typical in slurry, sand, drain and low-pressure water service.

Knife gate valve datasheet (MSS SP-81) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Tag number | `tag` |

## Questions

### What is a knife gate valve?

A knife gate valve is an isolation valve with a thin, flat gate with a bevelled edge that cuts through thick fluids as it closes. It is used on slurry, sludge, pulp, produced sand and powders, where an ordinary gate valve would clog. The body is short and light, and this one is a lug type that bolts between pipe flanges.

### What are its limits?

Most knife gate valves are low-pressure valves, commonly rated around 10 bar (150 psi) in small and medium sizes and less in large ones, and many seal in one direction only. They are on/off valves and are not meant for throttling. MSS SP-81 covers stainless steel bonnetless knife gate valves with flanged ends.

### Is this a manufacturer's 3D model?

No. It is a generic parametric model with proportions typical of MSS SP-81, not the CAD file of any maker. Makers of knife gate valves include DeZURIK, Orbinox and Mueller (Pratt), and they publish drawings of their own products. `nps` sets the size and `open` lifts the gate. The source is in the higher plans.

## Typical suppliers

DeZURIK · Orbinox · Mueller (Pratt). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
