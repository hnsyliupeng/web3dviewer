# Pipeline block-valve station

Mainline block-valve station on a buried pipeline. A fully welded, full-bore trunnion ball valve sits in the trench on a support pad, with a stem extension and extended vent, drain and sealant lines up to a concrete pad, topped by a gas-over-oil (twin gas/oil tanks, scotch-yoke, manual pump) or electric actuator. Above grade are a bypass with two block valves, blowdown risers with valves to a common stack and silencer, pressure transmitters, an RTU kiosk with solar panel, a CP test post, marker posts and a chain-link compound with a double gate. `cutaway` leaves the trench open, `cover` sets the depth of cover, and ports are flanged pup ends at the trench limits.

- **Standards:** ASME B31.8, API 6D, ISO 14313, ASME B16.5, BS 1722-10
- **Model size:** 14.12 × 8.60 × 7.66 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 24, Class 600
- **P&ID tag:** BVS, MLV, SDV, XV, PT, ZS
- **Page:** https://decktwin.com/components/pipeline-valve-station

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pipeline-valve-station",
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
| `nps` | `number (NPS, in)` | `24` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `actuator` | `"gas-over-oil" \| "electric"` | `"gas-over-oil"` |  |
| `cover` | `number (m)` | `1.2` | 0.6 to 3 |
| `cutaway` | `boolean` | `true` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `upstream` | Upstream pipeline | -7.000, -1.505, 0.000 | -1, 0, 0 | 24" | 600 |
| `downstream` | Downstream pipeline | 7.000, -1.505, 0.000 | 1, 0, 0 | 24" | 600 |

## P&ID

A mainline ball valve below the grade line with its stem extended up to an above-grade actuator (rectangle: gas-over-oil or electric), and blowdown / bypass branches rising to their own valves; often within a fenced compound outline.

tag BVS · tag MLV · tag SDV · ISA XV · ISA SDV · ISA PT · ISA ZS · ISO 10628-2 / PIP PIC001 / pipeline P&ID convention (ASME B31.8)

The grade line with a buried valve and stem extension identifies it. Topsides ESDVs are esd-valve.

Pipeline valve datasheet (API 6D / ISO 14313) + actuator sheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Actuator type | `actuator` |
| Depth of cover | `cover` |
| Tag number | `tag` |

## Questions

### Which code covers a pipeline block valve?

The valve station on a transmission pipeline follows [ASME B31.4 / B31.8](https://decktwin.com/standards/asme-b31-4-b31-8): B31.8 for gas and B31.4 for liquids. The valve itself is a full-bore API 6D ball valve.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
