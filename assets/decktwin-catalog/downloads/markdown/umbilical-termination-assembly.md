# Umbilical termination assembly (UTA)

Subsea UTA on a skirted mudmat, with a square-tube frame with lift points, grab bars and anodes. The umbilical termination head bolts to a bulkhead frame, with a vertebrae bend restrictor dropping to the seabed and an umbilical stub lying on the seabed to its cut end. The ROV panel has a fixed MQC stab plate (`couplers`) carrying a mated flying MQC half with ROV handle and bucket, and its hydraulic flying lead runs to a parking bracket on the mudmat. It also has wet-mate electrical receptacles with dust caps (`electrical`) and one mated electrical jumper parked on a second bracket. Internal tubing and cables run from the head to the plates. The seabed is at y = 0.

- **Standards:** API 17E, ISO 13628-5, API 17D, ISO 13628-8 (ROV interfaces)
- **Model size:** 6.21 × 3.34 × 2.18 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 6
- **P&ID tag:** UTA, SUTU
- **Page:** https://decktwin.com/components/umbilical-termination-assembly

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "umbilical-termination-assembly",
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
| `umbilicalOd` | `number (m)` | `0.16` | 0.08 to 0.25 |
| `couplers` | `number` | `8` | 4 to 16 |
| `electrical` | `number` | `2` | 1 to 4 |
| `tag` | `string` | `"UTA-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `umbilical` | Umbilical (cut end) | -3.800, 0.080, 0.000 | -1, 0, 0 | 6" |  |
| `hydraulic` | Hydraulic flying lead (parked MQC head) | 1.770, 0.620, -1.050 | 1, 0, 0 | 2" |  |
| `electrical-1` | Wet-mate electrical 1 | 1.710, 1.200, 0.650 | 1, 0, 0 | 1" |  |
| `electrical-2` | Wet-mate electrical 2 | 1.710, 0.980, 0.650 | 1, 0, 0 | 1" |  |

## P&ID

On subsea control schematics: the umbilical (a thick double line or bundle) ending at a termination head inside a dashed structure, fanning out to hydraulic, chemical and electrical couplers that connect by flying leads to trees and manifolds.

tag UTA · tag SUTU · Subsea control system schematic / field layout convention (API 17E)

A structure where the umbilical bundle splits into many small hydraulic / electrical lines is a UTA or SUTU; one carrying production pipework is a manifold or PLET.

Umbilical termination datasheet (API 17E / ISO 13628-5) fields and the props they set:

| Field | Prop |
| --- | --- |
| Umbilical outside diameter | `umbilicalOd` |
| Hydraulic / chemical couplers | `couplers` |
| Electrical connectors | `electrical` |
| Tag number | `tag` |

## Typical suppliers

Viper Subsea · Prysmian. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
