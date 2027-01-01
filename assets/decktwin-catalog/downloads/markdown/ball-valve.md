# Ball valve

Flanged raised-face ball valve in full or reduced bore, face-to-face from ASME B16.10. Small low-class sizes use a floating two-piece split body with a bolted body joint, a two-bolt packing gland, drain plug and a wrench lever on a stop plate with padlock ears. From NPS 6 (NPS 4 at Class 600, NPS 2 at Class 900 and above) the body is trunnion-mounted, three-piece and side-entry, with bolted closures, a bolted stem cover, sealant fittings, vent and drain plugs, trunnion cover and lifting lugs. A worm gear replaces the lever from NPS 6 (NPS 4 at Class 600, NPS 3 at Class 900 and above). The ported ball turns with `open`.

- **Standards:** API 6D, ISO 17292, ASME B16.34, ASME B16.10, ASME B16.5, ISO 5211
- **Model size:** 0.54 × 0.27 × 0.35 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 300
- **P&ID tag:** HV
- **Page:** https://decktwin.com/components/ball-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "ball-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `bore` | `"full" \| "reduced"` | `"full"` |  |
| `mounting` | `"auto" \| "floating" \| "trunnion"` | `"auto"` |  |
| `operator` | `"auto" \| "lever" \| "gear"` | `"auto"` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.152, 0.000, 0.000 | -1, 0, 0 | 4" | 300 |
| `B` | End B | 0.152, 0.000, 0.000 | 1, 0, 0 | 4" | 300 |

## P&ID

Bow-tie across the line with an open circle at the centre where the triangle points meet. Manual valves may show a stem with a T or a lever.

tag HV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Open circle = ball; filled dot = globe; plain bow-tie = gate. The same body under a square actuator with an S or a fail-close note is an ESDV / SDV / XV (esd-valve). Some legends write FB / RB beside it for full or reduced bore.

Ball valve datasheet (API 6D / ISO 17292) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Bore | `bore` |
| Ball mounting | `mounting` |
| Operator | `operator` |
| Tag number | `tag` |

## Questions

### Is this a manufacturer's 3D model?

No. The geometry is generic and sized from public standards: face-to-face from ASME B16.10, flanges from ASME B16.5, and the body proportions typical of API 6D and ISO 17292 valves. It is free for personal use and suits plant layouts, digital twins and training. For a vendor's certified dimensions and weights, use their general arrangement drawing.

### Floating or trunnion-mounted?

In a floating ball valve the ball is held by the seats and pushed downstream by line pressure. It is simple and used in small sizes and lower classes. In a trunnion-mounted valve the ball is held by the stem and trunnion, so the seats move instead. It suits large sizes and high pressure. The model switches from floating to trunnion-mounted as `nps` grows.

### Which standard applies?

API 6D covers pipeline and process ball valves, usually trunnion-mounted, with double block and bleed options. ISO 17292 covers metal ball valves for petroleum, petrochemical and allied industries. Fire-safe designs are tested to API 607 or API 6FA.

### Who makes ball valves for oil and gas?

Common suppliers include Cameron (SLB), Bray, Fluitek, Smith-Cooper (Sharpe) and Bola-Tek, along with many others. Set `nps`, `rating` and `open` to match the valve on your P&ID or datasheet.

## Typical suppliers

Cameron (SLB) · Bray · Fluitek · Smith-Cooper (Sharpe) · Bola-Tek. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
