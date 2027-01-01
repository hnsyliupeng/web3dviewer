# Centrifugal pump (OH2)

Overhung, centreline-mounted end-suction pump with volute casing, bearing housing, spacer coupling under a mesh guard and a TEFC motor on a drain-rim baseplate. Includes an API Plan 53A seal reservoir and a local control station. The motor frame follows IEC 60072 for the rated power.

- **Standards:** API 610 (OH2), API 682 Plan 53A, IEC 60034 / 60072, ASME B16.5
- **Model size:** 3.00 × 1.24 × 1.66 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4 to 6, Class 300
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/centrifugal-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "centrifugal-pump",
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
| `suctionNps` | `number (NPS, in)` | `6` |  |
| `dischargeNps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `kw` | `number (kW)` | `110` | 5 to 1500 |
| `stages` | `number` | `1` | 1 to 4 |
| `baseLength` | `number (m)` | `2.8` | 1.6 to 5 |
| `baseWidth` | `number (m)` | `1.1` | 0.7 to 2 |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 1.118, 0.730, 0.000 | 1, 0, 0 | 6" | 300 |
| `discharge` | Discharge | 0.532, 1.330, 0.000 | 0, 1, 0 | 4" | 300 |

## P&ID

Circle with the discharge leaving tangentially from the top, suction entering the centre from the side. Often a small triangle inside pointing to the discharge, and a base line or two short legs under it.

tag P · ISO 10628-2 / PIP PIC001

P&IDs rarely show the API 610 type. OH2, OH3, BB3 and VS pumps can all appear as this circle: read the datasheet or the title (e.g. "multistage", "vertical inline", "caisson"). A circle with a piston or crank inside is a reciprocating pump; an arrow through the symbol means variable capacity (metering pump).

API 610 centrifugal pump datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Driver rated power | `kw` |
| Number of stages | `stages` |
| Tag number | `tag` |

## Questions

### What is an OH2 centrifugal pump?

An OH2 is a horizontal, single-stage, overhung centrifugal pump with a centreline-mounted casing, built to [API 610](https://decktwin.com/standards/api-610). The impeller hangs on the end of the shaft beyond the bearings, and the casing is supported at its centreline so it stays aligned when hot. It is the standard process pump in refineries and oil and gas plants.

### How does this differ from a lighter process pump?

The [API 610](https://decktwin.com/standards/api-610) page explains what makes a pump an API pump: heavy casings, high nozzle loads, a stiff shaft and a long bearing life. A lighter process pump, for example one to ISO 5199 or [ASME B73.1](https://decktwin.com/standards/asme-b73-1), is used for water and milder chemical duties.

### What other pump types are in the same family?

[API 610](https://decktwin.com/standards/api-610) groups pumps as overhung (OH), between-bearings (BB) and vertically suspended (VS). See the [vertical inline pump](https://decktwin.com/components/vertical-inline-pump) (OH3), the [multistage pump](https://decktwin.com/components/between-bearings-pump) (BB3) and the [vertical turbine pump](https://decktwin.com/components/vertical-turbine-pump) (VS1).

### What does the model include?

`suctionNps`, `dischargeNps` and `rating` set the nozzles and `kw` selects the IEC motor frame. The model has an API Plan 53A seal reservoir and a local control station. Makers of API 610 pumps include Flowserve, Sulzer, KSB, Ruhrpumpen, Baker Hughes and ITT Goulds. Deck Twin is not a supplier, and the geometry is generic.

### Where does this pump sit on a crude oil pipeline?

The pump itself is bought to [API 610](https://decktwin.com/standards/api-610). The station piping around it on a crude oil pipeline follows [ASME B31.4](https://decktwin.com/standards/asme-b31-4-b31-8), the pipeline code for liquids.

## Typical suppliers

Flowserve · Sulzer · KSB · Ruhrpumpen · Baker Hughes · ITT Goulds. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
