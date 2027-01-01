# Safety shower and eyewash

Combination emergency shower and eyewash in safety green. The column stands on a floor flange with a flanged potable-water inlet. It carries a stay-open shower valve with a triangular pull rod, a perforated shower head, an eyewash bowl with twin capped heads and push flag, a foot treadle, a flow switch, a green alarm lamp and an ISO 7010 E012 sign. `headHeight` is limited to the ANSI Z358.1 range.

- **Standards:** ANSI Z358.1, EN 15154-1, EN 15154-2, ISO 7010
- **Model size:** 0.57 × 0.86 × 2.86 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1-1/4, Class 150
- **P&ID tag:** SS, EW, SSEW
- **Page:** https://decktwin.com/components/safety-shower

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "safety-shower",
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
| `nps` | `number (NPS, in)` | `1.25` |  |
| `headHeight` | `number (m)` | `2.2` | 2.08 to 2.44 |
| `foot` | `boolean` | `true` |  |
| `alarm` | `boolean` | `true` |  |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"SS-9001"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Potable water inlet | -0.300, 0.350, 0.000 | -1, 0, 0 | 1-1/4" | 150 |

## P&ID

On layouts: a shower head (dome) on a pipe with spray lines and an eyewash bowl, or a box marked SS / EW with the ISO 7010 green sign; on utility P&IDs a small potable-water branch ending in an SS tag.

tag SS · tag EW · tag SSEW · Layout plan convention; ISO 7010 sign; ANSI Z358.1

Placed near chemical injection, battery rooms and laboratories. A box marked EW alone is a standalone eyewash.

Emergency shower and eyewash datasheet (ANSI Z358.1 / EN 15154) fields and the props they set:

| Field | Prop |
| --- | --- |
| Inlet size | `nps` |
| Shower head height | `headHeight` |
| Foot treadle | `foot` |
| Flow alarm | `alarm` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Typical suppliers

Hughes Safety Showers · Bradley. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
