# Vortex flowmeter

Flanged vortex shedding flowmeter with a cast body, a bluff shedder bar plus sensing wing across the bore, a sensor boss and stiffened neck (longer for hot service) carrying an integral Ex d transmitter, and a flow-direction arrow.

- **Standards:** ISO 12764, ASME B16.5, IEC 60079-1
- **Model size:** 0.22 × 0.21 × 0.43 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3, Class 300
- **P&ID tag:** FE, FT, FIT
- **Page:** https://decktwin.com/components/vortex-flowmeter

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "vortex-flowmeter",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `neck` | `number (m)` | `0.16` | 0.1 to 0.4 |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"FT-3101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.109, 0.000, 0.000 | -1, 0, 0 | 3" | 300 |
| `B` | Outlet | 0.109, 0.000, 0.000 | 1, 0, 0 | 3" | 300 |

## P&ID

Inline box with a small bluff-body triangle (the shedder bar) and wavy vortex lines downstream, joined to an FT bubble. Often a generic FE with "VORTEX" written beside it.

tag FE · ISA FE · ISA FT · ISA FIT · ISA 5.1 (flow element + transmitter); vortex element varies by legend

Used on steam, fuel gas, utility gas and clean liquids. Read the instrument index to confirm the technology when the legend only gives a generic flow element.

Vortex flowmeter specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Line size | `nps` |
| Flange rating | `rating` |
| Extended (high-temperature) neck | `neck` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Typical suppliers

Emerson (Rosemount). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
