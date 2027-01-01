# Offshore helideck (CAP 437)

Octagonal 1D offshore helideck following CAP 437, with an extruded aluminium plank deck on a steel grillage. The deck has a perimeter gutter, white perimeter line, yellow TD/PM circle (0.5D inner, 1 m wide), white H (4 × 3 m, crossbar on the obstacle-free sector bisector at +X), black/white OFS chevron, D-value, maximum-mass box and installation name. Lighting comprises green perimeter lights at ≤ 3 m and yellow TD/PM circle lights. The 1.5 m perimeter safety netting (≈ 9 cm mesh) rises outboard to, but not above, deck level, and a tie-down grid is included. There are two access routes, one on each of ±Z, each with a grating link through the net and a landing and stair to y = 0. The steel grillage stands on four braced CHS legs with knee struts to the cantilevers, base plates and anchor bolts. Leg base plates sit on y = 0 and the landing surface is at y = `height`.

- **Standards:** CAP 437 (8th ed.), NORSOK C-004, ISO 19901-3, ICAO Annex 14 Vol II
- **Model size:** 24.37 × 27.08 × 5.64 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/helideck

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "helideck",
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
| `dValue` | `number (m)` | `20.88` | 12 to 30 |
| `height` | `number (m)` | `4.5` | 1.5 to 12 |
| `maxMass` | `number (t)` | `12.8` | 3 to 30 |
| `installation` | `string` | `"ALPHA"` |  |
| `netting` | `boolean` | `true` |  |
| `lights` | `boolean` | `true` |  |
| `access` | `boolean` | `true` |  |
| `legs` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: an octagon (or circle) with the touchdown / positioning circle and the letter H at the centre, the D-value and maximum mass written on it, plus the obstacle-free sector chevron.

Layout plan convention (structural / plot plan drawings); CAP 437 markings

The H in a circle on an octagon is unambiguous. The helicopter refuelling package and the windsock are separate items around it.

Helideck design specification (CAP 437) fields and the props they set:

| Field | Prop |
| --- | --- |
| D-value | `dValue` |
| Deck height | `height` |
| Maximum allowable mass | `maxMass` |
| Installation name | `installation` |
| Perimeter netting | `netting` |
| Lighting | `lights` |

## Questions

### What is a helideck?

A helideck is a helicopter landing area on an offshore installation or vessel. Its design follows CAP 437 on the UK Continental Shelf and ICAO Annex 14 Volume II more widely, with NORSOK C-004 also used for offshore decks. This model is an octagonal aluminium deck on a steel grillage and legs. `dValue` sets the size, `height` the deck level, and `maxMass` and `installation` the painted markings.

### What is the D-value?

CAP 437 defines D as the largest overall dimension of the helicopter with its rotors turning, from the front of the main rotor disc to the back of the tail rotor disc or fuselage. The helideck D-value is painted next to the black chevron in 10 cm characters, and around the perimeter in white characters at least 90 cm high, rounded to a whole number with 0.5 rounded down. The deck in this model is sized to 1D.

### What are the TD/PM circle and H marking?

The TD/PM (touchdown/positioning marking) circle is the yellow circle the pilot aims for, once called the aiming circle. CAP 437 gives it an inner diameter of 0.5D and a line width of 1 m, centred on the deck. A white H sits inside it, with its crossbar along the bisector of the obstacle-free sector. A lit TD/PM circle and H have been required for night flying on the UK Continental Shelf since 1 April 2018. With `lights` on, the model adds green perimeter lights no more than 3 m apart and yellow lights on the TD/PM circle. The H itself is not lit in the model.

### What safety net and windsock does a helideck need?

CAP 437 asks for a flexible perimeter safety net fixed just below the deck edge, reaching 1.5 to 2.0 m outwards, sloping up at about 10° and with its outer edge no higher than the deck. `netting` adds it. The [windsock](https://decktwin.com/components/windsock) should show the free-stream wind, so it is often placed away from the deck edge rather than right beside it, and it is lit at night. A [fire monitor](https://decktwin.com/components/fire-monitor) system or a deck-integrated system provides the foam.

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
