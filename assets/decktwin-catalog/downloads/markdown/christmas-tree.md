# Christmas tree (surface, API 6A)

Surface wellhead and christmas tree on a conductor. The wellhead has a casing head, a tubing head spool with annulus valves and SCSSV control-line exit, and a tubing-head adapter. The tree has a manual lower master, a hydraulic SSV upper master with a heat-sensitive lock-open (fusible) device, a studded cross, a swab valve and a tree cap with EUE lift thread, needle valve and gauge. Spools carry secondary-seal test ports and lockdown screws. The production wing carries a hydraulic wing valve, a flow tee with THP gauge and an angle choke whose outlet turns into a B16.5 flowline flange, and the kill wing has a manual valve and crossover. API 6B/6BX flanges and gate lengths scale with pressure rating and bore. `cutaway` removes the quarter facing the viewer from the wellhead and the vertical run of the tree to show what is inside.

- **Standards:** API 6A, API 6B / 6BX, API 14D (SSV), ASME B16.5
- **Model size:** 2.28 × 1.40 × 4.16 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 4, Class 1500
- **P&ID tag:** XT, W, WH, SSV, USV, SCSSV, XV, PT, TT
- **Page:** https://decktwin.com/components/christmas-tree

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "christmas-tree",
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
| `pressureRating` | `5000 \| 10000` | `5000` |  |
| `bore` | `2.0625 \| 2.5625 \| 3.125 \| 4.0625` | `3.125` |  |
| `wellType` | `"producer" \| "gas" \| "injector"` | `"producer"` |  |
| `wellheadHeight` | `number (m)` | `1.1` | 0.5 to 2 |
| `flowlineNps` | `number (NPS, in)` | `4` |  |
| `flowlineRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `choke` | `number` | `0.5` | 0 to 1 |
| `cutaway` | `boolean` | `false` |  |
| `tag` | `string` | `"XT-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `production` | Production outlet | 1.431, 1.931, 0.000 | 1, 0, 0 | 4" | 1500 |
| `kill` | Kill wing | -0.736, 2.485, 0.000 | -1, 0, 0 | 2" | 1500 |

## P&ID

A vertical run of valves above the wellhead: lower master (manual), upper master (SSV, with an actuator box), a cross with the production wing valve (often actuated) and the choke (bow-tie with a diagonal arrow) on the side, and the swab valve and tree cap on top. The SCSSV is shown below the wellhead as a valve with a control-line note.

tag XT · tag W · tag WH · ISA SSV · ISA USV · ISA SCSSV · ISA XV · ISA PT · ISA TT · ISO 10628-2 / PIP PIC001 valves; API 6A / API RP 14C wellhead conventions

A single vertical valve stack with a side wing and choke is a tree; a stack of boxes with rams is a BOP; a stack of spools with only annulus outlets is the wellhead housing. Injector trees have the wing on the injection line with the flow arrow into the well. ISA codes here: XV = wing.

Wellhead and christmas tree datasheet (API 6A: PSL, PR, temperature and material class) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated working pressure | `pressureRating` |
| Tree bore | `bore` |
| Well type | `wellType` |
| Flowline size | `flowlineNps` |
| Flowline flange rating | `flowlineRating` |
| Tag number | `tag` |

## Questions

### What closes the well on a shutdown?

The surface safety valve on the tree closes when the wellhead control panel vents the hydraulic pressure. [API RP 14C](https://decktwin.com/standards/api-14c) is the recommended practice for which safety devices an offshore production facility needs.

### What does the cutaway show?

Each casing string hangs in the bowl of its own spool. Slip-type hangers sit on a 45° load shoulder with a packoff on top, and the string above runs into the next spool through a pair of secondary seals. The tubing hanger lands in the tubing head, seals into the adapter with an extended neck and has a thread for a back-pressure valve in its bore. The SCSSV control line runs up the A annulus, through the hanger and out of the tubing head. In the tree you can see the slab gate and seats inside the lower master valve, the SSV (upper master) and the swab valve. Both masters are open and the swab is closed, as in normal production. The strings are API 5CT sizes: 9-5/8" production casing, 13-3/8" surface casing for a two-spool wellhead, and 20", 13-3/8" and 9-5/8" for three spools. The hydraulic control tubing is left out of the cutaway so it does not cross the section.

## Typical suppliers

SLB (Cameron) · Weatherford · Baker Hughes (Vetco Gray) · Sentry Wellhead Systems. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
