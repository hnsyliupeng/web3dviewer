# Centrifugal compressor package

Centrifugal gas compressor train on a common skid with walkways, with a barrel or horizontally split casing, dry gas seals, and bearing housings and probes. Suction and discharge nozzles point up or down, and down nozzles drop through deck openings. It has an anti-surge valve on a reducing tee off the discharge, a temporary suction strainer with dP gauge, a dry gas seal panel and an API 614 overhead rundown tank. The driver is a large induction motor (CACA cooler) with a speed-increasing gearbox and API 614 lube console, or a two-shaft gas turbine in its own acoustic enclosure with filter house, exhaust stack and fuel gas skid. Casing, motor and turbine size from `mw`.

- **Standards:** API 617, API 614, API 692, API 671, API 613, API 616, IEC 60034, ASME B16.5
- **Model size:** 13.75 × 5.41 × 3.54 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 6 to 12, Class 600
- **P&ID tag:** K, C
- **Page:** https://decktwin.com/components/centrifugal-compressor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "centrifugal-compressor",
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
| `suctionNps` | `number (NPS, in)` | `12` |  |
| `dischargeNps` | `number (NPS, in)` | `10` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `mw` | `number (MW)` | `6.5` | 0.5 to 40 |
| `casing` | `"barrel" \| "split"` | `"barrel"` |  |
| `nozzles` | `"up" \| "down"` | `"up"` |  |
| `driver` | `"motor" \| "gas-turbine"` | `"motor"` |  |
| `cutaway` | `boolean` | `false` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"K-2200"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 4.172, 3.357, 0.000 | 0, 1, 0 | 12" | 600 |
| `discharge` | Discharge | 3.239, 3.357, 0.000 | 0, 1, 0 | 10" | 600 |
| `recycle` | Anti-surge recycle | 3.239, 2.787, -1.410 | 0, 0, -1 | 6" | 600 |

## P&ID

Trapezoid (wide end = suction, narrow end = discharge) with the driver on the shaft: a circle with M for a motor, or a gas turbine drawn as a second, reversed trapezoid. Anti-surge recycle and a recycle valve usually loop from discharge back to suction.

tag K · tag C · ISO 10628-2 / PIP PIC001

Trapezoid = dynamic compressor. A trapezoid narrowing the other way, coupled to a generator or compressor, is a turbine (or an expander). A rectangle with a piston is a reciprocating compressor; two meshing rotors mean a screw compressor.

API 617 centrifugal compressor datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Driver rated power | `mw` |
| Casing type | `casing` |
| Nozzle orientation | `nozzles` |
| Driver type | `driver` |
| Tag number | `tag` |

## Questions

### What is this centrifugal compressor?

It is a centrifugal gas compressor package specified to [API 617](https://decktwin.com/standards/api-617), the standard for axial and centrifugal compressors and expander-compressors. That page covers casings, rotors, seals and the auxiliary standards. This model shows the package around the machine: the casing, dry gas seals, anti-surge valve and the driver.

### Barrel or horizontally split casing?

A horizontally split casing opens on the shaft centreline, so the rotor is easy to reach, and it suits lower pressures and large flows. A barrel (vertically or radially split) casing has an outer cylinder with end covers and holds pressure better, so it is used for high pressures and light gases such as hydrogen-rich streams. Set `casing` to `barrel` or `split`.

### What is the anti-surge valve for?

A centrifugal compressor surges when flow falls below a limit for its speed and head: the flow reverses and the machine can be damaged. The anti-surge controller opens a recycle valve from discharge back to suction to keep the flow above the surge line. The model shows it on a tee off the discharge.

### Motor or gas turbine drive?

Set `driver` to `motor` for an induction motor with a speed-increasing gearbox and lube console, or `gas-turbine` for a two-shaft gas turbine in its enclosure. The [gas-turbine-driven compressor train](https://decktwin.com/components/gas-turbine-compressor) is the same model preset with the turbine. `mw` sizes the casing and the driver.

## Typical suppliers

Baker Hughes · Elliott Group · Solar Turbines. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
