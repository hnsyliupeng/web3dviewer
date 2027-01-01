# Threaded flange

ASME B16.5 threaded (screwed) flange with an ASME B1.20.1 NPT taper thread through the hub (14, 11.5 or 8 threads per inch by size, 1:16 taper) with the B16.5 hub-end counterbore from Class 300 up (a 45° entry chamfer in Class 150). The pipe is made up wrench-tight to the B1.20.1 engagement, so a few threads and the vanish threads show at the hub end; optional seal weld. The marking is stamped on the rim. RF / FF / RTJ facing, real bolt holes. Where B16.5 has no threaded flange (Class 1500 above NPS 2-1/2, Class 2500 above NPS 12), the next lower class that has one is used.

- **Standards:** ASME B16.5, ASME B1.20.1, ASME B31.3
- **Model size:** 0.18 × 0.17 × 0.17 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 300
- **P&ID tag:** THD, SCRD
- **Page:** https://decktwin.com/components/threaded-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "threaded-flange",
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
| `nps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `facing` | `"RF" \| "FF" \| "RTJ"` | `"RF"` |  |
| `schedule` | `"40" \| "80" \| "160" \| "XXS"` | `"80"` |  |
| `stub` | `number (m)` | `0.15` | 0 to 0.6 |
| `sealWeld` | `boolean` | `false` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Flange face | 0.000, 0.000, 0.000 | -1, 0, 0 | 2" | 300 |

## P&ID

In section: a flange with a short hub and thread marks (zig-zag) in the bore where the pipe screws in, sometimes with a seal weld. On P&IDs a short bar, usually on utility or small-bore lines.

tag THD · tag SCRD · ASME B16.5 flange types drawn in half-section (GA / isometric detail convention); on P&IDs every flange is a short bar; ASME B1.20.1 NPT

Zig-zag thread lines in the bore identify it. Most offshore hydrocarbon piping classes do not allow threaded joints; expect it on utility water or air.

Piping class / flange bill of materials (ASME B16.5, B1.20.1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Facing | `facing` |
| Pipe schedule | `schedule` |
| Seal weld | `sealWeld` |
| Tag number | `tag` |

## Questions

### What is a threaded flange?

A threaded (screwed) flange is an ASME B16.5 flange with a tapered NPT female thread through its hub, cut to ASME B1.20.1. The threaded pipe end screws into the hub, so the flange goes on without welding, and its face bolts to any B16.5 flange of the same size and class. The thread tapers 1:16, with 14 threads per inch at NPS 1/2 and 3/4, 11.5 at NPS 1 to 2 and 8 from NPS 2-1/2 up. Set `nps`, `rating` and `facing` to change the flange.

### Where are threaded flanges used?

Mostly on small-bore lines: utility air and water, instrument connections, galvanised pipe, and places where hot work is not wanted. ASME B31.3 says threaded joints should be avoided where crevice corrosion, severe erosion or cyclic loading may occur, and does not allow them in severe cyclic conditions. Many company specifications also limit them by size and fluid. In hydrocarbon service the joint is often seal-welded (`sealWeld`); no thread compound may be used on a joint that will be seal-welded.

### Threaded, slip-on or socket-weld flange?

A [slip-on flange](https://decktwin.com/components/slip-on-flange) slides over the pipe and is fillet-welded inside and out. A [socket-weld flange](https://decktwin.com/components/socket-weld-flange) takes the pipe into a socket against a shoulder, with one outside fillet weld, and is made in small sizes only. A threaded flange needs no weld, but the thread is a leak path and a weak point under bending and vibration. For cyclic or high-hazard service a [weld-neck flange](https://decktwin.com/components/weld-neck-flange) is the usual choice.

### Flanged or threaded connection?

A threaded connection screws pipe and fittings together directly, with tape or sealant on the thread. It is cheap and quick in small sizes, but a run of screwed pipe needs a union to come apart. A flanged connection is a bolted joint with a gasket between two flange faces. It works in any size and class and can be broken and remade without turning the pipe. A threaded flange is both: it screws onto the pipe and bolts to the next flange. See the [flanged joint](https://decktwin.com/components/flanged-joint) and the threaded [small-bore fittings](https://decktwin.com/components/small-bore-fitting).

## Typical suppliers

All Metals & Forge Group. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
