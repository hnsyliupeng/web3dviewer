# Subsea Xmas tree (vertical or horizontal subsea christmas tree)

Subsea tree for a 5" x 2" well on an 18-3/4" wellhead, landed on a permanent guide base with four guideposts on a 6 ft radius. A hydraulic collet connector, clearly larger than the bore, locks the tree to the wellhead. With `treeType` vertical, the master and swab valves (PMV, PSV, AMV, ASV) are stacked in a valve block under a re-entry mandrel and tree cap. With `treeType` horizontal, the valves (PMV, PWV, AMV, AWV, XOV, AAV) sit on the side of a spool body with a full-bore top mandrel and debris cap. Every valve has a fail-safe hydraulic actuator whose override stem runs to a labelled ROV bucket on the front panel, which also carries hot stabs and paddle valves. The production wing runs through a retrievable `choke` module and a flowloop to the flowline hub, and a crossover loop links the annulus and production wings. The back carries the subsea control module on its mounting base, a flying-lead plate (MQC stab plate and wet-mate electrical receptacles) and the hydraulic tubing. `hubOrientation` gives horizontal hubs at the frame edge or upward hubs in landing funnels. The 4.2 x 3.5 m protection frame has guide funnels, lifting padeyes and anodes. The seabed is at y = 0. Hub ports carry no flange rating.

- **Standards:** API 17D, ISO 13628-4, API 17H (ROV interfaces), API 6A
- **Model size:** 5.30 × 4.82 × 5.48 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 5
- **P&ID tag:** XT, SXT, W, XV, PT, TT
- **Page:** https://decktwin.com/components/subsea-tree

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "subsea-tree",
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
| `treeType` | `"vertical" \| "horizontal"` | `"vertical"` |  |
| `productionNps` | `number (NPS, in)` | `5` |  |
| `annulusNps` | `number (NPS, in)` | `2` |  |
| `choke` | `boolean` | `true` |  |
| `hubOrientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `tag` | `string` | `"XT-S01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `production` | Production flowline hub | 2.500, 2.300, 0.000 | 1, 0, 0 | 5" |  |
| `annulus` | Annulus hub | -2.400, 2.300, 0.000 | -1, 0, 0 | 2" |  |

## P&ID

Same valve stack as a surface tree, but every valve is actuated (small actuator boxes), it sits inside a dashed subsea boundary above the seabed line, and an annulus line and SCSSV control line run alongside. Production master (PMV), production wing (PWV) and the subsea choke sit on the side outlet to the flowline or jumper.

tag XT · tag SXT · tag W · ISA XV · ISA PT · ISA TT · API 17D subsea P&ID convention, drawn like the surface tree (ISO 10628-2 valves)

A dashed subsea boundary, seabed line and all-actuated valves distinguish it from a surface christmas-tree. PMV / PWV / AMV / AWV are subsea valve tags, not ISA letter codes.

Subsea tree datasheet (API 17D / ISO 13628-4) fields and the props they set:

| Field | Prop |
| --- | --- |
| Production outlet size | `productionNps` |
| Annulus outlet size | `annulusNps` |
| Subsea choke | `choke` |
| Tag number | `tag` |

## Questions

### What is a subsea Xmas tree?

A subsea Xmas tree (subsea christmas tree, or XT) is the assembly of valves, a choke and connections installed on a wellhead at the seabed. It controls the flow from the well, gives access for intervention and shuts the well in when needed. The valves are hydraulically actuated from a subsea control module, with ROV overrides. Subsea Xmas trees are built to API 17D / ISO 13628-4.

### Vertical or horizontal subsea Xmas trees?

In a vertical tree, the default here, the master and swab valves sit in the vertical bore above the tubing hanger, which lands in the wellhead, and a tree cap closes the top. In a horizontal (spool) tree, set with `treeType`, the valves are on the side of the spool body and the tubing hanger lands inside the tree under an internal tree cap. That allows the tubing to be pulled without removing the tree, at the cost of a heavier tree.

### How does a tree connect to the rest of the field?

The production wing ends in a hub, and a jumper connects it to a subsea manifold or a PLET. Hydraulic and electrical controls arrive through the umbilical and its termination assembly.

### What makes up a subsea christmas tree system?

The tree is one part of a system. Below it are the wellhead it locks onto and the tubing hanger. On it are the tree cap, the choke module and the subsea control module. At the surface are the hydraulic power unit and the master control station, linked by the umbilical. Running tools install and retrieve each part. The main suppliers are OneSubsea (SLB), TechnipFMC and Baker Hughes. In the model `productionNps` and `annulusNps` set the hubs, and `choke` shows or hides the choke module.

## Typical suppliers

OneSubsea (SLB) · TechnipFMC · Baker Hughes. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
