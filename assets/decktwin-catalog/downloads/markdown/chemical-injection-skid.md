# Chemical injection skid

Bunded chemical injection package with a stainless storage tank and a row of motor-driven diaphragm metering pumps. The tank stands on legs with a magnetic level gauge, radar transmitter, breather with flame arrestor and fill line. The pumps have a suction header, calibration pot, Y-strainers, pulsation dampeners, PSVs returning to the tank, back-pressure and non-return valves, and gauges. An Ex junction box, a local control panel with HMI and cable tray, drip trays and shackled padeyes are included. There is one battery-limit outlet per pump, and `pumps` sets the count and the skid length.

- **Standards:** API 675, ASME B31.3, ASME B16.5, IEC 60072
- **Model size:** 4.75 × 1.99 × 2.93 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 1/2 to 2, Class 150 to 1500
- **P&ID tag:** C, X, A
- **Page:** https://decktwin.com/components/chemical-injection-skid

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "chemical-injection-skid",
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
| `pumps` | `number` | `3` | 1 to 6 |
| `tankDiameter` | `number (m)` | `1` | 0.6 to 1.8 |
| `tankHeight` | `number (m)` | `1.4` | 0.8 to 2.5 |
| `kw` | `number (kW)` | `0.75` | 0.37 to 7.5 |
| `fillNps` | `number (NPS, in)` | `2` |  |
| `outletNps` | `number (NPS, in)` | `0.5` |  |
| `outletRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `1500` |  |
| `chemical` | `string` | `"CORROSION INHIBITOR"` |  |
| `canopy` | `boolean` | `false` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"X-1700"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `fill` | Chemical fill | -2.296, 1.118, -0.194 | -1, 0, 0 | 2" | 150 |
| `outlet-1` | Injection outlet 1 | 2.296, 1.518, -0.030 | 1, 0, 0 | 1/2" | 1500 |
| `outlet-2` | Injection outlet 2 | 2.296, 1.518, -0.180 | 1, 0, 0 | 1/2" | 1500 |
| `outlet-3` | Injection outlet 3 | 2.296, 1.518, -0.330 | 1, 0, 0 | 1/2" | 1500 |

## P&ID

Dash-dot package boundary containing a small storage tank, a suction header and one or more metering pumps (small circles with a diagonal arrow), with injection lines (CI / MI, ½"–1") leaving to the injection points, each with a check valve and isolation at the quill.

tag C · tag X · tag A · ISO 10628-2 / PIP PIC001 (package boundary with contents)

The chemical (demulsifier, corrosion inhibitor, scale inhibitor, methanol, biocide) is written on the tank or on the outgoing lines. Vendor packages are often a single box with only the battery-limit connections shown.

Chemical injection package datasheet (API 675 pumps) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of pumps | `pumps` |
| Tank diameter | `tankDiameter` |
| Tank height | `tankHeight` |
| Pump driver power | `kw` |
| Fill connection size | `fillNps` |
| Injection outlet size | `outletNps` |
| Outlet flange rating | `outletRating` |
| Chemical | `chemical` |
| Canopy | `canopy` |
| Tag number | `tag` |

## Questions

### What is a chemical injection skid?

A chemical injection skid is a packaged unit that doses small, controlled flows of chemical into a process or well stream. It holds a storage tank, one or more [metering pumps](https://decktwin.com/components/metering-pump), and the valves, instruments and controls, all on one bunded base. Typical chemicals are corrosion inhibitor, scale inhibitor, demulsifier, biocide and methanol or MEG for hydrate control. For drill cuttings, use a [waste injection skid](https://decktwin.com/components/waste-injection-skid).

### Why use diaphragm metering pumps?

Metering pumps deliver a set flow against high and changing pressure, and the flow is adjusted by stroke length or speed. A diaphragm keeps the chemical sealed from the drive, so there is no plunger packing to leak. API 675 covers positive displacement controlled-volume pumps. The calibration pot on the suction is used to check each pump's real rate.

### What does a pressure switch do on an injection skid?

A [pressure switch](https://decktwin.com/components/pressure-switch) on each pump discharge raises an alarm or stops the pump. A high pressure trip catches a closed valve or blocked injection line before the relief valve lifts. A low pressure trip catches a lost prime, a burst line or a failed pump. This model shows gauges and relief valves on each discharge; add a pressure switch where the P&ID calls for one.

### How do I size the model?

Set `pumps` for the number of metering pumps, which also sets the skid length, and `tankDiameter` and `tankHeight` for the tank. `outletNps` and `outletRating` set the battery-limit outlets and `chemical` labels the tank. LEWA, Pulsafeeder and Blue-White are typical pump suppliers.

## Typical suppliers

LEWA · Pulsafeeder · Blue-White. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
