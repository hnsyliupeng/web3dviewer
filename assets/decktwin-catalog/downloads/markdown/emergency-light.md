# Ex emergency luminaire

Hazardous-area emergency and escape-route luminaire with integral 3 h battery. style linear is a long LED fitting (GRP body, clear diffuser, stainless toggle clips, end caps with gland and stopping plug, green EM label, status LED and test switch) hung from two arms on a crossbar; length sets the body. style bulkhead is a cast oval bulkhead with gasketed glass dome and guard bars. lit switches the emissive lamp. On a stanchion or wall plate with cable and tag bracket.

- **Standards:** IEC 60079-7, IEC 60598-2-22, EN 1838, IEC 60079-0
- **Model size:** 0.95 × 0.30 × 2.68 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/emergency-light

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "emergency-light",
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
| `style` | `"linear" \| "bulkhead"` | `"linear"` |  |
| `mount` | `"wall" \| "pole"` | `"wall"` |  |
| `height` | `number (m)` | `2.6` | 1 to 6 |
| `length` | `number (m)` | `0.9` | 0.5 to 1.6 |
| `lit` | `boolean` | `true` |  |
| `tag` | `string` | `"EL-9301"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Lighting layout: the luminaire outline (a long rectangle for a linear fitting, a circle for a bulkhead) with a filled mark, a cross or E for the emergency / self-contained battery version and the duration (e.g. 3 h) beside it.

IEC 60617 luminaire / lighting layout convention (EN 1838)

The filled mark or E distinguishes emergency fittings from normal luminaires on the same drawing. Escape signs are drawn separately (escape-sign).

Emergency luminaire schedule (IEC 60598-2-22, EN 1838) fields and the props they set:

| Field | Prop |
| --- | --- |
| Style | `style` |
| Mounting | `mount` |
| Mounting height | `height` |
| Length | `length` |
| Tag number | `tag` |

## Typical suppliers

Eaton (CEAG). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
