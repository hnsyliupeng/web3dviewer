# Escape route and muster sign

Escape-route signage to ISO 7010: emergency exit E001 (left hand) or E002 (right hand) with a supplementary direction arrow, or evacuation assembly point E007 (square, larger), each over a legend band. lighting internal gives an aluminium Ex sign box with a lit polycarbonate face, status LED, gland and cable; photoluminescent gives a riveted 2 mm aluminium plate with a glow-in-the-dark face. On a galvanised post or wall rails, with tag bracket.

- **Standards:** ISO 7010, ISO 3864-1, ISO 16069, EN 1838
- **Model size:** 0.42 × 0.26 × 2.38 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/escape-sign

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "escape-sign",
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
| `symbol` | `"E001" \| "E002" \| "E007"` | `"E002"` |  |
| `arrow` | `"left" \| "right" \| "up" \| "down" \| "none"` | `"right"` |  |
| `lighting` | `"internal" \| "photoluminescent"` | `"internal"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `2.2` | 1 to 4 |
| `legend` | `string` | `"EXIT"` |  |
| `lit` | `boolean` | `true` |  |
| `tag` | `string` | `"ES-0101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On escape route plans: a small sign rectangle showing the ISO 7010 emergency exit or assembly point symbol with a direction arrow, at each change of direction along the escape route; route arrows drawn along the walkways.

ISO 7010 / ISO 3864-1 (safety signs), escape plan convention

Only on escape and safety plans. Muster / assembly points use the square E007-type sign; exits use the rectangular sign with an arrow.

Safety sign schedule (ISO 7010, ISO 3864-1, ISO 16069) fields and the props they set:

| Field | Prop |
| --- | --- |
| Sign symbol | `symbol` |
| Direction arrow | `arrow` |
| Lighting | `lighting` |
| Mounting | `mount` |
| Mounting height | `height` |
| Legend | `legend` |
| Tag number | `tag` |

## Typical suppliers

Eaton (CEAG) · Hazatex · DENIOS. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
