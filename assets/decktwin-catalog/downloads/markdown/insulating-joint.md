# Insulating joint

Electrical isolation for cathodically protected pipelines. Monolithic: a weld-in joint of two forged hubs locked over insulating rings, with the exposed filler band, an internal lining, epoxy coating, CP test terminals each side, a red / white warning band, a tag plate and bevelled pups. Gasket kit: a weld-neck flanged joint with a full-face G10 Type E gasket, full-length insulating sleeves in the bolt holes, G10 washers, steel washers and nuts both sides. Ports are the pup weld ends.

- **Standards:** ISO 15589-1, NACE SP0286, ASME B16.5, ASME B31.4 / B31.8
- **Model size:** 1.02 × 0.32 × 0.27 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6
- **P&ID tag:** IJ, IK
- **Page:** https://decktwin.com/components/insulating-joint

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "insulating-joint",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `variant` | `"monolithic" \| "gasket-kit"` | `"monolithic"` |  |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `stub` | `number (m)` | `0.25` | 0.05 to 1 |
| `tag` | `string` | `"IJ-001"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Weld end A | -0.512, 0.000, 0.000 | -1, 0, 0 | 6" |  |
| `B` | Weld end B | 0.512, 0.000, 0.000 | 1, 0, 0 | 6" |  |

## P&ID

Two heavy bars across the line with a gap and a zig-zag or hatch between them, labelled IJ or IK (insulating kit), at the boundary between a cathodically protected pipeline and topsides or plant piping.

tag IJ · tag IK · ISO 10628-2 / PIP PIC001 / pipeline cathodic protection convention

Found where a pipeline or riser meets the plant. Plain double bars are an ordinary flanged joint; a monolithic IJ is a weld-in item, an insulating gasket kit is a flange pair with an IK note.

Insulating joint datasheet (ISO 15589-1, NACE SP0286) fields and the props they set:

| Field | Prop |
| --- | --- |
| Variant | `variant` |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Pipe schedule | `schedule` |
| Tag number | `tag` |

## Typical suppliers

GPT Industries (Pikotek) · Barlow (IMAC Systems). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
