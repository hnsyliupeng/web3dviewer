# Drilling mud pump

Horizontal single-acting triplex (or 4 to 6 cylinder) mud pump on an oilfield skid, sized on a 14" stroke, 2200 hp class unit. It measures 5.5 m over skids, with a discharge centreline of 1.25 m, a 10" class 150 suction manifold and a 5" 10K discharge through a strainer cross. Forged fluid-end modules have hammer-lug valve and cylinder-head covers and liner retainers, with pony rods that stroke when `running`, a liner-wash header and a drip pan. A bladder pulsation dampener and reset relief valve sit on the cross. Two top-mounted AC motors drive each end of the pinion shaft by banded V-belts behind mesh guards or by enclosed gear cases (`drive`).

- **Standards:** API 7K, API 6A, ASME B16.5, ISO 14120
- **Model size:** 5.54 × 3.13 × 3.53 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 3 to 10, Class 150 to 2500
- **P&ID tag:** MP, P
- **Page:** https://decktwin.com/components/mud-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "mud-pump",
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
| `cylinders` | `number` | `3` | 3 to 6 |
| `kw` | `number (kW)` | `860` | 450 to 1200 |
| `drive` | `"belt" \| "gear"` | `"belt"` |  |
| `suctionNps` | `number (NPS, in)` | `10` |  |
| `dischargeNps` | `number (NPS, in)` | `5` |  |
| `color` | `string` | `"#35608c"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"P-3101A"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 2.100, 0.505, -1.390 | 0, 0, -1 | 10" | 150 |
| `discharge` | Discharge | 1.830, 1.251, 1.650 | 0, 0, 1 | 5" | 2500 |
| `relief` | Relief valve outlet | 1.420, 1.671, 1.560 | 0, 0, 1 | 3" | 150 |

## P&ID

Reciprocating pump symbol (circle with a piston and crank) on the mud system flow sheet, with a pulsation dampener (small dome) on the discharge going to the standpipe manifold and suction from the mud tanks; usually two or three pumps in parallel.

tag MP · tag P · ISO 10628-2 / PIP PIC001 (reciprocating pump) / API 7K mud system

The dampener dome and the mud / standpipe service distinguish it from a process plunger pump (reciprocating-pump). Only on drilling flow sheets.

Mud pump datasheet (API 7K) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of cylinders | `cylinders` |
| Input power | `kw` |
| Drive type | `drive` |
| Suction size | `suctionNps` |
| Discharge size | `dischargeNps` |
| Tag number | `tag` |

## Questions

### What is a mud pump?

A mud pump is a large reciprocating pump that circulates drilling fluid (mud) down the drill string, out of the bit and back up the annulus to the surface. It must deliver high flow at high pressure, so most rigs use two or three single-acting triplex pumps. This model is a triplex (or 4 to 6 cylinder) pump set by `cylinders`.

### What is on a mud pump skid?

The skid carries the power end, the fluid end with its liners, pistons and valves, and the drive motors. This model has two AC motors on top, belt or gear drive (`drive`), a suction manifold, a discharge strainer cross with a pulsation dampener and a reset relief valve, a liner-wash header and a drip pan. The skid lets the whole pump be moved and set on the rig as one unit.

### Where does the mud go?

The pump draws mud from the [mud tanks](https://decktwin.com/components/mud-tank) and sends it up the standpipe to the [drilling derrick](https://decktwin.com/components/drilling-derrick). Returning mud passes over the [shale shakers](https://decktwin.com/components/shale-shaker) to remove cuttings. In well control the pumps can also feed the kill line through the [choke and kill manifold](https://decktwin.com/components/choke-manifold).

## Typical suppliers

NOV · HMH · Bentec. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
