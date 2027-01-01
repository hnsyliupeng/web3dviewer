# Lap-joint flange and stub end

Loose ASME B16.5 lap-joint backing flange on a stainless stub end. The flange is flat with a radiused bore edge so it clears the stub-end fillet and turns freely to line up the bolt holes. The stub end is B16.9 long pattern or MSS SP-43 short pattern, with its lap diameter matched to the raised face. The serrated lap face is the gasket face (port A). An optional pipe can be butt-welded on.

- **Standards:** ASME B16.5, ASME B16.9, MSS SP-43, ASME B16.25
- **Model size:** 0.20 × 0.28 × 0.28 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 6, Class 150
- **P&ID tag:** LJ
- **Page:** https://decktwin.com/components/lap-joint-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "lap-joint-flange",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `schedule` | `"5S" \| "10S" \| "40S" \| "80S" \| "40" \| "80"` | `"10S"` |  |
| `pattern` | `"long" \| "short"` | `"long"` |  |
| `stub` | `number (m)` | `0` | 0 to 1 |
| `backing` | `"carbon" \| "galvanised"` | `"carbon"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Lap face | 0.000, 0.000, 0.000 | -1, 0, 0 | 6" | 150 |

## P&ID

In section: a stub end (pipe with a flared lap at the face) with a loose backing flange sitting behind the lap, not welded to the pipe. On P&IDs a short bar like any flange.

tag LJ · ASME B16.5 flange types drawn in half-section (GA / isometric detail convention); on P&IDs every flange is a short bar; MSS SP-43 stub end

The loose ring behind a lap identifies it. Used on stainless or alloy lines where the backing flange can be carbon steel, and where bolt holes must be lined up after welding.

Piping class / flange bill of materials (ASME B16.5, MSS SP-43) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Stub-end schedule | `schedule` |
| Stub-end pattern | `pattern` |
| Backing flange material | `backing` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
