# Oily-water separator (CPI)

Corrugated plate interceptor in a lined reinforced-concrete or stiffened steel basin. Flow passes from an inlet chamber with sludge draw-off through a perforated distribution baffle and 45° corrugated plate packs in stainless frames (one per 60 m³/h). The oil layer gathers at a rotatable slotted-pipe skimmer, and an underflow baffle and adjustable outlet weir lead into the clean-water chamber. Checker-plate covers with vents and a level transmitter leave the plate-pack bay open, and a walkway and stair run along one wall. The ports are the inlet, treated-water outlet and skimmed-oil outlet.

- **Standards:** API 421, API 650 (steel variant), ASME B16.5, ISO 14122
- **Model size:** 11.32 × 4.34 × 3.95 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 3 to 8, Class 150
- **P&ID tag:** V, T, X
- **Page:** https://decktwin.com/components/oily-water-separator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "oily-water-separator",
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
| `flow` | `number (m³/h)` | `120` | 30 to 360 |
| `construction` | `"concrete" \| "steel"` | `"concrete"` |  |
| `inletNps` | `number (NPS, in)` | `8` |  |
| `oilNps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `covers` | `boolean` | `true` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Oily water inlet | -4.250, 2.150, 0.000 | -1, 0, 0 | 8" | 150 |
| `water-out` | Treated water outlet | 4.250, 1.900, 0.000 | 1, 0, 0 | 8" | 150 |
| `oil-out` | Skimmed oil outlet | 0.400, 2.000, 1.850 | 0, 0, 1 | 3" | 150 |

## P&ID

An open rectangular basin (no top line) with inclined parallel plates drawn as slanted lines in the middle, an inlet chamber with a baffle, an oil skimmer or weir to the oil outlet, a sludge draw-off at the bottom and the clean water outlet over a weir at the far end.

tag V · tag T · tag X · ISO 10628-2 / PIP PIC001 (open separator / interceptor)

Slanted plate pack in an open basin = CPI / plate interceptor. A closed horizontal vessel with weirs is a separator; produced water offshore uses hydrocyclones and degassers instead.

Oil-water separator datasheet (API 421) fields and the props they set:

| Field | Prop |
| --- | --- |
| Design flow | `flow` |
| Construction | `construction` |
| Inlet size | `inletNps` |
| Oil outlet size | `oilNps` |
| Flange rating | `rating` |
| Covers | `covers` |
| Tag number | `tag` |

## Questions

### What is a CPI oil separator?

A corrugated plate interceptor (CPI) is a gravity oil-water separator. Oily water flows through a pack of corrugated plates set at about 45 degrees. Oil droplets only have to rise a short way to reach a plate, where they join together and float to the surface, while solids slide down into the sludge hopper. A skimmer removes the oil layer and the clean water leaves over a weir.

### CPI or API separator?

An API separator is a long open basin without plates, sized by API 421 to remove oil droplets of about 150 microns and larger. The plates in a CPI give far more settling area in a small basin, so it removes droplets down to roughly 60 microns in a much smaller footprint. Neither removes emulsified or dissolved oil, which needs flotation or filtration downstream.

### Where is it used, and how do I size the model?

On plant and terminal drainage, tank [bund](https://decktwin.com/components/bund-wall) drains and oily process water, ahead of any further treatment. `flow` sets the size, with one plate pack per 60 m³/h, `construction` selects a `concrete` or `steel` basin, and `covers` adds the checker-plate covers.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
