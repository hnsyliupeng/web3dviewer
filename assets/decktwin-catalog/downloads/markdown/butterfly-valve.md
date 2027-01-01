# Butterfly valve

Butterfly valve in four styles: concentric rubber-lined wafer (centring ears) or lug body (tapped lugs at every bolt), double-flanged, or metal-seated triple-offset with an offset disc. Operators are a notch-plate lever or a worm gear with position indicator, and the disc turns with `open`. Wafer and lug lengths follow API 609 Category B, and flanged lengths are typical of ISO 5752 series 13. `companionFlanges` draws the pipe flanges around wafer and lug bodies.

- **Standards:** API 609, ISO 5752, EN 593, ASME B16.34, ASME B16.5, ISO 5211
- **Model size:** 0.65 × 0.37 × 0.40 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 150
- **P&ID tag:** HV, BFV
- **Page:** https://decktwin.com/components/butterfly-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "butterfly-valve",
  "at": 0.5,
  "props": {
    "nps": 6,
    "open": 0.7,
    "companionFlanges": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `style` | `"wafer" \| "lug" \| "double-flanged" \| "triple-offset"` | `"wafer"` |  |
| `operator` | `"auto" \| "lever" \| "gear"` | `"auto"` |  |
| `open` | `number` | `1` | 0 to 1 |
| `companionFlanges` | `boolean` | `false` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.029, 0.000, 0.000 | -1, 0, 0 | 6" | 150 |
| `B` | End B | 0.029, 0.000, 0.000 | 1, 0, 0 | 6" | 150 |

## P&ID

Bow-tie with a straight bar through the centre at right angles to the line (the disc), often with a dot at its middle. Older legends draw two vertical lines with a diagonal between them.

tag HV · tag BFV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Bar through the centre = butterfly; circle = ball; filled dot = globe; two close parallel bars = knife gate. Common in seawater, cooling and firewater lines.

Butterfly valve datasheet (API 609 / ISO 5752 / EN 593) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Body style | `style` |
| Operator | `operator` |
| Tag number | `tag` |

## Questions

### What is a butterfly valve?

A butterfly valve is a quarter-turn valve with a disc that turns on a shaft in the flow path. It is short, light and economical in large sizes, so it is common on water, firewater, cooling and other utility lines, and in offset designs on hydrocarbon service. `style` selects `wafer`, `lug`, `double-flanged` or `triple-offset`.

### Concentric, double-offset or triple-offset?

A concentric valve has the shaft through the centre of the disc and seals on a rubber liner, which limits its pressure and temperature. In a double-offset (high-performance) valve the shaft is moved behind the seat and off the pipe centreline, so the disc lifts clear of the seat as it opens. A triple-offset valve adds an angled, cone-shaped seat, which lets a metal seal close tight without rubbing. That gives a metal-seated valve for high pressure and temperature. Makers of triple-offset valves include Emerson (Vanessa) and Zwick.

### Wafer, lug or double-flanged?

A wafer body is clamped between two pipe flanges by long bolts. A lug body has tapped lugs at each bolt hole, so each side bolts on separately and the valve can stay in place when the pipe on one side is removed. A double-flanged body has its own flanges. `companionFlanges` draws the pipe flanges around wafer and lug bodies.

### What are the face-to-face dimensions of a butterfly valve?

[API 609](https://decktwin.com/standards/api-609) gives the face-to-face dimensions for wafer, lug and double-flanged butterfly valves. Its Category A valves are concentric and carry the maker's pressure rating, and its Category B valves are offset designs with ASME class ratings. This model uses the API 609 Category B lengths for wafer and lug bodies, and lengths typical of ISO 5752 series 13 for flanged bodies. Set `nps` and `rating`.

## Typical suppliers

Bray · Emerson Vanessa · Zwick. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
