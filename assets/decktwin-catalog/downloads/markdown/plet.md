# Pipeline end termination (PLET)

Subsea PLET with a skirted mudmat with stiffeners and padeyes, a tubular protection frame with sloped (overtrawlable) ends, rigging padeyes, ROV grab bars, anodes and an ROV-readable nameplate. A pipeline stub with a tie-in flange leads to an ROV-operated trunnion ball valve (gearbox and class-4 bucket facing the ROV side), then to a vertical jumper hub inside an alignment funnel or a horizontal hub on a connector receiver (`hubOrientation`), with an optional hub protection cap. The item sits on its mudmat with y = 0 at the seabed, and the skirts penetrate below it. The hub port has no flange rating because it is a clamp/collet hub face.

- **Standards:** API 17P, API 17D, API 17R, DNV-ST-F101, DNV-RP-B401
- **Model size:** 6.42 × 3.73 × 3.09 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 12, Class 1500
- **P&ID tag:** PLET
- **Page:** https://decktwin.com/components/plet

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "plet",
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
| `nps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `hubOrientation` | `"vertical" \| "horizontal"` | `"vertical"` |  |
| `hubCap` | `boolean` | `false` |  |
| `tag` | `string` | `"PLET-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `pipeline` | Pipeline (tie-in flange) | -3.371, 1.012, 0.000 | -1, 0, 0 | 12" | 1500 |
| `hub` | Jumper hub | 2.071, 2.262, 0.000 | 0, 1, 0 | 12" |  |

## P&ID

On subsea P&IDs: the pipeline ending at a structure (dashed boundary) with an isolation valve and a connection hub (clamp or collet connector, drawn as a pair of thick bars or a hub outline) for the spool or jumper; on field layouts a small rectangle at the pipeline end.

tag PLET · Subsea field layout / subsea P&ID convention (API 17P)

Several valved hubs on a short header make it a PLEM (plem). Topsides pig traps and risers are separate items.

Subsea structure datasheet (API 17P / API 17D) fields and the props they set:

| Field | Prop |
| --- | --- |
| Pipeline size | `nps` |
| Flange rating | `rating` |
| Hub orientation | `hubOrientation` |
| Hub cap | `hubCap` |
| Tag number | `tag` |

## Questions

### What is a pipeline end termination (PLET)?

A PLET is a subsea structure welded to the end of a pipeline. It gives the pipeline a connection point on the seabed, so a jumper or spool can later tie it in to a tree, manifold or another line. It usually has an isolation valve, a connector hub and a mudmat to stand on the seabed, and it is often installed with the pipeline as it is laid.

### PLET or PLEM?

A PLET terminates a single pipeline at one hub. A pipeline end manifold ([PLEM](https://decktwin.com/components/plem)) has several hubs and valves, so it can join more than one line or flowline to the pipeline. Larger gathering points use a [subsea manifold](https://decktwin.com/components/subsea-manifold).

### How is a PLET connected?

An ROV or a diver guides a jumper onto the hub, and a clamp or collet connector locks it. The ROV also opens and closes the ball valve through its bucket. Set `hubOrientation` to `vertical` or `horizontal` for the connector type, and `hubCap` for a protection cap. API 17P covers subsea structures such as PLETs.

### How do I size the model?

Set `nps` for the pipeline size and `rating` for the class. The model stands on its mudmat with y = 0 at the seabed. Oil States and Turcomp are typical suppliers; the geometry is generic, not vendor CAD.

## Typical suppliers

Oil States · Turcomp. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
