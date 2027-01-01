# Hammer union (Fig 1502)

Wing (hammer) union for well testing, frac and temporary flowlines. The male sub has a three-lug wing nut stamped with its figure number. The female sub has an exposed ACME thread and an elastomer lip seal at the joint. Butt-weld subs taper to bevelled Sch 160 weld ends, with optional pup joints. The nut is painted red, the colour commonly used for Fig 1502. Proportions are typical, not a particular maker's drawing.

- **Standards:** API 6A (service, typical), NACE MR0175 (sour, optional), ASME B16.25
- **Model size:** 0.25 × 0.15 × 0.14 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2
- **P&ID tag:** UN
- **Page:** https://decktwin.com/components/hammer-union

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "hammer-union",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `1 \| 1.5 \| 2 \| 3 \| 4` | `2` |  |
| `stub` | `number (m)` | `0` | 0 to 0.6 |
| `figure` | `"1502" \| "602" \| "2002"` | `"1502"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Male end | -0.123, 0.000, 0.000 | -1, 0, 0 | 2" |  |
| `B` | Female end | 0.123, 0.000, 0.000 | 1, 0, 0 | 2" |  |

## P&ID

A union symbol (two short bars with a third bar between them) in the line, with the figure number (e.g. Fig 1502) noted; well-test and frac schematics show one at every temporary flowline joint.

tag UN · ISO 10628-2 / PIP PIC001 (union) / well-testing temporary flowline convention

A flanged joint has two bars only. Figure numbers are not interchangeable (1502 vs 602 vs 2002 pressure ratings), so read the note.

Temporary flowline equipment list (union figure number, API 6A service) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Figure number | `figure` |

## Questions

### What is a hammer union?

A hammer union is a quick pipe connection made of a male sub, a female sub and a wing nut with lugs. The nut is spun on by hand and tightened by hitting the lugs with a hammer, so lines can be made up and broken out fast without flanges. It is used on temporary high-pressure lines for well testing, cementing, fracturing and drilling.

### What does Fig 1502 mean?

The figure number names the design and its pressure class. A Fig 1502 union is rated to 15,000 psi cold working pressure and seals with an elastomer lip seal in the female sub. Fig 602 is rated to 6,000 psi and Fig 2002 to 20,000 psi. `figure` switches between the three and `nps` sets the size.

### Why must hammer union figures never be mixed?

Parts of 2 inch Fig 602, Fig 1002 and Fig 1502 unions can be partly screwed together and seem tight, but the joint will fail under pressure. This mismatch has caused fatal accidents, so crews check every union, often with go/no-go gauges, and many companies restrict or ban the sizes that can be mismatched. In sour service the pressure rating is lower and the parts must meet NACE MR0175.

## Typical suppliers

Abdex · Kuriyama. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
