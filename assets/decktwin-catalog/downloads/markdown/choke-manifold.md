# Choke & kill manifold

Skid-mounted drilling choke manifold to API 16C with API 6A 6BX ring-joint connections. A 4-1/16" inlet passes through two gate valves into a studded-cross header with one branch per choke, plus a full-bore bypass with a target block. Chokes are hydraulic remote chokes with rotary actuators and hoses to a panel junction plate, or manual adjustable chokes with handwheels, with a gate valve each side of every choke. A buffer chamber with gauge and drain leads to two isolated 4-1/16" 5K outlets to the mud-gas separator and the shakers. Ports sit on the API faces, and their `rating` is the nearest ASME B16.5 class (10K/15K report 2500, 5K reports 1500).

- **Standards:** API 16C, API 6A, API RP 53 / API S53
- **Model size:** 3.77 × 5.11 × 2.33 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 4, Class 1500 to 2500
- **P&ID tag:** HCV, PV, PI, PT
- **Page:** https://decktwin.com/components/choke-manifold

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "choke-manifold",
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
| `psi` | `5000 \| 10000 \| 15000` | `10000` |  |
| `bore` | `2.0625 \| 3.0625 \| 4.0625` | `3.0625` |  |
| `remoteChokes` | `number` | `2` | 0 to 3 |
| `manualChokes` | `number` | `1` | 0 to 3 |
| `color` | `string` | `"#c25b28"` |  |
| `tag` | `string` | `"CM-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet (choke line) | -1.677, 1.804, -0.425 | -1, 0, 0 | 4" | 2500 |
| `outlet-1` | Outlet to mud-gas separator | 0.822, 0.608, 2.554 | 0, 0, 1 | 4" | 1500 |
| `outlet-2` | Outlet to shakers | 0.822, 0.608, -2.554 | 0, 0, -1 | 4" | 1500 |

## P&ID

From the BOP choke line: two gate valves into a cross or header, then parallel branches each with a gate valve and a choke (bow-tie with a diagonal arrow), rejoining to the mud-gas separator or flare; a straight-through bleed line in the middle on many manifolds.

ISA HCV · ISA PV · ISA PI · ISA PT · API 16C / API RP 53 well-control schematic, ISO 10628-2 valves

Production chokes on a tree are single valves; a choke manifold has several parallel choke branches with block valves. Only on well-control schematics.

Choke and kill manifold datasheet (API 16C) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated working pressure | `psi` |
| Bore | `bore` |
| Remote (hydraulic) chokes | `remoteChokes` |
| Manual chokes | `manualChokes` |
| Tag number | `tag` |

## Questions

### What is a choke manifold?

A choke manifold is an arrangement of valves and adjustable chokes used in drilling well control. When the BOP is closed on a kick, returns from the well flow through the choke line to this manifold. The chokes hold back pressure on the well while the kick is circulated out, and the flow goes on to the mud-gas separator or the shakers. API 16C covers the equipment.

### What are choke and kill lines?

They are the high-pressure lines that connect the [BOP stack](https://decktwin.com/components/bop-stack) to the surface well control equipment. Both tie into side outlets on the stack, each behind its own valves. The [choke and kill lines](https://decktwin.com/components/choke-and-kill-manifold) component models that end: the drilling spool, the HCR valves and the lines. The choke line carries returns from the well to the choke manifold. The kill line lets heavy mud or other fluid be pumped into the well from the [mud pumps](https://decktwin.com/components/mud-pump) or the [cement unit](https://decktwin.com/components/cement-unit).

### What is a choke and kill connector?

On floating rigs with a subsea BOP, the choke and kill lines run up the outside of the drilling riser as auxiliary lines. Each riser joint has choke and kill connectors (stab-in couplings) that seal the lines together as the joints are made up, and the lines connect to the BOP at the lower marine riser package. The connector is a riser and BOP part; it is not part of this manifold model. For a surface stack, the [choke and kill lines](https://decktwin.com/components/choke-and-kill-manifold) component shows the flange, clamp hub and hammer union connections.

### How do I set up the model?

Set `psi` for the working pressure, `bore` for the branch size, and `remoteChokes` and `manualChokes` for the number of each choke type. Each choke has a gate valve on both sides, and there is a full-bore bypass.

## Typical suppliers

NOV. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
