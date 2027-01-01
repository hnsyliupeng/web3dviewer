# Basket strainer

Fabricated single basket strainer with a vertical shell about twice the line size, a 2:1 bottom head and side inlet and outlet nozzles opening into the body. It has a removable perforated basket, a B16.5 body flange with a swing-bolt quick-opening cover, a davit with lifting screw, cover vent valve, bottom drain valve, three legs on anchored base plates, dP gauge and nameplate. Face-to-face and nozzle heights follow typical fabricated-strainer GA tables.

- **Standards:** ASME BPVC VIII-1, ASME B16.5, ASME B31.3
- **Model size:** 0.68 × 0.65 × 1.46 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 150
- **P&ID tag:** SP, STR, PDI, PDT
- **Page:** https://decktwin.com/components/basket-strainer

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "basket-strainer",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `mesh` | `number` | `20` | 10 to 200 |
| `davit` | `boolean` | `true` |  |
| `tag` | `string` | `"STR-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.337, 0.000, 0.000 | -1, 0, 0 | 6" | 150 |
| `B` | Outlet | 0.337, 0.000, 0.000 | 1, 0, 0 | 6" | 150 |

## P&ID

A pot-shaped body in the line (inlet and outlet near the top) with a dashed U-shaped basket inside and a bolted cover on top; often a PDI / PDT across it.

tag SP · tag STR · ISA PDI · ISA PDT · ISO 10628-2 / PIP PIC001 (strainer: body with a dashed screen)

A Y-shaped leg is a y-strainer; a cone in the line is a temporary strainer. Twin (duplex) basket strainers are two pots with a changeover valve.

Strainer datasheet (ASME VIII-1 / ASME B31.3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Screen mesh | `mesh` |
| Cover davit | `davit` |
| Tag number | `tag` |

## Typical suppliers

Rosedale Products · Sure Flow Equipment · Eaton (Hayward). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
