# Subsea production manifold

Cluster-type subsea production manifold with two headers (production and test) with weld-capped ends rising to vertical outlet hubs. Well slots on both long sides each have a vertical jumper hub in a soft-landing funnel, a branch across both headers and an ROV-operated trunnion ball valve on each drop (gearbox and class-4 bucket). It has header transmitters, saddles, an overtrawlable tubular protection structure with sloped members, roof grating over the valves and open strips over the hubs, lift points, grab bars, anodes and an ROV-readable nameplate. It sits on a skirted mudmat, and y = 0 is the seabed. Hub ports carry no flange rating (clamp hubs).

- **Standards:** API 17P, API 17D, API 17R, ISO 13628-15, DNV-RP-B401
- **Model size:** 7.60 × 7.00 × 4.83 m (length × width × height) at the starting settings
- **Connections:** 6 ports, NPS 6 to 10
- **P&ID tag:** SM, MF
- **Page:** https://decktwin.com/components/subsea-manifold

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "subsea-manifold",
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
| `slots` | `number` | `4` | 2 to 8 |
| `slotNps` | `number (NPS, in)` | `6` |  |
| `headerNps` | `number (NPS, in)` | `10` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `tag` | `string` | `"PM-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `slot-1` | Well slot 1 hub | -2.200, 3.491, -2.000 | 0, 1, 0 | 6" |  |
| `slot-2` | Well slot 2 hub | -1.900, 3.491, 2.000 | 0, 1, 0 | 6" |  |
| `slot-3` | Well slot 3 hub | 0.000, 3.491, -2.000 | 0, 1, 0 | 6" |  |
| `slot-4` | Well slot 4 hub | 0.300, 3.491, 2.000 | 0, 1, 0 | 6" |  |
| `header-a` | Production header hub | 2.700, 2.350, -0.550 | 0, 1, 0 | 10" |  |
| `header-b` | Test / second header hub | 2.700, 2.350, 0.550 | 0, 1, 0 | 10" |  |

## P&ID

Subsea P&ID: a dashed structure boundary containing production and test headers with each well slot (jumper hub) branching to both headers through its own subsea valves, and header outlets to the flowlines; on field layouts a rectangle with the wells radiating to it.

tag SM · tag MF · Subsea P&ID / field layout convention (API 17P)

Same branching logic as a topsides production-manifold, but inside a subsea structure boundary with hubs instead of flanges. A single-hub structure at a pipeline end is a PLET.

Subsea manifold datasheet (API 17P / API 17D) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of well slots | `slots` |
| Slot (jumper) size | `slotNps` |
| Header size | `headerNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What does a subsea manifold do?

It gathers production from several subsea wells into common headers and sends it to the host through one or two flowlines. Valves on each well slot route a well to the production or the test header. This model is a cluster manifold to API 17P, with ROV-operated valves and an overtrawlable protection structure.

### Cluster manifold, template or PLEM?

A cluster manifold sits on its own foundation, with the trees around it on separate wellheads connected by jumpers. A template combines the wellhead slots and the manifold in one structure. A pipeline end manifold ([PLEM](https://decktwin.com/components/plem)) or a [PLET](https://decktwin.com/components/plet) terminates a pipeline rather than gathering wells.

### What connects to it?

Jumpers from each [subsea tree](https://decktwin.com/components/subsea-tree) land on the vertical hubs, flowlines leave from the header hubs, and controls come in through the [umbilical termination assembly](https://decktwin.com/components/umbilical-termination-assembly). The seabed is at y = 0, and the hub ports carry no flange rating because they are clamp hubs.

## Typical suppliers

OneSubsea (SLB). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
