# Pressure safety valve (PSV)

Flanged spring-loaded relief valve with an angle body, bolted bonnet, closed or open-yoke spring housing with exposed coil, screwed cap with seal wire, and optional packed lifting lever and bellows vent. Inlet and outlet sizes, classes and centre-to-face dimensions come from API 526 for the orifice letter and inlet class. The origin is at the body centre, with the inlet facing down and the outlet facing +X.

- **Standards:** API 526, API 520, ASME VIII UG-125, ASME B16.5
- **Model size:** 0.27 × 0.23 × 0.70 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3 to 4, Class 150 to 300
- **P&ID tag:** PSV, PRV, TSV, RV, PSE
- **Page:** https://decktwin.com/components/pressure-safety-valve

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pressure-safety-valve",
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
| `orifice` | `"D" \| "E" \| "F" \| "G" \| "H" \| "J" \| "K" \| "L" \| "M" \| "N" \| "P" \| "Q" \| "R" \| "T"` | `"J"` |  |
| `inletRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `bonnet` | `"closed" \| "open"` | `"closed"` |  |
| `lever` | `boolean` | `false` |  |
| `bellows` | `boolean` | `false` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | 0.000, -0.137, 0.000 | 0, -1, 0 | 3" | 300 |
| `outlet` | Outlet | 0.165, 0.000, 0.000 | 1, 0, 0 | 4" | 150 |

## P&ID

Angle body: one triangle pointing up from the inlet below and one pointing in from the outlet on the side, meeting at a right angle, with a zig-zag spring rising from the meeting point to a short cap line. The set pressure and orifice letter (e.g. 3K4, set 42 barg) are written beside it.

tag PSV · tag PRV · tag TSV · tag RV · ISA PSV · ISA PRV · ISA TSV · ISA PSE · ISO 10628-2 / PIP PIC001 / ISA 5.1

The spring zig-zag distinguishes it from a check valve or a plain angle valve. A rupture disc (PSE) is drawn as a curved disc between flanges with no spring. A size code such as 3K4 means 3" inlet, K orifice, 4" outlet. The outlet line goes to the flare header (FL / RV) or to atmosphere; on a pilot-operated PSV a small pilot box is drawn beside the spring. ISA codes here: PSE = rupture disc.

Pressure relief valve datasheet (API 526 / API 520, ISA-TR20.00.01 form) fields and the props they set:

| Field | Prop |
| --- | --- |
| Orifice letter | `orifice` |
| Inlet flange rating | `inletRating` |
| Bonnet | `bonnet` |
| Lifting lever | `lever` |
| Balanced bellows | `bellows` |
| Tag number | `tag` |

## Questions

### What is a pressure safety valve (PSV)?

A PSV is a spring-loaded valve that opens by itself when the pressure under it reaches its set pressure, and closes again once the pressure falls. It protects vessels and piping from overpressure. Sizes and dimensions follow API 526 for the orifice letter (`orifice`) and the inlet class (`inletRating`).

### Where does a PSV discharge?

Flammable or toxic releases usually go into a closed relief header to a [flare stack](https://decktwin.com/components/flare-stack) or [flare boom](https://decktwin.com/components/flare-boom). Where it is safe, for example for steam, air or some gas releases, the outlet goes to atmosphere through a short tailpipe or a [vent stack](https://decktwin.com/components/vent-stack) or [vent boom](https://decktwin.com/components/vent-boom). API 521 sets the rules for where relief may go.

### What should an atmospheric tailpipe look like?

It points upwards, away from people and walkways, and is well supported against the reaction force when the valve lifts. It has a small drain hole at the low point so rain cannot collect on the valve. The pipe is sized so the built-up back pressure stays within the valve's limit.

### What is the bellows vent on a PSV?

A balanced bellows valve (`bellows`) has a vent on its bonnet. It must stay open, and it is piped to a safe place if the fluid is hazardous, because the bellows only works with atmospheric pressure behind it. Fluid coming out of the vent means the bellows has failed. Balanced bellows valves are used where back pressure is high or varies.

## Typical suppliers

Emerson Crosby. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
