# Open drain hub / tundish

Deck open-drain collection point. Hub: a cast drain hub just proud of the deck, with a bowl falling to the outlet bore and a removable round bar grating. Tundish: a raised galvanised funnel with a rolled rim on a riser, giving an air break for PSV and instrument drain tails, with an optional grating. Both sit on a deck doubler with a penetration sleeve. The drain pipe runs down to a Class 150 weld-neck flange (port `drain`, kind drain) below the deck.

- **Standards:** ISO 13702 (open drains, typical), API RP 14C / API 14J (drain systems, typical), ASME B16.5
- **Model size:** 0.41 × 0.41 × 0.55 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 4, Class 150
- **P&ID tag:** DH, TD
- **Page:** https://decktwin.com/components/drain-hub

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "drain-hub",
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
| `kind` | `"hub" \| "tundish"` | `"hub"` |  |
| `nps` | `number (NPS, in)` | `4` |  |
| `height` | `number (m)` | `0.1` | 0.05 to 0.8 |
| `depth` | `number (m)` | `0.45` | 0.2 to 1.5 |
| `cover` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `drain` | Drain outlet | 0.000, -0.450, 0.000 | 0, -1, 0 | 4" | 150 |

## P&ID

A funnel (V or trapezoid) open at the top with the drain pipe leaving the bottom to the open-drain (OD) header; drawn below the vents and drains of equipment that discharge into it.

tag DH · tag TD · ISO 10628-2 / PIP PIC001 (funnel / tundish)

A funnel feeding an OD line = open drain hub or tundish. Closed drains (CD) are piped directly with no funnel.

Open drain item schedule (ISO 13702 / API RP 14C drain systems) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Outlet size | `nps` |
| Height | `height` |
| Bowl depth | `depth` |
| Cover | `cover` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
