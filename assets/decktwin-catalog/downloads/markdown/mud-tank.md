# Active mud tank

Skid-mounted active mud pit: an open-top steel tank on runners with external stiffeners, compartment bulkheads with top-operated equalising valves, a mud surface at `level`, and a grating top with ISO 14122 perimeter handrail and caged ladder. Each compartment has one top-entry agitator (right-angle helical-bevel gearbox and motor on bridge beams, shaft and canted-blade impellers turning when `running`, second impeller in tall tanks) with a guarded hatch opening. It also has a mud-gun header with valved drop pipes and swivel nozzles, a suction nozzle with suction bell, return and equalising nozzles, and clean-out doors.

- **Standards:** API RP 13C, ISO 14122-2/3/4, ASME B16.5
- **Model size:** 10.29 × 3.16 × 3.82 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 3 to 10, Class 150
- **P&ID tag:** T, LT, LI
- **Page:** https://decktwin.com/components/mud-tank

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "mud-tank",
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
| `length` | `number (m)` | `9` | 4 to 14 |
| `width` | `number (m)` | `3` | 2 to 4 |
| `height` | `number (m)` | `2.4` | 1.5 to 3.2 |
| `compartments` | `number` | `2` | 1 to 4 |
| `agitatorKw` | `number (kW)` | `15` | 5.5 to 30 |
| `level` | `number` | `0.62` | 0.1 to 0.95 |
| `suctionNps` | `number (NPS, in)` | `10` |  |
| `returnNps` | `number (NPS, in)` | `8` |  |
| `color` | `string` | `"#a8402e"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"T-3201"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Pump suction | -4.700, 0.700, -0.800 | -1, 0, 0 | 10" | 150 |
| `return` | Mud return | 4.700, 2.300, 0.800 | 1, 0, 0 | 8" | 150 |
| `equalise` | Equalising line | 4.700, 0.700, -0.800 | 1, 0, 0 | 10" | 150 |
| `mud-gun` | Mud gun supply | 4.850, 3.000, 1.200 | 1, 0, 0 | 3" | 150 |

## P&ID

An open-topped rectangular tank divided into compartments, each with an agitator (motor M on a shaft with impeller blades) and the mud level dashed; suction to the mud pumps and returns from the shakers.

tag T · ISA LT · ISA LI · ISO 10628-2 / PIP PIC001 (open tank with agitators) / API RP 13C mud system

Open top plus agitators = mud pit. A closed process vessel is drawn as a capsule. Pit volume totaliser (PVT) level transmitters sit on each compartment. ISA codes here: LT = pit volume.

Mud tank datasheet (API RP 13C) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Height | `height` |
| Compartments | `compartments` |
| Agitator motor power | `agitatorKw` |
| Suction size | `suctionNps` |
| Return size | `returnNps` |
| Tag number | `tag` |

## Typical suppliers

NOV (Brandt). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
