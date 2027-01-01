# Alarm beacon and sounder

Ex d status or general-alarm (GA/PAGA) beacon with a guarded coloured lens on a shelf bracket and an optional horn sounder on a stainless U-bracket below. Each unit has a gland, with a stopping plug in its second entry. `colour` selects the lens (red for fire, amber for gas, blue, green or white) and `flash` sets the strobe rate. Each lens has its own material, so each beacon flashes independently.

- **Standards:** EN 54-23, EN 54-3, IEC 60079-1
- **Model size:** 0.37 × 0.40 × 2.79 m (length × width × height) at the starting settings
- **P&ID tag:** XL, XA, YL
- **Page:** https://decktwin.com/components/alarm-beacon

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "alarm-beacon",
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
| `colour` | `"red" \| "amber" \| "blue" \| "green" \| "white"` | `"red"` |  |
| `sounder` | `boolean` | `true` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `2.5` | 0.8 to 5 |
| `flash` | `number (Hz)` | `1` | 0 to 3 |
| `lit` | `boolean` | `true` |  |
| `tag` | `string` | `"XA-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On F&G and PA/GA layouts: a lamp symbol (circle with ×) with short light rays for the beacon, and a horn outline (trumpet) for the sounder, labelled with the colour and the GA / F&G status it shows.

ISA XL · ISA XA · ISA YL · IEC 60617 (lamp, horn) / F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company)

Circle with × alone is a general lamp (lighting); the rays and colour note mark a status beacon. Sounders alone are a horn outline or a bell.

Visual / audible alarm device datasheet (EN 54-23 / EN 54-3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Lens colour | `colour` |
| Sounder | `sounder` |
| Mounting | `mount` |
| Mounting height | `height` |
| Flash rate | `flash` |
| Tag number | `tag` |

## Typical suppliers

E2S · Eaton MEDC · Pfannenberg. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
