# Pipeline end manifold (PLEM)

Subsea PLEM on a skirted mudmat with stiffeners and padeyes, inside an overtrawlable tubular protection frame with sloped corner and side posts, rigging padeyes, ROV grab bars, anodes and an ROV-readable nameplate. A pipeline tie-in flange leads through an ROV-operated trunnion ball valve into a full-bore header with a transmitter, which runs straight through a second valve to an end hub. Forged tees on the header feed `hubs` − 1 side branches, each with its own ROV-operated ball valve (bucket facing up) and hub. All hubs face up inside soft-landing funnels or out on connector receivers (`hubOrientation`), with optional protection caps. y = 0 is the seabed, and hub ports carry no flange rating because they are clamp/collet hub faces.

- **Standards:** API 17P, API 17D, API 17R, DNV-ST-F101, DNV-RP-B401, ASME B16.5
- **Model size:** 8.52 × 7.44 × 3.15 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 8 to 12, Class 1500
- **P&ID tag:** PLEM
- **Page:** https://decktwin.com/components/plem

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "plem",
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
| `branchNps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `hubs` | `number` | `3` | 2 to 4 |
| `hubOrientation` | `"vertical" \| "horizontal"` | `"vertical"` |  |
| `hubCap` | `boolean` | `false` |  |
| `tag` | `string` | `"PLEM-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `pipeline` | Pipeline (tie-in flange) | -4.416, 1.012, 0.000 | -1, 0, 0 | 12" | 1500 |
| `hub-1` | Header end hub | 2.470, 2.219, 0.000 | 0, 1, 0 | 12" |  |
| `hub-2` | Branch hub 2 | -1.324, 2.219, 2.116 | 0, 1, 0 | 8" |  |
| `hub-3` | Branch hub 3 | -0.224, 2.219, -2.116 | 0, 1, 0 | 8" |  |

## P&ID

On subsea P&IDs: the pipeline entering a structure (dashed boundary) through an isolation valve into a short header, with two or more branches each carrying its own valve and ending at a connection hub (clamp or collet connector, drawn as a pair of thick bars) for a jumper or spool; on field layouts a rectangle at the pipeline end with several jumpers leaving it.

tag PLEM · Subsea field layout / subsea P&ID convention (API 17P)

One valve and one hub at the pipeline end is a PLET. Many well slots feeding production and test headers is a subsea manifold. Valves are ROV-operated, so no actuator symbol is drawn unless the valves are hydraulically actuated.

Subsea structure datasheet (API 17P / API 17D) fields and the props they set:

| Field | Prop |
| --- | --- |
| Pipeline size | `nps` |
| Branch size | `branchNps` |
| Flange rating | `rating` |
| Number of hubs | `hubs` |
| Hub orientation | `hubOrientation` |
| Hub caps | `hubCap` |
| Tag number | `tag` |

## Questions

### What is a PLEM?

A PLEM, or pipeline end manifold, is a subsea structure at the end of a pipeline that splits the flow into two or more routes. Each route has its own isolation valve and a hub where a jumper or spool connects, so one pipeline can tie in to several places. It sits on the seabed on a mudmat.

### What does PLEM stand for?

Pipeline end manifold. It is the manifold at the end of a subsea pipeline. This model has a pipeline tie-in flange and isolation valve, a header that runs straight through to an end hub, and `hubs` − 1 valved side branches. It sits on a skirted mudmat inside an overtrawlable frame, the valves are ROV-operated, and y = 0 is the seabed.

### PLEM, PLET or subsea manifold?

A [PLET](https://decktwin.com/components/plet) terminates a pipeline with one valve and one hub. A PLEM adds a short header with two or more valved hubs, so one pipeline can tie in to several structures. A [subsea manifold](https://decktwin.com/components/subsea-manifold) works the other way round: it gathers production from several wells into headers and sends it to the host through the flowlines.

### Where is a PLEM used?

In new construction, where a pipeline ends and has to be jumpered to more than one place: for example an FPSO, a refinery and holding tanks, a future tie-in, or a loop back for round-trip pigging. Jumpers or spools land on the hubs, and each branch valve lets one route be isolated while the others flow. Set `hubs` for the number of tie-ins and `branchNps` for the branch size.

### What is the model?

A parametric three.js / React Three Fiber component. It is generic geometry sized to public standards: ASME B16.5 flanges, B16.10 ball valve lengths and B36.10 pipe. It is not vendor CAD, and there is no DWG or STEP download. View and adjust it on this page, or add it to a plant.json. The source is in the higher plans. TechnipFMC, Baker Hughes and Oil States are among the companies that supply PLEMs.

## Typical suppliers

TechnipFMC · Baker Hughes · Oil States. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
