# Vertical turbine caisson pump (VS1)

Seawater lift / caisson pump with a vertical TEFC motor on a windowed stool, a guarded rigid coupling, and a fabricated discharge head with side outlet, ARV and gauge on a soleplate. The column, line shaft, bowls and suction bell hang in a caisson below the deck, so the geometry goes below y = 0. Depth, stages, motor kW and discharge NPS drive the geometry, and `cutaway` opens the caisson.

- **Standards:** API 610 (VS1), IEC 60034 / 60072, ASME B16.5
- **Model size:** 1.59 × 1.52 × 7.58 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 12, Class 150
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/vertical-turbine-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vertical-turbine-pump",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "depth": 4,
    "cutaway": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kw` | `number (kW)` | `400` | 30 to 2500 |
| `dischargeNps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `depth` | `number (m)` | `25` | 3 to 60 |
| `caissonDiameter` | `number (m)` | `0.9` | 0.5 to 1.6 |
| `stages` | `number` | `3` | 1 to 8 |
| `cutaway` | `boolean` | `false` |  |
| `color` | `string` | `"#5f7487"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `discharge` | Discharge | 0.814, 0.762, 0.000 | 1, 0, 0 | 12" | 150 |

## P&ID

Pump set drawn vertically: motor (circle with M) on top, discharge head with a side outlet at deck level, and a long column hanging down into a caisson or sump with the pump bowls at the bottom, often below a sea-level mark.

tag P · ISO 10628-2 / PIP PIC001 (vertical / caisson pump convention)

Seawater lift and firewater pumps on offshore platforms are this type. A diesel driver box instead of M means diesel-firewater-pump. Some legends draw only a pump circle with "VS1" or "caisson" written beside it.

API 610 vertical pump datasheet (VS1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Driver rated power | `kw` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Setting depth | `depth` |
| Caisson diameter | `caissonDiameter` |
| Number of stages | `stages` |
| Tag number | `tag` |

## Questions

### What is a vertical turbine caisson pump used for offshore?

It lifts seawater from below the sea surface to the deck: the motor and discharge head sit on the deck, and the column and bowls hang in a caisson below. The arrangement is the VS1 type in [API 610](https://decktwin.com/standards/api-610). Lift pumps supply the cooling water system and the feed to water injection, where they are the first pump ahead of the filters and deaerator (P-W300 in the offshore water injection example). Firewater pumps are often the same vertical turbine type with a diesel drive (see the [diesel firewater pump](https://decktwin.com/components/diesel-firewater-pump)), and an electric [submersible caisson pump](https://decktwin.com/components/submersible-pump) is the common alternative for lift.

### How can the model be customised?

`depth` and `caissonDiameter` set the caisson, `stages` sets the number of bowls, `kw` sizes the vertical motor and `dischargeNps` and `rating` set the outlet flange. `cutaway` opens the caisson to show the column and bowls below y = 0.

## Typical suppliers

Flowserve · Ruhrpumpen. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
