# Wellhead cyclonic desander

Skid-mounted wellhead desander with a liner housing (tangential inlet, cone and bolted cover with the overflow outlet on top), dual isolation gate valves down to a 2:1-head sand accumulator, and a sand dump valve and elbow to a flanged sand outlet. It also has flush-water and depressuring connections, a pressure gauge, and a lifting frame with support beams, bracing and padeyes. The housing and accumulator walls follow UG-27 for the design pressure.

- **Standards:** ASME BPVC VIII-1, ASME B16.5, API 6A (flange class equivalent), DNV 2.7-1
- **Model size:** 1.73 × 1.65 × 7.33 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 3 to 4, Class 1500
- **P&ID tag:** V, DS, X, PDT, LT, XV
- **Page:** https://decktwin.com/components/desander

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "desander",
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
| `diameter` | `number (m)` | `0.6` | 0.3 to 1.2 |
| `height` | `number (m)` | `1.8` | 0.8 to 3.5 |
| `pressure` | `number (barg)` | `250` | 20 to 700 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `inletNps` | `number (NPS, in)` | `4` |  |
| `outletNps` | `number (NPS, in)` | `4` |  |
| `sandNps` | `number (NPS, in)` | `3` |  |
| `tag` | `string` | `"V-N230"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet (tangential) | -0.390, 6.262, 0.093 | -1, 0, 0 | 4" | 1500 |
| `outlet` | Overflow outlet | 0.000, 6.875, 0.000 | 0, 1, 0 | 4" | 1500 |
| `sand` | Sand dump | 0.464, 0.461, 0.000 | 1, 0, 0 | 3" | 1500 |

## P&ID

A cyclone (short cylinder over an inverted cone) with a tangential inlet on the side and the overflow out of the top, the underflow dropping through two isolation valves into a sand accumulator vessel below that is dumped periodically.

tag V · tag DS · tag X · ISA PDT · ISA LT · ISA XV · ISO 10628-2 / PIP PIC001 (cyclone)

A cone over an accumulator on a well stream = desander. Produced-water hydrocyclones are horizontal multi-liner vessels without the accumulator. ISA codes here: LT = sand; XV = dump.

Desander datasheet (ASME VIII-1; API 6A-class end connections) fields and the props they set:

| Field | Prop |
| --- | --- |
| Liner housing diameter | `diameter` |
| Height | `height` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet size | `inletNps` |
| Outlet size | `outletNps` |
| Sand dump size | `sandNps` |
| Tag number | `tag` |

## Questions

### What is a wellhead desander?

A wellhead desander removes produced sand from the well stream right after the wellhead, before it reaches the choke, flowlines and separators. Sand erodes valves, chokes and pipework and settles in vessels. Wellhead desanders are used as a temporary tool during well testing, clean-up and workover, and as permanent units on sandy wells.

### How does a cyclonic desander work?

The well fluid enters the liner housing tangentially and spins. The heavy sand is thrown to the wall and falls through the cone into the accumulator below. The cleaned gas and liquid leave through the overflow outlet on top. The sand is dumped from the accumulator in batches through the dual isolation valves and the sand dump valve, using the flush-water connection.

### Who makes the Mozley wellhead desander?

MOZLEY is a hydrocyclone desander line now sold by SLB as the MOZLEY Wellhead Desander, with silicon nitride ceramic liners. The brand comes from Richard Mozley Ltd of Redruth, Cornwall. NOV, Expro and Hunting also make wellhead desanders. This model is generic, not any maker's CAD.

### How do I size the model?

Set `pressure` and `rating` to the wellhead design pressure, `inletNps` and `outletNps` to the flowline, and `diameter` and `height` to the accumulator. The walls are sized to ASME VIII UG-27. For removing oil from produced water, use a [de-oiling hydrocyclone package](https://decktwin.com/components/hydrocyclone-package) instead.

## Typical suppliers

NOV · Expro · Hunting · SLB (Mozley). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
