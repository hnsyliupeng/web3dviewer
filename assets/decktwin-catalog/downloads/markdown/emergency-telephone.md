# Emergency telephone

Hazardous-area emergency telephone: Ex d cast body with bolted cover, handset on its hook with perforated ear and mouth caps, armoured stainless cord, keypad, red emergency call button, ringer grille, gland and stopping plug. enclosure hood puts it in a hollow GRP acoustic hood (tapered sides, foam lining, open front and bottom; about 790 × 740 × 560 mm) on a stanchion or wall; booth puts it in a floor-standing open-front acoustic booth with roof light; none mounts the telephone alone. Red call beacon flashes when ringing; ISO 7010 E004 sign.

- **Standards:** IEC 60079-1, IEC 60079-0, ISO 7010, EN 54-23
- **Model size:** 0.80 × 0.74 × 2.10 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/emergency-telephone

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "emergency-telephone",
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
| `enclosure` | `"hood" \| "booth" \| "none"` | `"hood"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `colour` | `"yellow" \| "red" \| "orange"` | `"yellow"` |  |
| `height` | `number (m)` | `1.5` | 1 to 1.8 |
| `beacon` | `boolean` | `true` |  |
| `ringing` | `boolean` | `true` |  |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"TEL-0201"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Telecom or escape layout: a telephone symbol (box with a handset) at the phone position, labelled EMERGENCY or with its extension; booths and acoustic hoods noted.

Telecom layout convention; ISO 7010 sign

Only on telecom and escape layouts. A box with only a push-button is a manual call point.

Telephone station datasheet (IEC 60079-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Enclosure | `enclosure` |
| Mounting | `mount` |
| Colour | `colour` |
| Mounting height | `height` |
| Ringing beacon | `beacon` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Typical suppliers

Storacall · Gai-Tronics (Hubbell) · Auer Signal · Johnson Controls (Spector Lumenex). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
