# Branch outlet (olet)

MSS SP-97 integrally reinforced branch outlets on a run pipe stub. Weldolet (butt-weld outlet with a flared bore), Sockolet (B16.11 socket and pipe stop), Thredolet (NPT female outlet), Nipolet (integral XS nipple, plain or male-threaded end), Elbolet (on a B16.9 LR elbow, outlet on the axis of one leg for thermowells) and Latrolet (45° lateral); the type names are used generically. The base is contoured to the run along the true intersection curve and finished with a fillet weld cap. The run is cut along the bore, so the branch opens into the run bore. Height, base OD and bore come from the SP-97 tables; `kind` selects the type.

- **Standards:** MSS SP-97, ASME B16.11, ASME B1.20.1, ASME B16.9, ASME B16.25, ASME B31.3
- **Model size:** 0.61 × 0.22 × 0.26 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 2 to 8
- **P&ID tag:** WOL, SOL, TOL, NOL, EOL, LOL
- **Page:** https://decktwin.com/components/olet

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "olet",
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
| `kind` | `"weldolet" \| "sockolet" \| "threadolet" \| "nipolet" \| "elbolet" \| "latrolet"` | `"weldolet"` |  |
| `runNps` | `number (NPS, in)` | `8` |  |
| `nps` | `number (NPS, in)` | `2` |  |
| `runSchedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"STD"` |  |
| `schedule` | `"STD" \| "XS" \| "80" \| "160"` | `"STD"` |  |
| `pressureClass` | `3000 \| 6000` | `3000` |  |
| `end` | `"weld" \| "socket" \| "thread"` | `"weld"` |  |
| `nipple` | `number (m)` | `0.09` | 0.03 to 0.2 |
| `runLength` | `number (m)` | `0` | 0 to 1.5 |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `run` | Run end A | -0.307, 0.000, 0.000 | -1, 0, 0 | 8" |  |
| `run-b` | Run end B | 0.307, 0.000, 0.000 | 1, 0, 0 | 8" |  |
| `branch` | Branch outlet | 0.000, 0.148, 0.000 | 0, 1, 0 | 2" |  |

## P&ID

On P&IDs a branch is a line meeting another line with a dot (like a tee); on isometrics a branch outlet is a small saddle-shaped boss on the run pipe with the branch rising from it, noted WOL, SOL, TOL, NOL, EOL or LOL.

tag WOL · tag SOL · tag TOL · tag NOL · tag EOL · tag LOL · ISO 10628-2 branch connection / MSS SP-97 (isometric detail)

P&IDs do not distinguish an olet from a tee: the piping class branch table decides (small branches off large runs are olets). Instrument connections and vents and drains are usually olets.

Piping class branch table / bill of materials (MSS SP-97) fields and the props they set:

| Field | Prop |
| --- | --- |
| Olet type | `kind` |
| Run size | `runNps` |
| Branch size | `nps` |
| Run schedule | `runSchedule` |
| Branch schedule | `schedule` |
| Pressure class | `pressureClass` |
| Branch end | `end` |

## Typical suppliers

Bonney Forge. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
