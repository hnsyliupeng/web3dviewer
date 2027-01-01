# Production / test manifold

Skid-mounted production and test manifold. Each well slot has a flanged inlet with a dual-plate check valve that rises, crosses over both headers and drops into each through a gear-operated full-bore ball valve, so the well can be diverted to production or test. The slot lined up to test shows the valve indicators swapped. Headers are weld-capped at one end and flanged at the other, on saddle supports, with riser and header gauges and transmitters, guides and a run support portal. A multiport selector valve is the compact alternative to this valve-per-header layout.

- **Standards:** ASME B31.3, ASME B16.5, ASME B16.9, API 6D
- **Model size:** 7.79 × 2.98 × 2.11 m (length × width × height) at the starting settings
- **Connections:** 8 ports, NPS 4 to 10, Class 900
- **P&ID tag:** M, MF
- **Page:** https://decktwin.com/components/production-manifold

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "production-manifold",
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
| `slots` | `number` | `6` | 1 to 12 |
| `pitch` | `number (m)` | `1` | 0.8 to 1.6 |
| `productionNps` | `number (NPS, in)` | `10` |  |
| `testNps` | `number (NPS, in)` | `6` |  |
| `inletNps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `900` |  |
| `testSlot` | `number` | `2` | 0 to 12 |
| `tag` | `string` | `"M-1000"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `slot-1` | Well slot 1 | -2.600, 0.658, 1.750 | 0, 0, 1 | 4" | 900 |
| `slot-2` | Well slot 2 | -1.600, 0.658, 1.750 | 0, 0, 1 | 4" | 900 |
| `slot-3` | Well slot 3 | -0.600, 0.658, 1.750 | 0, 0, 1 | 4" | 900 |
| `slot-4` | Well slot 4 | 0.400, 0.658, 1.750 | 0, 0, 1 | 4" | 900 |
| `slot-5` | Well slot 5 | 1.400, 0.658, 1.750 | 0, 0, 1 | 4" | 900 |
| `slot-6` | Well slot 6 | 2.400, 0.658, 1.750 | 0, 0, 1 | 4" | 900 |
| `production` | Production header outlet | 4.050, 0.758, -0.600 | 1, 0, 0 | 10" | 900 |
| `test` | Test header outlet | 4.050, 0.758, 0.150 | 1, 0, 0 | 6" | 900 |

## P&ID

Two (or three) parallel headers, production and test, with each well flowline arriving through a check valve and branching to every header through its own valve, so one well can be routed to test while the rest go to production.

tag M · tag MF · ISO 10628-2 / PIP PIC001 valves; API 6A / API RP 14C wellhead conventions

The repeating slot pattern (one inlet, one valve per header) identifies it. A single header with branches is a plain header pipe. Test header size is usually smaller; HP / LP headers may both be present.

Manifold datasheet (ASME B31.3, API 6D valves) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of well slots | `slots` |
| Slot pitch | `pitch` |
| Production header size | `productionNps` |
| Test header size | `testNps` |
| Inlet size | `inletNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What does a production and test manifold do?

It collects the flowlines from several wells on the wellhead deck and routes each one into a common production header or a test header. The production header feeds the inlet separator, and the test header feeds a test separator or a multiphase flow meter so that one well at a time can be measured. Each well arrives from its [christmas tree](https://decktwin.com/components/christmas-tree) and [choke](https://decktwin.com/components/choke-valve) before the manifold.

### How is a well switched to test?

Each slot has one valve into the production header and one into the test header, and the operator opens one and closes the other. The check valve on each inlet stops backflow from the headers into a well. A multiport selector valve does the same job in a single body and is often used where deck space is tight.

### Can the manifold be customised?

Yes. `slots` and `pitch` set the number and spacing of wells, `productionNps`, `testNps` and `inletNps` set the line sizes, `rating` sets the flange class, and `testSlot` shows which well is lined up to test. The geometry is generic and sized to ASME B31.3 and B16.5, not vendor CAD.

## Typical suppliers

Emerson (Bettis) · Metalfab. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
