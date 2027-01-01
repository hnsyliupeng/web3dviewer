# Junction box (Ex e)

Increased-safety field junction box in 316 stainless or GRP on a galvanised UPN floor stand. The body has a mounting plate, DIN-rail terminals, trunking and cable cores, shown with `open`. The gasketed lid has captive screws and hinges, and the box has an Ex marking and warning label, breather drain, external earth stud and tag plate. A bottom gland plate carries a row of cable glands with shrouds, and the cables drop and run out along a deck-level ladder tray. `size` sets the enclosure and the stand (one or two legs).

- **Standards:** IEC 60079-0 / -7, IEC 60079-14, IEC 62444, IEC 60529 (IP66)
- **Model size:** 1.70 × 0.69 × 1.45 m (length × width × height) at the starting settings
- **P&ID tag:** JB, JBE, JBI
- **Page:** https://decktwin.com/components/junction-box

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "junction-box",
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
| `size` | `"small" \| "medium" \| "large"` | `"medium"` |  |
| `enclosure` | `"stainless" \| "grp"` | `"stainless"` |  |
| `glands` | `number` | `6` | 1 to 16 |
| `height` | `number (m)` | `1.2` | 0.7 to 1.6 |
| `open` | `boolean` | `false` |  |
| `tag` | `string` | `"JB-4101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Small square or rectangle labelled JB plus its number, with field cables entering from the bottom and a multicore leaving towards the control room.

tag JB · tag JBE · tag JBI · Instrument / electrical layout convention

Appears on instrument location plans, cable block diagrams and electrical layouts, not on P&IDs. An LCS is a similar small box at a motor with push-buttons.

Junction box datasheet (IEC 60079-7 / IEC 60529) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `size` |
| Enclosure material | `enclosure` |
| Number of cable glands | `glands` |
| Tag number | `tag` |

## Typical suppliers

R. STAHL. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
