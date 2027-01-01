# Reciprocating plunger pump (triplex)

Horizontal single-acting plunger pump package on a structural skid, with a ribbed power frame with inspection covers, crosshead extensions under mesh guards, packed stuffing boxes and a forged fluid end with plunger-bore and valve covers. Suction and discharge manifolds carry a suction stabiliser and a bladder pulsation dampener, with a relief valve back to suction. The drive is a parallel-shaft gear reducer, guarded coupling and IEC motor. `plungers` gives a triplex or quintuplex, and kW sizes the frame.

- **Standards:** API 674, API 618 (pulsation guidance), IEC 60034 / 60072, ASME B16.5
- **Model size:** 4.16 × 2.13 × 1.51 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 4, Class 300 to 1500
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/reciprocating-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "reciprocating-pump",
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
| `plungers` | `3 \| 5` | `3` |  |
| `kw` | `number (kW)` | `250` | 15 to 1500 |
| `suctionNps` | `number (NPS, in)` | `4` |  |
| `dischargeNps` | `number (NPS, in)` | `2` |  |
| `suctionRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 2.103, 0.258, 0.549 | 1, 0, 0 | 4" | 300 |
| `discharge` | Discharge | 2.125, 1.048, 0.549 | 1, 0, 0 | 2" | 1500 |

## P&ID

Pump circle with a piston (a short thick bar) and rod inside, the rod leaving to a crank; suction in at the bottom and discharge out at the top, often with pulsation dampeners drawn as small domes on both lines.

tag P · ISO 10628-2 / PIP PIC001

A piston, plunger or crank inside the circle marks positive displacement. An adjustable-stroke arrow through it means a metering pump. Legends vary: some use a rectangle with a piston instead of a circle.

API 674 reciprocating pump datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of plungers | `plungers` |
| Driver rated power | `kw` |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Suction flange rating | `suctionRating` |
| Discharge flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What is this plunger pump?

It is a horizontal reciprocating plunger pump that follows [API 674](https://decktwin.com/standards/api-674), the standard for reciprocating positive displacement pumps in petroleum, petrochemical and gas service. It covers crank-driven power pumps and direct-acting pumps. Controlled-volume dosing pumps follow a different standard: see the [metering pump](https://decktwin.com/components/metering-pump).

### Where are these plunger pumps used?

Wherever a modest flow is needed at high pressure: glycol and amine circulation, methanol and chemical injection, water and produced-water injection, cuttings re-injection (see the [waste injection skid](https://decktwin.com/components/waste-injection-skid)), pipeline pigging and hydrotest. For high flow at moderate head a centrifugal pump is normally the better choice.

### Triplex or quintuplex?

More plungers give a smoother discharge. A triplex has a flow ripple of about 23 %, a quintuplex about 7 %, so a quintuplex needs a smaller pulsation dampener for the same duty. Set `plungers` to compare the two frames.

### Why does the model have a dampener, a stabiliser and a relief valve?

A plunger pump delivers flow in pulses, so the suction side gets a stabiliser and the discharge side a pulsation dampener to protect piping and instruments. The pump cannot be run against a closed valve, so a relief valve on the discharge returns to suction. API 674 asks the purchaser and vendor to agree how pulsation and vibration will be controlled.

## Typical suppliers

Aldrich (Pleuger). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
