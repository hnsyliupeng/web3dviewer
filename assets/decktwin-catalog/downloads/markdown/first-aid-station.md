# First-aid station

First-aid point: hollow green GRP cabinet with gel-coat lining, hinged door with a large white cross, FIRST AID legend, latches, handle and tag. open shows two shelves of green first-aid kits, eyewash bottles, foil blankets and gloves. stretcher adds a basket stretcher (orange shell, stainless rail frame, straps, bridle rings) stored upright on wall hooks with a deck shoe. ISO 7010 E003 first aid and E013 stretcher signs above. On wall cleats or a galvanised stand.

- **Standards:** ISO 7010, ISO 3864-1, BS 8599-1
- **Model size:** 1.41 × 0.89 × 2.27 m (length × width × height) at the starting settings
- **P&ID tag:** FA
- **Page:** https://decktwin.com/components/first-aid-station

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "first-aid-station",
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
| `open` | `number` | `0.7` | 0 to 1 |
| `stretcher` | `boolean` | `true` |  |
| `mount` | `"wall" \| "stand"` | `"wall"` |  |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"FA-0401"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Safety equipment layouts: a square with a cross (the first-aid sign) at the station, with a stretcher noted where provided.

tag FA · Safety equipment layout convention; ISO 7010 sign

Only on safety equipment plans. The cross outline distinguishes it from other cabinets.

Safety equipment schedule (ISO 7010, EN 13976 stretchers) fields and the props they set:

| Field | Prop |
| --- | --- |
| Stretcher | `stretcher` |
| Mounting | `mount` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Typical suppliers

Viking Life-Saving Equipment (Jo Bird) · SHM Group · Dräger. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
