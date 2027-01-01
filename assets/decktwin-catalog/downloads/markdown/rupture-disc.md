# Rupture disc (rupture disk) assembly

Rupture (bursting) disc assembly. A two-piece insert holder (inlet and outlet rings with raised gasket lands, pre-assembly side lugs and cap screws, and a flow-arrow nameplate) sits inside the bolt circle between two weld-neck flanges, with a gasket each side and the studs passing outside it. The domed disc is clamped at the parting line: `acting` sets reverse acting (dome towards the process) or forward acting (dome towards the vent). The disc tag stands up between the studs with the tag number, burst pressure and a bent lip carrying the flow arrow. `indicator` adds a burst sensor gland and lead to a small junction box clamped under the outlet pipe. `tellTale` adds a tell-tale on the outlet ring: a pressure gauge and an excess flow valve on a small tapping, as fitted between a disc and a relief valve. Port A (holder inlet) is process and port B (holder outlet) is relief.

- **Standards:** ISO 4126-2, ASME VIII UG-127, API 520 Part I, ASME B16.5
- **Model size:** 0.61 × 0.21 × 0.44 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3, Class 300
- **P&ID tag:** RD, BD, PSE, PI, PSH
- **Page:** https://decktwin.com/components/rupture-disc

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "rupture-disc",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `burst` | `number (barg)` | `42` | 1 to 400 |
| `acting` | `"reverse" \| "forward"` | `"reverse"` |  |
| `flanges` | `boolean` | `true` |  |
| `indicator` | `boolean` | `true` |  |
| `tellTale` | `boolean` | `false` |  |
| `tag` | `string` | `"PSE-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet (process side) | -0.021, 0.000, 0.000 | -1, 0, 0 | 3" | 300 |
| `B` | Outlet (vent side) | 0.021, 0.000, 0.000 | 1, 0, 0 | 3" | 300 |

## P&ID

A curved disc (arc) between two flange bars across the relief line, usually vertical with the inlet below, tagged PSE with the burst pressure; often fitted under a PSV with a pressure gauge or switch between them.

tag RD · tag BD · ISA PSE · ISA PI · ISA PSH · ISO 10628-2 / PIP PIC001 / ISA 5.1 (PSE)

An arc between flange bars with no spring = rupture disc; a spring zig-zag = PSV. A disc under a PSV forms a combination device; the PI / PSH in the space between detects a leak or burst.

Rupture disc datasheet (ISO 4126-2 / API 520 Part I) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Burst pressure | `burst` |
| Holder with flanges | `flanges` |
| Burst indicator | `indicator` |
| Tag number | `tag` |

## Questions

### Where do the gaskets go in a rupture disc assembly?

An insert-type holder fits inside the bolt circle between two pipe flanges, with one gasket on each side, between the holder and each companion flange. The disc is clamped between the holder halves, which are held together by side lugs and cap screws, so the disc can be assembled and checked on the bench before it goes into the line.

### What gasket should I use?

Follow the disc maker's installation manual. Most call for a thin, creep-resistant gasket, often compressed fibre about 1.5 to 3 mm thick or thinner, on clean flange faces. Do not put compound on the gasket or seating faces, and tighten the flange bolts in stages to the torque on the disc or holder tag. Uneven or excess torque can change the burst pressure.

### Which way does the disc face?

The flow arrow on the disc tag must point the same way as the arrow on the holder. A reverse-acting disc, the default here, has its dome facing the process. A forward-acting disc has its dome facing the vent, with pressure on the concave side (`acting`). Installing a disc backwards can make it burst far above its rating.

### Can a rupture disc go under a safety valve?

Yes. A disc upstream of a [pressure safety valve](https://decktwin.com/components/pressure-safety-valve) protects the valve from corrosive or sticky process fluid. The space between them needs a tell-tale assembly: a pressure gauge or indicator, often with an excess flow valve or a vent, or a burst indicator. It shows a leaking or burst disc. Without it, pressure can build up behind the disc and raise the pressure at which it bursts. ASME VIII UG-127 asks for this monitoring, and sizing follows API 520 Part I. Set `tellTale` to show a gauge and excess flow valve on the outlet ring.

## Typical suppliers

Fike · Continental Disc. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
